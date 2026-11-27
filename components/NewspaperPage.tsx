import type { ReactNode } from "react";
import PageTurnTransition from "./PageTurnTransition";
export default function NewspaperPage({
  id,
  kicker,
  title,
  children,
  turn = false,
  className = "",
}: {
  id: string;
  kicker: string;
  title: string;
  children: ReactNode;
  turn?: boolean;
  className?: string;
}) {
  return (
    <>
      <section
        id={id}
        className={`newspaper-section ${className}`}
        aria-labelledby={`${id}-title`}
      >
        <header className="section-heading">
          <div>
            <p className="eyebrow">{kicker}</p>
            <h2 id={`${id}-title`}>{title}</h2>
          </div>
          <span className="edition-label">CODE / INK / REPEAT</span>
        </header>
        {children}
      </section>
      {turn && <PageTurnTransition />}
    </>
  );
}
