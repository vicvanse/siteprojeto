"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { VT323 } from "next/font/google";
import { useLanguage } from "@/components/LanguageProvider";

const lcd = VT323({ weight: "400", subsets: ["latin"], variable: "--font-lcd", display: "swap", preload: false });

const YEARS = 80;
const START_AGE = 34;

/** One mark per year, clockwise from the top; every tenth is longer. */
function ticks(from: number, to: number) {
  let d = "";
  for (let i = from; i <= to; i++) {
    const a = (i / YEARS) * 2 * Math.PI;
    const s = Math.sin(a);
    const c = -Math.cos(a);
    const inner = i % 10 === 0 ? 150 : 162;
    d += `M${(200 + s * inner).toFixed(1)} ${(200 + c * inner).toFixed(1)}L${(200 + s * 182).toFixed(1)} ${(200 + c * 182).toFixed(1)}`;
  }
  return d;
}

/**
 * Desktop: the eighty years of the sentence beside it, as a dial. Drag around
 * it (or use the arrow keys) to your age: lived years dark, this one orange.
 * The age stays in the page: it is neither saved nor sent.
 */
export function LifeDial() {
  const { t } = useLanguage();
  const [age, setAge] = useState(START_AGE);
  const dragging = useRef(false);

  const set = (n: number) => setAge(Math.max(1, Math.min(YEARS, n)));

  const follow = (e: PointerEvent<HTMLDivElement>, jump: boolean) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    /* Near the centre the angle means nothing. */
    if (Math.hypot(x, y) < r.width * 0.08) return;
    const turn = (Math.atan2(x, -y) / (2 * Math.PI) + 1) % 1;
    const n = Math.round(turn * YEARS) % YEARS;
    setAge((prev) => {
      const end = prev > YEARS / 2 ? YEARS : 1;
      if (n === 0) return end;
      /* Dragging past the top stops there instead of wrapping around. */
      if (!jump && Math.abs(n - prev) > YEARS / 2) return end;
      return n;
    });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, number> = {
      ArrowRight: age + 1, ArrowUp: age + 1, ArrowLeft: age - 1, ArrowDown: age - 1,
      PageUp: age + 10, PageDown: age - 10, Home: 1, End: YEARS,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    set(next[e.key]);
  };

  const stop = () => {
    dragging.current = false;
  };

  return (
    <div className={`vh-dialbox ${lcd.variable}`}>
      <div
        className="vh-dial"
        role="slider"
        tabIndex={0}
        aria-label={t("home.dialHint")}
        aria-valuemin={1}
        aria-valuemax={YEARS}
        aria-valuenow={age}
        aria-valuetext={`${age} ${t("home.dialOf")}`}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          follow(e, true);
        }}
        onPointerMove={(e) => {
          if (dragging.current) follow(e, false);
        }}
        onPointerUp={stop}
        onPointerCancel={stop}
        onLostPointerCapture={stop}
      >
        <span className="vh-dial__disc" aria-hidden />
        <span className="vh-dial__lcd" aria-hidden>
          <b>{age}</b>
          <span>{t("home.dialOf")}</span>
        </span>
        <svg viewBox="0 0 400 400" aria-hidden>
          <path className="vh-dial__left" d={ticks(age + 1, YEARS)} />
          <path className="vh-dial__lived" d={ticks(1, age - 1)} />
          <path className="vh-dial__now" d={ticks(age, age)} />
        </svg>
      </div>
      <p className="vh-dial__hint" aria-hidden>{t("home.dialHint")}</p>
    </div>
  );
}
