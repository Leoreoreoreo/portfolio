"use client";

import { useEffect } from "react";

// 点击处生成一圈扩散的玻璃涟漪。
export default function ClickRipple() {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const onDown = (e: PointerEvent) => {
      const r = document.createElement("span");
      r.className = "click-ripple";
      r.style.left = `${e.clientX}px`;
      r.style.top = `${e.clientY}px`;
      document.body.appendChild(r);
      const remove = () => r.remove();
      r.addEventListener("animationend", remove);
      window.setTimeout(remove, 900);
    };

    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
