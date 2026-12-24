"use client";

import { useEffect, useRef } from "react";
import { LivingRingMark } from "@/components/label/LivingRingMark";

const COUNT = 80;
const TAU = Math.PI * 2;
/** Half-width of the swell, in radians. */
const SPREAD = 0.62;
/** Idle drift: one turn every 40 seconds. */
const DRIFT = TAU / 40;
const START = TAU * 0.425;
/** Seconds the marks follow the pointer before they go their own way, and for how long. */
const FOLLOW_FOR = 7;
const ALONE_FOR = 7;

/** Shortest signed way from a to b around the circle. */
const turnTo = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));

/** Geometry of mark i when the swell is centred on `angle` (0 = top, clockwise). */
function mark(i: number, angle: number) {
  const a = (i / COUNT) * TAU;
  const d = turnTo(a, angle);
  const k = Math.exp(-(d * d) / (2 * (SPREAD / 2) ** 2));
  const inner = (i % 10 === 0 ? 156 : 163) - 13 * k;
  const outer = 180 + 7 * k;
  const s = Math.sin(a);
  const c = -Math.cos(a);
  return {
    x1: (200 + s * inner).toFixed(2),
    y1: (200 + c * inner).toFixed(2),
    x2: (200 + s * outer).toFixed(2),
    y2: (200 + c * outer).toFixed(2),
    strokeWidth: (3 + 2.5 * k).toFixed(2),
    strokeOpacity: (0.34 + 0.66 * k).toFixed(3),
  };
}

const nearest = (angle: number) => ((Math.round((angle / TAU) * COUNT) % COUNT) + COUNT) % COUNT;

/**
 * Desktop: the Living Ring inside a ring of marks. The marks swell toward the
 * pointer, wherever it is on the page, and drift slowly around when it rests.
 * After FOLLOW_FOR seconds of following they ignore it for ALONE_FOR seconds.
 */
export function LivingDial() {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    /* The page holds two dials (desktop and compact home) and shows one of
       them, or neither on phones: only the one on screen runs. */
    const shown = () => el.getClientRects().length > 0;
    let running = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lines = Array.from(el.querySelectorAll("line"));
    let angle = START;
    let target: number | null = null;
    let movedAt = 0;
    let followed = 0;
    let alone = 0;
    let last = 0;
    let lit = nearest(START);
    let frame = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      movedAt = performance.now();
      /* Right at the centre the direction means nothing. */
      if (Math.hypot(x, y) > 6) target = Math.atan2(x, -y);
    };

    const tick = (now: number) => {
      const gap = last ? now - last : 0;
      /* Motion takes short steps; the clock keeps real time on slow screens
         (but not while the tab is hidden). */
      const dt = Math.min(gap, 64) / 1000;
      const clock = Math.min(gap, 1000) / 1000;
      last = now;
      if (alone > 0) {
        alone -= clock;
        angle += DRIFT * dt;
      } else if (target !== null && now - movedAt < 2500) {
        followed += clock;
        if (followed >= FOLLOW_FOR) {
          followed = 0;
          alone = ALONE_FOR;
        }
        angle += turnTo(angle, target) * (1 - Math.exp(-dt * 7));
      } else {
        target = null;
        angle += DRIFT * dt;
      }
      for (let i = 0; i < COUNT; i++) {
        const m = mark(i, angle);
        const l = lines[i];
        l.setAttribute("x1", m.x1);
        l.setAttribute("y1", m.y1);
        l.setAttribute("x2", m.x2);
        l.setAttribute("y2", m.y2);
        l.setAttribute("stroke-width", m.strokeWidth);
        l.setAttribute("stroke-opacity", m.strokeOpacity);
      }
      const n = nearest(angle);
      if (n !== lit) {
        lines[lit].removeAttribute("class");
        lines[n].setAttribute("class", "is-lit");
        lit = n;
      }
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      const run = shown() && !still.matches;
      if (run === running) return;
      running = run;
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      last = 0;
      if (!run) return;
      window.addEventListener("pointermove", onMove, { passive: true });
      frame = requestAnimationFrame(tick);
    };
    sync();
    window.addEventListener("resize", sync);
    still.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", sync);
      still.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="vh-dial" aria-hidden>
      <span className="vh-mark__disc">
        <LivingRingMark className="vh-mark__ring" />
      </span>
      <svg ref={svg} className="vh-dial__marks" viewBox="0 0 400 400">
        {Array.from({ length: COUNT }, (_, i) => (
          <line key={i} className={i === nearest(START) ? "is-lit" : undefined} {...mark(i, START)} />
        ))}
      </svg>
    </div>
  );
}
