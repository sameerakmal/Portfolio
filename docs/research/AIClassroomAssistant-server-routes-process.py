import os
import shutil
import secrets
import logging
import traceback
import time
from typing import List
from pathlib import Path
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, BackgroundTasks, status
from config import settings
from database import db
from routes.auth import get_current_user
from vision.whiteboard_detector import WhiteboardDetector
from vision.perspective_corrector import detect_and_correct_board
from utils.image_enhancer import enhance_whiteboard_image
from ocr.paddle_ocr_engine import ocr_engine
from utils.lecture_reconstructor import reconstruct_and_merge
from ai.openrouter_client import ai_client
from utils.topic_detector import parse_markdown_to_topics
from vision.diagram_detector import describe_diagrams_with_ai

router = APIRouter(prefix="/process", tags=["process"])
logger = logging.getLogger("process_pipeline")

# Initialize YOLO detector (no weights file by default, uses OpenCV fallback)
detector = WhiteboardDetector()

# Pipeline Execution Task (Runs in background)
async def run_pipeline_task(lecture_id: str):
    pipeline_started = time.perf_counter()
    try:
        # Get lecture info
        lecture = await db.get_lecture(lecture_id)
        if not lecture:
            logger.error(f"Pipeline started for non-existent lecture: {lecture_id}")
            return
            
        images = lecture.get("images", [])
        if not images:
            logger.error(f"No images found for lecture: {lecture_id}")
            await db.update_lecture(lecture_id, {"processing_status": "failed", "error_message": "No images uploaded."})
            return
            
        logger.info(f"Starting E2E pipeline for Lecture: {lecture_id} ({len(images)} images)")
        processed_images = []
        all_ocr_results = []
        
        # We loop through each image and run CV + OCR steps
        for idx, img_filename in enumerate(images):
            image_started = time.perf_counter()
            original_path = settings.UPLOAD_DIR / img_filename
            base_name = original_path.stem
            
            # Sub-filenames
            cropped_filename = f"{base_name}_cropped.jpg"
            warped_filename = f"{base_name}_warped.jpg"
            enhanced_filename = f"{base_name}_enhanced.jpg"
            
            cropped_path = settings.UPLOAD_DIR / cropped_filename
            warped_path = settings.UPLOAD_DIR / warped_filename
            enhanced_path = settings.UPLOAD_DIR / enhanced_filename
            
            # --- 1. Whiteboard Detection & Cropping ---
            await db.update_lecture(lecture_id, {
                "processing_status": f"Detecting Whiteboard (Image {idx+1}/{len(images)})"
            })
            stage_started = time.perf_counter()
            logger.info(f"Running detection on {img_filename}...")
            detector.detect_and_crop(str(original_path), save_path=str(cropped_path))
            logger.info("Stage timing | lecture=%s image=%d/%d stage=detect_crop elapsed=%.2fs", lecture_id, idx + 1, len(images), time.perf_counter() - stage_started)
            
            # --- 2. Perspective Correction ---
            await db.update_lecture(lecture_id, {
                "processing_status": f"Correcting Perspective (Image {idx+1}/{len(images)})"
            })
            stage_started = time.perf_counter()
            logger.info(f"Running perspective warping on cropped board...")
            detect_and_correct_board(str(cropped_path), save_path=str(warped_path))
            logger.info("Stage timing | lecture=%s image=%d/%d stage=perspective elapsed=%.2fs", lecture_id, idx + 1, len(images), time.perf_counter() - stage_started)
            
            # --- 3. Image Enhancement ---
            await db.update_lecture(lecture_id, {
                "processing_status": f"Enhancing Image (Image {idx+1}/{len(images)})"
            })
            stage_started = time.perf_counter()
            logger.info(f"Enhancing image quality...")
            enhance_whiteboard_image(str(warped_path), save_path=str(enhanced_path))
            logger.info("Stage timing | lecture=%s image=%d/%d stage=enhancement elapsed=%.2fs", lecture_id, idx + 1, len(images), time.perf_counter() - stage_started)
            
            processed_images.append(enhanced_filename)
            
            # --- 4. OCR Processing ---
            await db.update_lecture(lecture_id, {
                "processing_status": f"OCR Text Extraction (Image {idx+1}/{len(images)})"
            })
            
            # If PaddleOCR is initialized successfully, use it
            stage_started = time.perf_counter()
            if ocr_engine.initialized:
                logger.info(f"Running PaddleOCR on enhanced image...")
                try:
                    ocr_res = ocr_engine.extract_text(str(enhanced_path))
                    all_ocr_results.append(ocr_res)
                except Exception as ocr_err:
                    logger.warning(f"PaddleOCR failed: {ocr_err}. Attempting Vision OCR fallback.")
                    ocr_res = await run_vision_ocr_fallback(enhanced_path)
                    all_ocr_results.append(ocr_res)
            else:
                # PaddleOCR not initialized, run Vision OCR Fallback
                logger.info(f"PaddleOCR inactive. Running OpenRouter Vision OCR fallback...")
                ocr_res = await run_vision_ocr_fallback(enhanced_path)
                all_ocr_results.append(ocr_res)
            logger.info("Stage timing | lecture=%s image=%d/%d stage=ocr elapsed=%.2fs", lecture_id, idx + 1, len(images), time.perf_counter() - stage_started)

            logger.info("Image timing | lecture=%s image=%d/%d elapsed=%.2fs", lecture_id, idx + 1, len(images), time.perf_counter() - image_started)

        # --- 5. Lecture Reconstruction (Merge & Deduplicate) ---
        await db.update_lecture(lecture_id, {"processing_status": "Reconstructing Lecture"})
        stage_started = time.perf_counter()
        logger.info(f"Merging multiple board results...")
        merged_results = reconstruct_and_merge(all_ocr_results)
        logger.info("Stage timing | lecture=%s stage=reconstruction elapsed=%.2fs", lecture_id, time.perf_counter() - stage_started)

        # --- 5b. Diagram Detection & AI Description ---
        await db.update_lecture(lecture_id, {"processing_status": "Analyzing Diagrams"})
        stage_started = time.perf_counter()
        diagram_descriptions = []
        for idx, enhanced_filename in enumerate(processed_images):
            enhanced_path = settings.UPLOAD_DIR / enhanced_filename
            logger.info(f"Extracting diagrams for image {idx+1}...")
            desc = await describe_diagrams_with_ai(str(enhanced_path))
            if desc and "no diagrams detected" not in desc.lower():
                diagram_descriptions.append(f"Board {idx+1} visual structures:\n{desc}")
        logger.info("Stage timing | lecture=%s stage=diagram_analysis elapsed=%.2fs", lecture_id, time.perf_counter() - stage_started)
        
        # --- 6. AI Study Material Generation (OpenRouter) ---
        await db.update_lecture(lecture_id, {"processing_status": "Generating Study Material"})
        stage_started = time.perf_counter()
        logger.info(f"Querying AI for structured cleanup & note extraction...")
        
        clean_text = merged_results["full_text"]
        ai_materials = await ai_client.generate_study_material(clean_text, diagram_descriptions)
        logger.info("Stage timing | lecture=%s stage=ai_generation elapsed=%.2fs", lecture_id, time.perf_counter() - stage_started)
        
        # Parse Markdown structured notes into separate subtopics
        markdown_notes = ai_materials.get("structured_notes", "")
        parsed_topics = parse_markdown_to_topics(markdown_notes)
        
        # Update lecture in the database
        await db.update_lecture(lecture_id, {
            "ocr_result": {
                "full_text": clean_text,
                "average_confidence": merged_results["average_confidence"],
                "enhanced_images": processed_images
            },
            "summary": {
                "summary": ai_materials.get("summary", {"short": "", "detailed": ""}),
                "key_concepts": ai_materials.get("key_concepts", []),
                "structured_notes": markdown_notes,
                "topics": parsed_topics
            },
            "flashcards": ai_materials.get("flashcards", []),
            "quiz": ai_materials.get("quiz", []),
            "processing_status": "completed",
            "error_message": None
        })
        logger.info("Pipeline completed successfully for lecture: %s total_elapsed=%.2fs", lecture_id, time.perf_counter() - pipeline_started)
        
    except Exception as e:
        err_msg = f"Pipeline failed: {str(e)}"
        logger.error(err_msg)
        traceback.print_exc()
        await db.update_lecture(lecture_id, {
            "processing_status": "failed",
            "error_message": err_msg
        })

