"use client";
import { useState } from "react";
import { Network, Database, RotateCcw } from "lucide-react";
import type { Project } from "@/data/projects";
import RetroWindow from "./RetroWindow";

export default function AutoTubeArchitecture({
  stages,
}: {
  stages: NonNullable<Project["workflow"]>;
}) {
  const [selected, setSelected] = useState(0);
  return (
    <RetroWindow title="autotube.graph / inspect the workflow">
      <div className="autotube-architecture">
        <p className="eyebrow">
          <Network size={18} aria-hidden="true" /> LANGGRAPH / CONDITIONAL
          ROUTING
        </p>
        <ol className="autotube-stages">
          {stages.map((stage, index) => (
            <li key={stage.name}>
              <button
                onClick={() => setSelected(index)}
                aria-pressed={selected === index}
              >
                {stage.name}
              </button>
            </li>
          ))}
        </ol>
        <div className="autotube-feedback">
          <RotateCcw size={16} aria-hidden="true" /> Critic failure → evidence
          or script · Media failure → bounded recovery
        </div>
        <div className="autotube-stage-detail" aria-live="polite">
          <h3>{stages[selected].name}</h3>
          <p>{stages[selected].responsibility}</p>
        </div>
        <p className="autotube-persistence">
          <Database size={18} aria-hidden="true" /> Across every stage: typed
          state + SQLite checkpoints. SQL journals track quota, approvals and
          upload receipts.
        </p>
        <p className="fine-print">
          A source-based architecture explainer. Select a component to inspect
          its responsibilities.
        </p>
      </div>
    </RetroWindow>
  );
}
