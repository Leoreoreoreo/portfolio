"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../data/site";
import { ArrowUpRight, Close, Menu } from "./icons";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLDivElement>(null);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      // Auto-hide: tuck away when scrolling down past the hero, reveal when scrolling up.
      setHidden(y > lastY.current && y > 160);
      lastY.current = y;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (progressRef.current) progressRef.current.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // scrollspy: highlight the nav item for the section currently in view
  useEffect(() => {
    const ids = site.nav.map((n) => n.href.replace("#", ""));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <header
        className={`fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4 transition-transform duration-300 ${
          hidden && !open ? "-translate-y-[150%]" : "translate-y-0"
        }`}
      >
        <nav
          className={`glass liquid flex w-full max-w-[1120px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-colors ${
            scrolled ? "glass-strong" : ""
          }`}
        >
          <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2 font-semibold tracking-tight">
            <span
              className="grid h-7 w-7 place-items-center rounded-full text-sm"
              style={{ background: "linear-gradient(180deg,var(--accent),var(--accent-3))", color: "#06122e" }}
            >
              {site.name?.[0] ?? "•"}
            </span>
            <span>{site.name}</span>
          </a>

          <div className="hidden items-center gap-1 sm:flex">
            {site.nav.map((n) => {
              const on = active === n.href.replace("#", "");
              return (
                <a
                  key={n.href}
                  href={n.href}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    on ? "bg-white/10 text-[var(--fg)]" : "text-[var(--fg-dim)] hover:text-[var(--fg)]"
                  }`}
                >
                  {n.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <span className="hidden sm:inline-flex">
              <a href="#contact" data-magnetic="0.3" className="btn btn-primary h-9 text-sm">
                Contact <ArrowUpRight width={16} height={16} />
              </a>
            </span>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg-dim)] transition-colors hover:bg-white/10 hover:text-[var(--fg)] sm:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <Close width={20} height={20} /> : <Menu width={20} height={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      {open && (
        <>
          <div className="fixed inset-0 z-30 sm:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="glass liquid reveal fixed inset-x-4 top-[78px] z-40 flex flex-col gap-1 rounded-[22px] p-3 sm:hidden">
            {site.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-[var(--fg-dim)] transition-colors hover:bg-white/10 hover:text-[var(--fg)]"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-1 justify-center"
            >
              Contact <ArrowUpRight width={16} height={16} />
            </a>
          </div>
        </>
      )}
    </>
  );
}