async def run_vision_ocr_fallback(enhanced_path: Path) -> List[dict]:
    """Helper that reads image bytes, performs Vision OCR, and wraps it into blocks."""
    with open(enhanced_path, "rb") as f:
        img_bytes = f.read()
    
    ocr_raw_text = await ai_client.perform_vision_ocr(img_bytes, mime_type="image/jpeg")
    
    # Restructure into standard block formats
    # Treat each line as a separate block
    blocks = []
    lines = ocr_raw_text.split("\n")
    for idx, line in enumerate(lines):
        if line.strip():
            blocks.append({
                "text": line.strip(),
                "confidence": 0.90, # default high confidence for vision transcription
                # Bounding box is unknown, assign dummy values
                "bbox": [[0, idx*20], [100, idx*20], [100, (idx+1)*20], [0, (idx+1)*20]]
            })
    return blocks

# Route: Upload files to a lecture
@router.post("/{lecture_id}/upload", status_code=status.HTTP_200_OK)
async def upload_lecture_images(
    lecture_id: str,
    files: List[UploadFile] = File(...),
    current_user: dict = Depends(get_current_user)
):
    lecture = await db.get_lecture(lecture_id)
    if not lecture:
        raise HTTPException(status_code=404, detail="Lecture not found")
    if lecture["user_id"] != current_user["id"]:
        raise HTTPException(status_code=403, detail="You do not have access to this lecture")
        
    saved_filenames = []
    
    for idx, file in enumerate(files):
        # Validate format
        extension = os.path.splitext(file.filename)[1].lower()
        if extension not in [".jpg", ".png", ".jpeg"]:
            raise HTTPException(status_code=400, detail=f"Unsupported file format: {file.filename}")
            
        # Create a unique filename: {lecture_id}_{random_hex}{extension}
        random_hex = secrets.token_hex(4)
        filename = f"{lecture_id}_{idx}_{random_hex}{extension}"
        filepath = settings.UPLOAD_DIR / filename
        
        # Save file to upload directory
        try:
            with open(filepath, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
            saved_filenames.append(filename)
        except Exception as e:
            logger.error(f"Error saving uploaded file: {e}")
            raise HTTPException(status_code=500, detail="Failed to save uploaded files.")
            
    # Update lecture's images list
    existing_images = lecture.get("images", [])
    new_images = existing_images + saved_filenames
    
    await db.update_lecture(lecture_id, {
        "images": new_images,
        "processing_status": "idle" # Reset processing status on new uploads
    })
    
    return {"message": "Files uploaded successfully", "images": new_images}

# Route: Run pipeline
@router.post("/{lecture_id}/run", status_code=status.HTTP_202_ACCEPTED)
async def run_pipeline(
    lecture_id: str,
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user)
):
    lecture = await db.get_lecture(lecture_id)
    if not lecture:
        raise HTTPException(status_code=404, detail="Lecture not found")
    if lecture["user_id"] != current_user["id"]:
        raise HTTPException(status_code=403, detail="You do not have access to this lecture")
        
    if not lecture.get("images"):
        raise HTTPException(status_code=400, detail="Please upload images before running the pipeline")
        
    # Start pipeline task in background
    background_tasks.add_task(run_pipeline_task, lecture_id)
    
    # Initialize status in database
    await db.update_lecture(lecture_id, {
        "processing_status": "queued",
        "error_message": None
    })
    
    return {"message": "Processing pipeline has been queued in the background.", "status": "queued"}
