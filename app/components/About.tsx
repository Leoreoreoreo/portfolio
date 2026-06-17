import Stats from "./Stats";
import Words from "./Words";

const stack = [
  { group: "Languages", items: ["C#", "Python", "JavaScript", "SQL", "HTML/CSS"] },
  { group: "Backend & Frameworks", items: [".NET", "ASP.NET Core", "EF Core", "Blazor", "Flask"] },
  { group: "Data & Cloud", items: ["SQL", "ADO.NET", "AWS S3", "AWS Transcribe", "MS Graph"] },
  { group: "Testing & Tools", items: ["xUnit", "NUnit", "TDD", "Docker", "FFmpeg", "Git", "Whisper.net"] },
];

const timeline = [
  { role: "Audiobook Editor / Workflow Automation", org: "Heavy Entertainment", when: "2019 – Present" },
  { role: "C# Software Development Bootcamp", org: "Northcoders", when: "2026" },
  { role: "MSc Scientific Computing (Merit)", org: "University College London", when: "2019 – 2020" },
  { role: "BEng Mining Engineering", org: "Central South University", when: "2015 – 2019" },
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
            <Words text="About" />
          </h2>
          <p className="mt-4 text-lg leading-8 text-[var(--fg-dim)]">
            Five years in audiobook production taught me two things: the work is unforgiving on detail, and a lot of it
            shouldn&apos;t be done by hand. So I started building Python tools to automate it — shipped to my own team
            and running in production for over a year.
          </p>
          <p className="mt-4 leading-8 text-[var(--fg-dim)]">
            The deeper I went, the more I wanted to keep going — so I joined Northcoders to learn C# / .NET properly. I
            work best end-to-end: understanding the system, finding what to fix, shipping the fix, and owning product and
            architecture decisions, with AI as a development partner.
          </p>
          <p className="mt-4 italic text-[var(--fg-faint)]">
            &ldquo;Everything I touch, I understand, change, optimise.&rdquo;
          </p>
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
            <p className="mb-3 text-sm text-[var(--fg-faint)]">Experience &amp; Education</p>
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
