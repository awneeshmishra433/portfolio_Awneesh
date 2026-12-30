import {
  AcademicCapIcon,
  CheckBadgeIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";

import { CERTIFICATIONS, EDUCATION } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const TYPE_STYLES: Record<string, string> = {
  "AI & ML": "border-violet-500/35 bg-violet-500/15 text-violet-200",
  "Full-Stack": "border-cyan-500/35 bg-cyan-500/15 text-cyan-200",
  Java: "border-amber-500/35 bg-amber-500/15 text-amber-200",
  Cloud: "border-emerald-500/35 bg-emerald-500/15 text-emerald-200",
  Leadership: "border-pink-500/35 bg-pink-500/15 text-pink-200",
};

export function EducationAndCerts() {
  return (
    <>
      {/* Education — Clean left-spine timeline (zero overlap at any viewport) */}
      <section
        id="education"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8"
      >
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            Academic Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            <span className="gradient-text">Education</span>
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-3xl pl-8 sm:pl-10">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 left-3 top-3 w-px bg-gradient-to-b from-violet-500/70 via-cyan-400/50 to-transparent sm:left-3.5"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.degree} delay={idx * 100}>
                <article className="relative glass-panel rounded-2xl p-6 transition hover:border-violet-500/45">
                  {/* Spine Node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[#070913] sm:-left-[34px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10">
                        {idx === 1 ? (
                          <TrophyIcon className="h-5 w-5 text-amber-300" />
                        ) : (
                          <AcademicCapIcon className="h-5 w-5 text-violet-300" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">
                          {item.degree}
                        </h3>
                        <p className="text-sm font-medium text-slate-300">
                          {item.institution}
                        </p>
                        <p className="text-xs text-slate-400">{item.location}</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1">
                      <span className="font-mono text-xs text-slate-400">
                        {item.period}
                      </span>
                      <span className="inline-flex w-fit rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-xs font-semibold text-cyan-200">
                        {item.score}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.details}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Leadership — Balanced 3x2 Grid */}
      <section
        id="certifications"
        className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8"
      >
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
            Credentials &amp; Impact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Certifications, Training &amp;{" "}
            <span className="gradient-text">Leadership</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.title} delay={idx * 60}>
              <article className="glass-panel flex h-full flex-col rounded-2xl p-5 transition hover:border-violet-500/40 hover:-translate-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
                      TYPE_STYLES[cert.type] ??
                        "border-slate-700 bg-slate-800 text-slate-200"
                    )}
                  >
                    {cert.type}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {cert.date}
                  </span>
                </div>

                <div className="mt-3 flex items-start gap-2.5">
                  <CheckBadgeIcon className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold leading-snug text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
