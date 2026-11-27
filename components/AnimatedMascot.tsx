"use client";
import { useEffect, useRef, useState } from "react";
type Mood =
  | "greeting"
  | "reading"
  | "projects"
  | "lab"
  | "tools"
  | "education"
  | "archive"
  | "envelope";
export default function AnimatedMascot({
  mood = "greeting",
  small = false,
}: {
  mood?: Mood;
  small?: boolean;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const o = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    o.observe(node);
    return () => o.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      viewBox="0 0 480 390"
      role="img"
      aria-label={`Inky, an original manga computer mascot, ${mood}`}
      className={`mascot ${small ? "mascot-small" : ""} ${active ? "is-active" : ""}`}
    >
      <defs>
        <pattern
          id={`dots-${mood}`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".85" fill="#111" />
        </pattern>
      </defs>
      <ellipse cx="248" cy="346" rx="173" ry="15" fill={`url(#dots-${mood})`} />
      <g
        className="mascot-body"
        stroke="#111"
        strokeWidth="4"
        strokeLinejoin="round"
      >
        <path
          d="M143 98 321 84 356 116 356 290 329 315 138 315 114 286 114 130Z"
          fill="#111"
        />
        <path
          d="M130 94 309 94Q329 94 329 116V280Q329 299 310 299H131Q111 299 111 279V116Q111 94 130 94Z"
          fill="white"
        />
        <path d="M315 101 329 116V280Q329 299 310 299h-15V101Z" fill={`url(#dots-${mood})`} stroke="none" />
        <rect x="128" y="110" width="183" height="141" rx="15" fill="white" />
        <rect x="141" y="122" width="158" height="117" rx="11" fill="#111" />
        <g
          stroke="#ffe229"
          strokeWidth="8"
          strokeLinecap="square"
          className="mascot-eyes"
        >
          <path d="M181 158V177M253 158V177" />
        </g>
        <path
          d="M188 199Q217 219 246 199"
          stroke="white"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M143 275H182M258 272H296" strokeWidth="6" />
        <circle className="mascot-power" cx="232" cy="273" r="7" fill="#ffe229" />
        <path d="m263 129-11 23h14l-8 23 28-30h-16l10-16Z" fill="#ffe229" stroke="none" />
        <path
          d="M156 301 149 325 196 329 205 300M271 301 277 325 320 325 310 300"
          fill="white"
        />
        <path d="m136 328 175 0 27 17-222 0Z" fill="white" />
        <path d="M144 335h144" strokeDasharray="5 4" strokeWidth="3" />
        <path
          d="M331 182Q385 182 379 237Q375 261 351 262"
          fill="none"
          strokeWidth="9"
        />
        <path d="M112 189Q77 180 69 153" strokeWidth="9" fill="none" />
        <g className="mascot-wave">
          <path
            d="M69 155 48 125Q45 119 50 116Q56 112 61 120L69 130 62 105Q60 98 66 97Q72 96 75 105L81 123 80 101Q80 95 86 95Q93 96 93 103L94 130Q95 147 82 157Z"
            fill="white"
          />
        </g>
        {mood === "reading" || mood === "education" ? (
          <path d="m158 243 60 13 58-13v65l-58 12-60-12Z" fill="white" />
        ) : null}
        {mood === "lab" ? (
          <g>
            <path
              d="M369 245v26l-20 35q-5 10 8 10h49q12 0 7-10l-20-35v-26"
              fill="white"
            />
            <path d="M358 296h47" />
          </g>
        ) : null}
        {mood === "envelope" ? (
          <g>
            <rect x="164" y="250" width="118" height="68" fill="white" />
            <path d="m164 250 59 42 59-42" fill="none" />
          </g>
        ) : null}
        {mood === "archive" ? (
          <path d="m160 270 35-12 19 12h69v53H160Z" fill="white" />
        ) : null}
        {mood === "tools" ? (
          <path d="m180 288 57-57 16 16-57 57Z" fill="white" />
        ) : null}
      </g>
      <g className="mascot-sparks" fill="none" stroke="#111" strokeWidth="2">
        <path d="m361 75 4-15m13 25 13-7M93 68l-6-10m14 2 3-12" />
        <path d="M393 125h12m-6-6v12M65 225h12m-6-6v12" />
      </g>
      <text x="196" y="70" fontFamily="monospace" fontSize="14" fill="#444">
        hello, world_
      </text>
    </svg>
  );
}
