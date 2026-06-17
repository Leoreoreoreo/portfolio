import { site } from "../data/site";
import { ArrowUpRight } from "./icons";
import Words from "./Words";

export default function Footer() {
  return (
    <footer id="contact" className="mx-auto max-w-[1120px] px-6 pb-16 pt-8">
      <div
        data-spotlight
        className="glass liquid relative flex flex-col items-start gap-6 rounded-[var(--radius-lg)] p-8 md:flex-row md:items-center md:justify-between md:p-12"
      >
        <div className="relative z-[1]">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <Words text="Let's talk" />
          </h2>
          <p className="mt-2 text-[var(--fg-dim)]">Open to engineering roles, collaboration, or just a hello.</p>
        </div>

        <div className="relative z-[1] flex flex-wrap items-center gap-3">
          <a href={`mailto:${site.email}`} data-magnetic="0.4" className="btn btn-primary">
            {site.email}
          </a>
          {site.socials
            .filter((s) => s.label !== "Email")
            .map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
                {s.label} <ArrowUpRight width={15} height={15} />
              </a>
            ))}
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-[var(--fg-faint)]">
        © {site.year} {site.name} · Built with Next.js + Tailwind
      </p>
    </footer>
  );
}
