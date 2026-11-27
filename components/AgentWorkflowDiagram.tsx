"use client";
import { useState } from "react";
import {
  Braces,
  BrainCircuit,
  Wrench,
  Play,
  ScanEye,
  GitBranch,
  Check,
  RotateCcw,
} from "lucide-react";
import RetroWindow from "./RetroWindow";
const nodes = [
  {
    name: "Input",
    icon: Braces,
    description:
      "Start with a goal and context. A clear request gives the workflow a useful boundary.",
    example: "“Turn these board images into study notes.”",
  },
  {
    name: "Agent",
    icon: BrainCircuit,
    description:
      "Interpret the goal and plan the next step. This diagram explains the pattern; it does not call a live model.",
    example: "Identify the board, extract text, then reconstruct the lecture.",
  },
  {
    name: "Tools",
    icon: Wrench,
    description:
      "Choose a specific capability. Tools should have clear inputs, outputs, and failure states.",
    example: "OpenCV, PaddleOCR, a database, or a permitted API.",
  },
  {
    name: "Execute",
    icon: Play,
    description:
      "Run the chosen operation with validated inputs. Keep expensive work outside the user interface.",
    example: "Correct perspective and extract readable text.",
  },
  {
    name: "Observe",
    icon: ScanEye,
    description:
      "Read the actual result rather than assuming success. Surface errors and intermediate progress.",
    example: "Did OCR return useful text? Is another image needed?",
  },
  {
    name: "Decide",
    icon: GitBranch,
    description:
      "Use the observation to continue, retry, ask for input, or stop. Bound retries and preserve operator control.",
    example:
      "If text is usable, summarize it; otherwise request a clearer image.",
  },
  {
    name: "Output",
    icon: Check,
    description:
      "Return an inspectable result with useful context. The user should understand what happened.",
    example: "Notes, flashcards, and a quiz to review.",
  },
];
export default function AgentWorkflowDiagram() {
  const [selected, setSelected] = useState(0);
  const node = nodes[selected];
  return (
    <RetroWindow title="agent_workflow.exe — interactive explainer">
      <div className="workflow">
        <div className="workflow-nodes">
          {nodes.map((n, i) => (
            <button
              aria-pressed={selected === i}
              key={n.name}
              onClick={() => setSelected(i)}
            >
              <n.icon size={24} />
              <span>{n.name}</span>
            </button>
          ))}
        </div>
        <div className="workflow-detail" aria-live="polite">
          <span className="eyebrow">
            {node.name.toUpperCase()} / INSIDE THE LOOP
          </span>
          <p>{node.description}</p>
          <code>{node.example}</code>
        </div>
        <div className="workflow-caption">
          <span>
            <RotateCcw size={14} /> Observe. Decide. Repeat when necessary.
          </span>
          <span>Click a stage to inspect</span>
        </div>
      </div>
    </RetroWindow>
  );
}
