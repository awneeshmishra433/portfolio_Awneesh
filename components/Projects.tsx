"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowTopRightOnSquareIcon,
  ArrowsPointingOutIcon,
  CodeBracketSquareIcon,
} from "@heroicons/react/24/outline";
import { SiGithub } from "react-icons/si";

import { BONUS_REPOS, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "@/components/ProjectModal";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8"
    >
      <Reveal className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          Selected Work
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-slate-400">
          Real AI/ML systems and full-stack applications with verified repositories, screenshots, and live deployments. Click any card to explore the gallery &amp; architecture.
        </p>
      </Reveal>

      {/* Balanced 3-column grid — zero orphan cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 80} className="h-full min-w-0">
            <TiltCard
              maxTilt={5}
              className="glass-panel group flex h-full flex-col rounded-2xl transition hover:border-violet-500/45"
            >
              {/* Preview image area */}
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`Open details and gallery for ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                {project.images[0] && (
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#070913]/85 via-transparent to-transparent opacity-70" />

                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 font-mono text-[11px] font-medium text-violet-200 backdrop-blur-md">
                  {project.category}
                </span>

                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md opacity-90 transition group-hover:border-cyan-400/60">
                  <ArrowsPointingOutIcon className="h-3.5 w-3.5" />
                  {project.images.length > 1
                    ? `${project.images.length} photos`
                    : "Inspect"}
                </span>
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <p className="font-mono text-[11px] text-slate-400">
                  {project.period}
                </p>
                <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                {/* Highlights pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="rounded-md px-1.5 py-0.5 text-[11px] text-slate-400">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>

                {/* Card footer actions */}
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-violet-400 hover:text-white"
                    >
                      <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                      Code
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600/90 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-violet-500"
                      >
                        Live Demo
                        <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="ml-auto text-xs font-medium text-cyan-300 hover:text-cyan-200 transition"
                    >
                      Details &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Bonus DSA & Interview Repos */}
      <Reveal delay={160} className="mt-12">
        <div className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <CodeBracketSquareIcon className="h-5 w-5 text-violet-300" />
              <h3 className="text-base font-semibold text-white">
                DSA &amp; Interview Prep Repositories
              </h3>
            </div>
            <a
              href="https://github.com/awneeshmishra433?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-cyan-300 hover:text-cyan-200 transition"
            >
              View all 17 repos &rarr;
            </a>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {BONUS_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition hover:border-violet-500/45 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-xs font-semibold text-white group-hover:text-violet-300">
                    {repo.name}
                  </span>
                  <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                    {repo.language}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {repo.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
