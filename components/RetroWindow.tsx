import type { ReactNode } from "react";
export default function RetroWindow({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`retro-window ${className}`}>
      <div className="window-bar">
        <span className="window-controls" aria-hidden="true">
          <i />
          <i />
        </span>
        <span>{title}</span>
        <span className="window-handle" aria-hidden="true">
          ▤
        </span>
      </div>
      {children}
    </div>
  );
}
