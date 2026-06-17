// 站内演示页：模拟一个 Web 产品（笔记应用）。用于作品卡片的实时预览。
const notes = [
  { t: "产品路线图 Q3", d: "确定三个核心迭代方向，优先做实时协作。", c: "#dbeafe" },
  { t: "用户访谈纪要", d: "8 位用户，痛点集中在跨设备同步速度。", c: "#e0e7ff" },
  { t: "灵感 · 玻璃质感", d: "backdrop-filter + 渐变描边 + 顶部高光。", c: "#cffafe" },
  { t: "本周会议议程", d: "回顾上线指标，安排下个迭代的排期。", c: "#ede9fe" },
];

export default function GlassNotesDemo() {
  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: "linear-gradient(160deg,#eef4ff,#e7ecff 40%,#f5f0ff)",
        color: "#1b2440",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl px-6 py-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span
              className="grid h-8 w-8 place-items-center rounded-xl text-white"
              style={{ background: "linear-gradient(180deg,#5b8cff,#7c6bff)" }}
            >
              N
            </span>
            Glass Notes
          </div>
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="rounded-full bg-white/70 px-3 py-1 shadow-sm backdrop-blur">⌘K 搜索</span>
            <span className="h-9 w-9 rounded-full" style={{ background: "linear-gradient(180deg,#94b9ff,#c4b5fd)" }} />
          </div>
        </header>

        <h1 className="mt-8 text-3xl font-semibold tracking-tight">我的笔记</h1>
        <p className="text-slate-500">本地优先 · 实时同步 · PWA 离线可用</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {notes.map((n) => (
            <div
              key={n.t}
              className="rounded-2xl border border-white/60 p-5 shadow-[0_12px_40px_-16px_rgba(40,60,120,0.4)] backdrop-blur"
              style={{ background: `linear-gradient(160deg, ${n.c}, #ffffffcc)` }}
            >
              <div className="text-base font-semibold">{n.t}</div>
              <div className="mt-1 text-sm text-slate-600">{n.d}</div>
              <div className="mt-4">
                <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs text-slate-500">编辑于今天</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
