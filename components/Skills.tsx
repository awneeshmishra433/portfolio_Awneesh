"use client";

import { useState } from "react";
import {
  CloudIcon,
  CodeBracketIcon,
  CommandLineIcon,
  CpuChipIcon,
  ServerStackIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { cn } from "@/lib/utils";

function CategoryIcon({ id }: { id: string }) {
  const cls = "h-5 w-5 text-violet-200";
  switch (id) {
    case "ai-ml":
      return <CpuChipIcon className={cls} aria-hidden="true" />;
    case "backend":
      return <ServerStackIcon className={cls} aria-hidden="true" />;
    case "languages":
      return <CodeBracketIcon className={cls} aria-hidden="true" />;
    case "frontend":
      return <SparklesIcon className={cls} aria-hidden="true" />;
    case "cloud":
      return <CloudIcon className={cls} aria-hidden="true" />;
    default:
      return <CommandLineIcon className={cls} aria-hidden="true" />;
  }
}

export function Skills() {
  const [selected, setSelected] = useState<string>("all");

  const visibleCategories =
    selected === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selected);

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8"
    >
      <Reveal className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          Technical Arsenal
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Skills &amp; <span className="gradient-text">Core Stack</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-slate-400">
          Focused on full-stack MERN development, Java &amp; Spring Boot microservices, scalable REST APIs, and AI/ML systems with PyTorch &amp; RAG.
        </p>
      </Reveal>

      {/* Filter Pills */}
      <Reveal delay={80}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelected("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs sm:text-sm font-medium transition",
              selected === "all"
                ? "border-violet-400 bg-violet-500/20 text-white shadow-md shadow-violet-600/20"
                : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600 hover:text-white"
            )}
          >
            All ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelected(cat.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-xs sm:text-sm font-medium transition",
                selected === cat.id
                  ? "border-violet-400 bg-violet-500/20 text-white shadow-md shadow-violet-600/20"
                  : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600 hover:text-white"
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Balanced 3x2 grid (expands cleanly when filtered) */}
      <div
        className={cn(
          "mt-10 grid gap-5",
          selected === "all"
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            : "mx-auto max-w-2xl grid-cols-1"
        )}
      >
        {visibleCategories.map((category, idx) => (
          <Reveal key={category.id} delay={idx * 60}>
            <TiltCard
              maxTilt={4}
              className="glass-panel flex flex-col rounded-2xl p-6 transition hover:border-violet-500/40"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br",
                    category.accent
                  )}
                >
                  <CategoryIcon id={category.id} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="text-xs text-slate-400">{category.subtitle}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
