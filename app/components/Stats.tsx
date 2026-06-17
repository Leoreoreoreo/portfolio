"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 600, suffix: "+", label: "audiobooks QC'd" },
  { value: 7500, suffix: "+", label: "hours of audio" },
  { value: 5, suffix: "+ yrs", label: "in production & dev" },
];

// Count up from 0 to the target when scrolled into view.
export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [vals, setVals] = useState<number[]>(() => STATS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setVals(STATS.map((s) => s.value));
      return;
    }

    let raf = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const dur = 1400;
      let t0 = 0;
      const step = (now: number) => {
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        setVals(STATS.map((s) => Math.round(s.value * e)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    const t = window.setTimeout(run, 1500); // fallback

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <div ref={ref} className="mt-8 grid grid-cols-3 gap-4">
      {STATS.map((s, i) => (
        <div key={s.label}>
          <div className="text-3xl font-semibold tracking-tight text-[var(--fg)]">
            {vals[i].toLocaleString()}
            {s.suffix}
          </div>
          <div className="mt-1 text-sm text-[var(--fg-faint)]">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
