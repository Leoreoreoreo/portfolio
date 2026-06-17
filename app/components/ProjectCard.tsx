import type { PointerEvent } from "react";
import type { Project } from "../data/projects";
import { ArrowUpRight, Github, Monitor } from "./icons";

// Pointer move over a card: set glare position + subtle 3D tilt (write CSS vars directly, no re-render).
function handleMove(e: PointerEvent<HTMLElement>) {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
  el.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);
  el.style.setProperty("--rx", `${((x - 0.5) * 12).toFixed(2)}deg`);
  el.style.setProperty("--ry", `${((0.5 - y) * 12).toFixed(2)}deg`);
}

function handleLeave(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  el.style.setProperty("--rx", "0deg");
  el.style.setProperty("--ry", "0deg");
}

export default function ProjectCard({
  project,
  onPreview,
}: {
  project: Project;
  onPreview: (p: Project) => void;
}) {
  const accent = project.accent ?? "var(--accent)";
  const hasLive = !!project.liveUrl;
  const hasRepo = !!project.repoUrl;

  const thumbInner = (
    <>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <span
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 120% at 20% 0%, ${accent}, transparent 60%), linear-gradient(160deg,#0c1733,#0a1024)`,
          }}
        />
      )}
      {/* darken the bottom so the title stays readable */}
      <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
      {(hasLive || hasRepo) && (
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/30 px-3 py-1 text-xs text-white/85 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          {hasLive ? (
            <>
              <Monitor width={13} height={13} /> Live preview
            </>
          ) : (
            <>
              <Github width={13} height={13} /> Source
            </>
          )}
        </span>
      )}
      <span className="absolute inset-x-6 bottom-5 text-2xl font-semibold tracking-tight text-white/90">
        {project.title}
      </span>
    </>
  );

  const thumbClass = "relative block aspect-[16/10] w-full overflow-hidden text-left";

  return (
    <article
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="glass liquid card group flex h-full flex-col overflow-hidden"
    >
      {/* Thumbnail: live → open in-site preview; repo → open source; neither → static */}
      {hasLive ? (
        <button onClick={() => onPreview(project)} className={thumbClass} aria-label={`Preview ${project.title}`}>
          {thumbInner}
        </button>
      ) : hasRepo ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className={thumbClass} aria-label={`${project.title} source`}>
          {thumbInner}
        </a>
      ) : (
        <div className={thumbClass}>{thumbInner}</div>
      )}

      <div className="relative z-[2] flex flex-1 flex-col p-5">
        <p className="text-sm leading-6 text-[var(--fg-dim)]">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 pt-1">
          {hasLive ? (
            <>
              <button onClick={() => onPreview(project)} className="btn btn-ghost h-9 text-sm">
                Live preview
              </button>
              {hasRepo && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost h-9 w-9 justify-center !px-0"
                  aria-label="View source"
                >
                  <Github width={16} height={16} />
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost ml-auto h-9 w-9 justify-center !px-0"
                aria-label="Open in new tab"
              >
                <ArrowUpRight width={16} height={16} />
              </a>
            </>
          ) : hasRepo ? (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost h-9 text-sm">
              Source <Github width={15} height={15} />
            </a>
          ) : (
            <span className="text-sm text-[var(--fg-faint)]">{project.note ?? "Internal · not public"}</span>
          )}
        </div>
      </div>
    </article>
  );
}
