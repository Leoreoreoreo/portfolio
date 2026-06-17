import type { PointerEvent } from "react";
import type { Project } from "../data/projects";
import { ArrowUpRight, Github, Monitor } from "./icons";

// 指针在卡片上移动：设置高光位置 + 轻微 3D 倾斜（直接写 CSS 变量，避免 re-render）。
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
      {/* 底部压暗，保证标题可读 */}
      <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
      {!project.image && (
        <span className="absolute left-4 top-4 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </span>
      )}
      {(hasLive || hasRepo) && (
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/30 px-3 py-1 text-xs text-white/85 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
          {hasLive ? (
            <>
              <Monitor width={13} height={13} /> 实时预览
            </>
          ) : (
            <>
              <Github width={13} height={13} /> 查看源码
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
      {/* 缩略图：有线上版 → 打开站内预览；有仓库 → 跳源码；都没有 → 静态展示 */}
      {hasLive ? (
        <button onClick={() => onPreview(project)} className={thumbClass} aria-label={`预览 ${project.title}`}>
          {thumbInner}
        </button>
      ) : hasRepo ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className={thumbClass} aria-label={`${project.title} 源码`}>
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
                实时预览
              </button>
              {hasRepo && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost h-9 w-9 justify-center !px-0"
                  aria-label="查看源码"
                >
                  <Github width={16} height={16} />
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost ml-auto h-9 w-9 justify-center !px-0"
                aria-label="在新标签打开"
              >
                <ArrowUpRight width={16} height={16} />
              </a>
            </>
          ) : hasRepo ? (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn btn-ghost h-9 text-sm">
              查看源码 <Github width={15} height={15} />
            </a>
          ) : (
            <span className="text-sm text-[var(--fg-faint)]">{project.note ?? "内部项目 · 暂不公开"}</span>
          )}
        </div>
      </div>
    </article>
  );
}
