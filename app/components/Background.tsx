"use client";

import { useEffect, useRef } from "react";

// Dynamic background: colour orbs (CSS float) + pointer/scroll parallax + drifting particles (canvas).
// All respect prefers-reduced-motion; particle colour follows the active theme.
export default function Background() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Parallax: orbs drift slightly with the pointer and rise on scroll
  useEffect(() => {
    const layer = parallaxRef.current;
    if (!layer) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0,
      ty = 0,
      mx = 0,
      my = 0,
      sy = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const onScroll = () => {
      sy = window.scrollY;
    };
    const tick = () => {
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      layer.style.transform = `translate3d(${(mx * 40).toFixed(2)}px, ${(my * 40 - sy * 0.04).toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0,
      h = 0;
    type P = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    let particles: P[] = [];

    // Pre-render a soft-dot sprite (dark/light variants); drawImage is far cheaper than per-frame shadowBlur
    const makeSprite = (color: string) => {
      const s = document.createElement("canvas");
      const size = 64;
      s.width = s.height = size;
      const c = s.getContext("2d")!;
      const g = c.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0, color);
      g.addColorStop(1, "transparent");
      c.fillStyle = g;
      c.fillRect(0, 0, size, size);
      return s;
    };
    const spriteDark = makeSprite("rgba(150,190,255,0.9)");
    const spriteLight = makeSprite("rgba(70,110,230,0.75)");

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(60, Math.max(16, Math.floor((w * h) / 26000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(0.08 + Math.random() * 0.22),
        a: 0.2 + Math.random() * 0.5,
      }));
    };

    const paint = (animate: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.dataset.theme === "light";
      const sprite = light ? spriteLight : spriteDark;
      for (const p of particles) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = h + 12;
            p.x = Math.random() * w;
          }
          if (p.x < -12) p.x = w + 12;
          else if (p.x > w + 12) p.x = -12;
        }
        const d = p.r * 6;
        ctx.globalAlpha = p.a * (light ? 0.85 : 1);
        ctx.drawImage(sprite, p.x - d / 2, p.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    if (reduce) {
      paint(false);
    } else {
      const loop = () => {
        paint(true);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="bg-canvas" aria-hidden="true">
      <div ref={parallaxRef} className="bg-parallax">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
      </div>
      <canvas ref={canvasRef} className="bg-particles" />
      <div className="bg-grid" />
    </div>
  );
}
