"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Content stays visible before hydration and when animation is unavailable.
export default function MangaMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    let observer: IntersectionObserver | undefined;

    const stop = () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const start = () => {
      stop();
      if (preference.matches || !Element.prototype.animate) return;

      const targets = document.querySelectorAll<HTMLElement>(
        ".masthead, .hero-label, .hero-copy h1, .hero-deck, .hero-intro, " +
          ".hero-actions, .hero-socials, .hero-illustration, .quick-links, " +
          ".front-teasers > div, .section-heading, .about-layout > *, " +
          ".project-card, .workshop-grid article, .lab-intro, .workflow, " +
          ".lab-notes > div, .skill-group, .education-grid > *, " +
          ".contact-grid > *, .case-heading, .case-body",
      );

      const play = (element: HTMLElement, delay = 0) => {
        const animation = element.animate(
          [
            { translate: "0 24px" },
            { translate: "0 -3px", offset: 0.8 },
            { translate: "0 0" },
          ],
          {
            duration: 520,
            delay,
            easing: "cubic-bezier(.22, 1, .36, 1)",
            fill: "backwards",
          },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      };

      observer = new IntersectionObserver(
        (entries) => {
          let stagger = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            play(entry.target as HTMLElement, Math.min(stagger++ * 65, 260));
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.08 },
      );

      targets.forEach((target) => {
        // Don't animate sections above the visitor's restored scroll position.
        if (target.getBoundingClientRect().bottom > 0) observer?.observe(target);
      });
    };

    start();
    preference.addEventListener("change", start);
    return () => {
      stop();
      preference.removeEventListener("change", start);
    };
  }, [pathname]);

  return null;
}
