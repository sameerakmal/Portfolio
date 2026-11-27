import os
import cv2
import numpy as np
from typing import Tuple, Optional, Dict, Any
import logging

logger = logging.getLogger("whiteboard_detector")

class WhiteboardDetector:
    def __init__(self, model_path: Optional[str] = None):
        self.model_path = model_path
        self.yolo_model = None
        
        if model_path:
            try:
                from ultralytics import YOLO
                logger.info(f"Loading YOLOv8 model from {model_path}...")
                self.yolo_model = YOLO(model_path)
                logger.info("YOLOv8 model loaded successfully.")
            except Exception as e:
                logger.warning(f"Could not load YOLOv8 model: {e}. Falling back to OpenCV detection.")

    def detect_and_crop(self, image_path: str, save_path: Optional[str] = None) -> Tuple[np.ndarray, Dict[str, Any]]:
        """
        Detects the whiteboard or blackboard in the image and crops it.
        Returns the cropped image and a dict containing detection metadata.
        """
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError(f"Could not read image from path: {image_path}")
            
        h, w = img.shape[:2]
        
        if self.yolo_model is not None:
            try:
                results = self.yolo_model(img, conf=0.25)
                best_box = None
                best_conf = 0.0
                best_cls = ""
                
                for r in results:
                    boxes = r.boxes
                    for box in boxes:
                        conf = float(box.conf[0])
                        cls_idx = int(box.cls[0])
                        cls_name = r.names[cls_idx]
                        
                        if conf > best_conf:
                            best_conf = conf
                            best_box = box.xyxy[0].tolist()
                            best_cls = cls_name
                            
                if best_box:
                    x1, y1, x2, y2 = map(int, best_box)
                    x1 = max(0, x1)
                    y1 = max(0, y1)
                    x2 = min(w, x2)
                    y2 = min(h, y2)
                    
                    cropped = img[y1:y2, x1:x2]
                    if save_path:
                        cv2.imwrite(save_path, cropped)
                    return cropped, {
                        "detector": "yolov8",
                        "class": best_cls,
                        "confidence": best_conf,
                        "bbox": [x1, y1, x2, y2]
                    }
            except Exception as e:
                logger.warning(f"YOLOv8 inference failed: {e}. Falling back to OpenCV detection.")
                
        hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
        h_val, s_val, v_val = cv2.split(hsv)
        
        wb_mask = cv2.inRange(hsv, np.array([0, 0, 150]), np.array([180, 80, 255]))
        
        bb_mask = cv2.inRange(hsv, np.array([0, 0, 0]), np.array([180, 255, 60]))
        
        wb_contours, _ = cv2.findContours(wb_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        bb_contours, _ = cv2.findContours(bb_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        best_wb_cnt = None
        max_wb_area = 0
        for c in wb_contours:
            area = cv2.contourArea(c)
            if area > max_wb_area:
                max_wb_area = area
                best_wb_cnt = c
                
        best_bb_cnt = None
        max_bb_area = 0
        for c in bb_contours:
            area = cv2.contourArea(c)
            if area > max_bb_area:
                max_bb_area = area
                best_bb_cnt = c
                
        board_type = "none"
        chosen_contour = None
        min_area_ratio = 0.15
        img_area = h * w
        
        if max_wb_area > max_bb_area and (max_wb_area / img_area) > min_area_ratio:
            board_type = "whiteboard"
            chosen_contour = best_wb_cnt
        elif max_bb_area > (img_area * min_area_ratio):
            board_type = "blackboard"
            chosen_contour = best_bb_cnt
            
        if chosen_contour is not None:
            x, y, border_w, border_h = cv2.boundingRect(chosen_contour)
            pad = 10
            x1 = max(0, x - pad)
            y1 = max(0, y - pad)
            x2 = min(w, x + border_w + pad)
            y2 = min(h, y + border_h + pad)
            
            cropped = img[y1:y2, x1:x2]
            metadata = {
                "detector": "opencv",
                "class": board_type,
                "confidence": 0.85,
                "bbox": [x1, y1, x2, y2]
            }
        else:
            pad_w = int(w * 0.02)
            pad_h = int(h * 0.02)
            cropped = img[pad_h:h - pad_h, pad_w:w - pad_w]
            metadata = {
                "detector": "opencv_fallback",
                "class": "whiteboard_assumed",
                "confidence": 0.50,
                "bbox": [pad_w, pad_h, w - pad_w, h - pad_h]
            }
            
        if save_path:
            cv2.imwrite(save_path, cropped)
            
        return cropped, metadata

if __name__ == "__main__":
    detector = WhiteboardDetector()
    print("Whiteboard detector module ready.")
