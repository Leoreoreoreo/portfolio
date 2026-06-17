"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// 元素滚动进入视口时淡入上浮。delay 用于卡片交错出现。
export default function Reveal({
  children,
  delay = 0,
  className = "",
  flip = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // 老浏览器无 IntersectionObserver：直接显示（不卡隐藏态）。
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
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${flip ? "flip" : ""} ${shown ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
