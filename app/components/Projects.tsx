"use client";

import { useCallback, useState } from "react";
import { categories, projects, type Project } from "../data/projects";
import ProjectCard from "./ProjectCard";
import PreviewModal from "./PreviewModal";
import Reveal from "./Reveal";
import Words from "./Words";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <section id="work" className="mx-auto max-w-[1120px] px-6 py-16">
      <Reveal>
        <header className="mb-10">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            <Words text="Work" />
          </h2>
          <p className="mt-2 text-[var(--fg-dim)]">
            A few highlights — ones with a live version preview in-page; the rest link to source.
          </p>
        </header>
      </Reveal>

      {categories.map((cat) => {
        const items = projects.filter((p) => p.category === cat.key);
        if (items.length === 0) return null;

        return (
          <div key={cat.key} className="mb-14">
            <div className="mb-5 flex items-center gap-3">
              <h3 className="text-xl font-medium">{cat.label}</h3>
              <span className="text-sm text-[var(--fg-faint)]">{items.length}</span>
              <span className="ml-1 hidden text-sm text-[var(--fg-dim)] sm:inline">— {cat.blurb}</span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <Reveal key={p.slug} flip delay={i * 70} className="h-full">
                  <ProjectCard project={p} onPreview={setActive} />
                </Reveal>
              ))}
            </div>
          </div>
        );
      })}

      <PreviewModal project={active} onClose={close} />
    </section>
  );
}
