// A crisp manga chapter-gutter divider between editorial sections.
export default function PageTurnTransition({
  label = "The story continues",
}: {
  label?: string;
}) {
  return (
    <div className="page-turn" aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
