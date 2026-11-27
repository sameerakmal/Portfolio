"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// A segmented cylindrical surface. The lower paper edge rolls over its reverse
// while the next section stays in the semantic document flow below it.
export default function PageTurnTransition({
  label = "The story continues",
}: {
  label?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 769px) and (prefers-reduced-motion: no-preference)",
      () => {
        const paths = Array.from(
          el.querySelectorAll<SVGPathElement>(".curl-strip"),
        );
        const shadow = el.querySelector<SVGEllipseElement>(".curl-shadow");
        const model = { progress: 0 };
        const draw = () => {
          const p = model.progress;
          const lift = Math.sin(p * Math.PI) * 67;
          const point = (x: number, t: number) => {
            const r = lift * (0.65 + (0.35 * x) / 1000);
            const a = t * Math.PI;
            return [
              x,
              37 +
                Math.sin((x / 1000) * Math.PI) * lift * 0.2 +
                Math.sin(a) * r +
                t * 5,
            ] as const;
          };
          paths.forEach((path, i) => {
            const t = i / 32,
              nt = (i + 1) / 32;
            const a = point(0, t),
              b = point(1000, t),
              c = point(1000, nt),
              d = point(0, nt);
            path.setAttribute(
              "d",
              `M${a[0]} ${a[1]}Q500 ${a[1] + lift * 0.32} ${b[0]} ${b[1]}L${c[0]} ${c[1]}Q500 ${d[1] + lift * 0.32} ${d[0]} ${d[1]}Z`,
            );
            const shade = Math.round(
              248 - 67 * Math.pow(Math.sin(t * Math.PI), 3),
            );
            path.setAttribute("fill", `rgb(${shade} ${shade} ${shade})`);
          });
          if (shadow) {
            shadow.setAttribute("ry", String(4 + lift * 0.2));
            shadow.setAttribute("cy", String(48 + lift * 0.6));
            shadow.style.opacity = String(Math.sin(p * Math.PI) * 0.3);
          }
        };
        draw();
        const tween = gsap.to(model, {
          progress: 1,
          ease: "none",
          onUpdate: draw,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "bottom 25%",
            scrub: true,
          },
        });
        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );
    return () => mm.revert();
  }, []);
  return (
    <div ref={root} className="page-turn" aria-hidden="true">
      <span>{label}</span>
      <svg viewBox="0 0 1000 145" preserveAspectRatio="none">
        <defs>
          <filter id="paper-blur">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>
        <ellipse
          className="curl-shadow"
          cx="500"
          cy="65"
          rx="480"
          ry="14"
          filter="url(#paper-blur)"
          opacity="0"
        />
        {Array.from({ length: 32 }, (_, i) => (
          <path key={i} className="curl-strip" />
        ))}
        <path d="M0 37H1000" fill="none" stroke="#111" strokeWidth="1" />
      </svg>
    </div>
  );
}
