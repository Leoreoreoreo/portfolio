"use client";

import { useEffect, useState } from "react";
import type { Project } from "../data/projects";
import { ArrowUpRight, Close, Monitor, Smartphone } from "./icons";

export default function PreviewModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!project) return;
    setLoading(true);
    setDevice("desktop");
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} live preview`}
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-md" onClick={onClose} />

      <div className="glass glass-strong liquid reveal relative flex h-full max-h-[860px] w-full max-w-[1180px] flex-col overflow-hidden rounded-[var(--radius-lg)]">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-medium">{project.title}</span>
            <span className="hidden truncate text-sm text-[var(--fg-faint)] sm:inline">
              {project.liveUrl}
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden rounded-full bg-white/5 p-1 sm:flex">
              <button
                onClick={() => setDevice("desktop")}
                className={`flex h-8 w-9 items-center justify-center rounded-full transition-colors ${
                  device === "desktop" ? "bg-white/15 text-white" : "text-[var(--fg-dim)]"
                }`}
                aria-label="Desktop view"
              >
                <Monitor width={16} height={16} />
              </button>
              <button
                onClick={() => setDevice("mobile")}
                className={`flex h-8 w-9 items-center justify-center rounded-full transition-colors ${
                  device === "mobile" ? "bg-white/15 text-white" : "text-[var(--fg-dim)]"
                }`}
                aria-label="Mobile view"
              >
                <Smartphone width={16} height={16} />
              </button>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost h-9 text-sm"
            >
              Open <ArrowUpRight width={15} height={15} />
            </a>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-[var(--fg-dim)] transition-colors hover:bg-white/15 hover:text-white"
              aria-label="Close preview"
            >
              <Close width={18} height={18} />
            </button>
          </div>
        </div>

        {/* Preview area */}
        <div className="relative flex-1 overflow-hidden bg-[#0a1024]">
          {loading && (
            <div className="absolute inset-0 z-10 grid place-items-center text-[var(--fg-dim)]">
              <div className="flex flex-col items-center gap-3">
                <span className="h-7 w-7 animate-spin rounded-full border-2 border-white/20 border-t-[var(--accent)]" />
                Loading preview…
              </div>
            </div>
          )}

          <div className="flex h-full w-full items-center justify-center overflow-auto sm:p-4">
            <iframe
              key={project.slug}
              src={project.liveUrl}
              title={project.title}
              onLoad={() => setLoading(false)}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className={`h-full bg-white shadow-2xl transition-all ${
                device === "mobile"
                  ? "w-[390px] max-w-full rounded-[2rem] border-4 border-black/40"
                  : "w-full rounded-lg"
              }`}
            />
          </div>

          <p className="pointer-events-none absolute inset-x-0 bottom-0 px-4 py-2 text-center text-xs text-[var(--fg-faint)]">
            If the preview is blank, the site likely blocks embedding (X-Frame-Options).
          </p>
        </div>
      </div>
    </div>
  );
}
