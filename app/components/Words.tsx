"use client";

import { useEffect, useRef, useState } from "react";

// 逐字揭示：滚动进入视口时，标题文字一个个上浮淡入。
// 渲染为 inline 的 <span>，外层标题（h2/h3 等）由调用方提供，保留语义。
export default function Words({
  text,
  delay = 0,
  stagger = 45,
}: {
  text: string;
  delay?: number;
  stagger?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const chars = Array.from(text);

  return (
    <span ref={ref} className={`words ${shown ? "is-in" : ""}`}>
      {chars.map((ch, i) =>
        ch === " " ? (
          <span key={i}> </span>
        ) : (
          <span key={i} className="word" style={{ transitionDelay: `${delay + i * stagger}ms` }}>
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
