import Link from "next/link";
import AnimatedMascot from "@/components/AnimatedMascot";
export default function NotFound() {
  return (
    <main id="main" className="journal not-found">
      <span className="eyebrow">FILE NOT FOUND / 404</span>
      <h1>
        This page slipped
        <br />
        out of the journal.
      </h1>
      <AnimatedMascot mood="archive" small />
      <Link className="button primary" href="/">
        Back to front page
      </Link>
    </main>
  );
}
