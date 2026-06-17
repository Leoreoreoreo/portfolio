// 站内演示页：模拟一个 AI / 数据看板。用于作品卡片的实时预览。
const stats = [
  { k: "今日请求", v: "12,480", d: "+8.2%" },
  { k: "平均时延", v: "240ms", d: "-12ms" },
  { k: "准确率", v: "94.6%", d: "+0.4%" },
];

const bars = [42, 65, 53, 78, 60, 88, 72, 95, 81, 69, 84, 91];

export default function AiInsightDemo() {
  return (
    <div
      className="min-h-screen w-full text-slate-100"
      style={{
        background:
          "radial-gradient(800px 500px at 80% -10%,rgba(30,58,138,0.45),transparent), linear-gradient(160deg,#0a1024,#0b1430)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl px-6 py-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span
              className="grid h-8 w-8 place-items-center rounded-xl"
              style={{ background: "linear-gradient(180deg,#22d3ee,#4f8cff)", color: "#06122e" }}
            >
              AI
            </span>
            Insight 控制台
          </div>
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-300">● 在线</span>
        </header>

        <h1 className="mt-8 text-3xl font-semibold tracking-tight">文档问答 · 实时指标</h1>
        <p className="mt-1 text-slate-400">RAG 检索增强 · 引用溯源</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.k} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="text-sm text-slate-400">{s.k}</div>
              <div className="mt-1 text-2xl font-semibold">{s.v}</div>
              <div className="mt-1 text-xs text-emerald-400">{s.d}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="mb-4 text-sm text-slate-400">每小时调用量</div>
          <div className="flex h-40 items-end gap-2">
            {bars.map((b, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-md"
                style={{ height: `${b}%`, background: "linear-gradient(180deg,#4f8cff,#22d3ee)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
