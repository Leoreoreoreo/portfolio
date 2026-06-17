import { site } from "../data/site";
import { ArrowRight, ArrowUpRight, Download, Sparkles } from "./icons";

export default function Hero() {
  const github = site.socials.find((s) => s.label === "GitHub")?.href ?? "#";

  return (
    <section className="reveal mx-auto flex max-w-[1120px] flex-col items-start px-6 pb-20 pt-40 sm:pt-48">
      <span className="chip mb-6">
        <Sparkles width={14} height={14} /> Open to work
      </span>

      <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
        Hi, I&apos;m <span className="text-gradient">{site.name}</span>.
      </h1>

      <p className="mt-5 text-pretty text-xl font-medium tracking-tight text-[var(--fg-dim)] sm:text-2xl">
        {site.role}
      </p>

      <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--fg-dim)]">{site.tagline}</p>

      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#work" data-magnetic="0.3" className="btn btn-primary">
          View work <ArrowRight width={18} height={18} />
        </a>
        <a href="/Leo_Zhang_CV.pdf" download data-magnetic="0.3" className="btn btn-ghost">
          Download CV <Download width={16} height={16} />
        </a>
        <a href={github} target="_blank" rel="noreferrer" data-magnetic="0.3" className="btn btn-ghost">
          GitHub <ArrowUpRight width={16} height={16} />
        </a>
      </div>
    </section>
  );
}
