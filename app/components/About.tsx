import Stats from "./Stats";
import Words from "./Words";

const stack = [
  { group: "语言", items: ["C#", "Python", "JavaScript", "SQL", "HTML/CSS"] },
  { group: "后端 & 框架", items: [".NET", "ASP.NET Core", "EF Core", "Blazor", "Flask"] },
  { group: "数据 & 云", items: ["SQL", "ADO.NET", "AWS S3", "AWS Transcribe", "MS Graph"] },
  { group: "测试 & 工具", items: ["xUnit", "NUnit", "TDD", "Docker", "FFmpeg", "Git", "Whisper.net"] },
];

const timeline = [
  { role: "有声书编辑 / 流程自动化", org: "Heavy Entertainment", when: "2019 – 至今" },
  { role: "C# 软件开发训练营", org: "Northcoders", when: "2026" },
  { role: "理学硕士 · 科学计算（Merit）", org: "University College London", when: "2019 – 2020" },
  { role: "工学学士 · 采矿工程", org: "中南大学", when: "2015 – 2019" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1120px] px-6 py-16">
      <div
        data-spotlight
        className="glass liquid relative grid gap-8 rounded-[var(--radius-lg)] p-8 md:grid-cols-[1.1fr_1fr] md:p-12"
      >
        <div className="relative z-[1]">
          <h2 className="text-3xl font-semibold tracking-tight">
            <Words text="关于我" />
          </h2>
          <p className="mt-4 text-lg leading-8 text-[var(--fg-dim)]">
            五年有声书制作教会我两件事：细节不容差错，而很多工作本不该靠手做。于是我写 Python 工具把重复劳动自动化 ——
            交付给团队，并在生产中跑了一年多。
          </p>
          <p className="mt-4 leading-8 text-[var(--fg-dim)]">
            越做越想深入，于是报名 Northcoders 系统学习 C# / .NET。我喜欢端到端地做事：理解系统、找到要修的地方、把它修好，
            并为产品与架构决策负责，把 AI 当作开发伙伴。
          </p>
          <p className="mt-4 italic text-[var(--fg-faint)]">「我接触的每一样东西，都要理解它、改造它、优化它。」</p>
          <Stats />
        </div>

        <div className="relative z-[1] grid gap-7">
          <div className="grid gap-5">
            {stack.map((s) => (
              <div key={s.group}>
                <p className="mb-2 text-sm text-[var(--fg-faint)]">{s.group}</p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <span key={i} className="chip">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div>
            <p className="mb-3 text-sm text-[var(--fg-faint)]">经历 & 教育</p>
            <ul className="flex flex-col gap-3">
              {timeline.map((t) => (
                <li key={t.role} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="min-w-0">
                    <span className="text-[var(--fg)]">{t.role}</span>
                    <span className="text-[var(--fg-dim)]"> · {t.org}</span>
                  </span>
                  <span className="whitespace-nowrap text-[var(--fg-faint)]">{t.when}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
