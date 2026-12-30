"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

import { PROFILE, SOCIAL_LINKS, STATS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialIcon";
import { TiltCard } from "@/components/TiltCard";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = PROFILE.roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (typed.length < current.length) {
            setTyped(current.slice(0, typed.length + 1));
          } else {
            setDeleting(true);
          }
        } else if (typed.length > 0) {
          setTyped(current.slice(0, typed.length - 1));
        } else {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
        }
      },
      !deleting && typed.length === current.length ? 1600 : deleting ? 32 : 58
    );

    return () => clearTimeout(timeout);
  }, [typed, deleting, roleIndex]);

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl overflow-x-clip px-5 pb-16 pt-28 sm:px-6 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column — Text & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PROFILE.availability}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{" "}
              <span className="gradient-text animate-shimmer block sm:inline">
                {PROFILE.name}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-4 flex min-h-[2.25rem] items-center justify-center lg:justify-start font-mono text-base sm:text-lg lg:text-xl text-cyan-300">
              <span className="text-slate-400 mr-2">&gt;</span>
              <span>{typed}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-5 w-[2px] bg-cyan-300 animate-blink"
              />
            </div>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300 lg:mx-0">
              {PROFILE.bio}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-4 flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm text-slate-400">
              <MapPinIcon className="h-4 w-4 text-violet-400 shrink-0" />
              <span>{PROFILE.location}</span>
            </div>
          </Reveal>

          {/* Action buttons */}
          <Reveal delay={280}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 hover:-translate-y-0.5"
              >
                View Projects
                <ArrowRightIcon className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Awneesh_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/75 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-400/70 hover:bg-slate-800/90 hover:-translate-y-0.5"
              >
                <ArrowDownTrayIcon className="h-4 w-4 text-violet-300" />
                Download CV
              </a>
            </div>
          </Reveal>

          {/* Social Pills */}
          <Reveal delay={320}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === "email" ? undefined : "_blank"}
                  rel={social.id === "email" ? undefined : "noopener noreferrer"}
                  aria-label={`${social.label}: ${social.handle}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-500/50 hover:text-white"
                >
                  <SocialIcon id={social.id} className="h-3.5 w-3.5 text-violet-300" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right column — 3D Tilt Avatar Card */}
        <div className="lg:col-span-5 flex justify-center">
          <Reveal delay={180} className="relative w-full max-w-[340px] sm:max-w-[370px]">
            {/* Outer ambient glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-violet-600/25 via-transparent to-cyan-500/25 blur-2xl"
            />

            <TiltCard
              maxTilt={8}
              className="glass-panel rounded-[2rem] p-5 shadow-2xl shadow-black/50"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-full border-2 border-violet-400/50 shadow-xl shadow-violet-950/60 bg-slate-950">
                <Image
                  src={PROFILE.avatar}
                  alt="Awneesh Mishra portrait"
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, 370px"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Galgotias College · CSE
                  </p>
                  <p className="font-mono text-xs text-slate-400">
                    B.Tech &apos;24–&apos;28 · CGPA 8.35
                  </p>
                </div>
                <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-200 whitespace-nowrap">
                  AI &amp; SWE
                </span>
              </div>
            </TiltCard>

            {/* Subtle floating badges (hidden on very small screens to prevent clutter) */}
            <div className="hidden sm:flex absolute -left-6 top-10 items-center gap-2 rounded-xl border border-violet-500/30 bg-[#0d1222]/95 px-3 py-2 shadow-xl shadow-black/40 backdrop-blur-md animate-float">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              <span className="font-mono text-xs font-semibold text-slate-100">
                500+ LeetCode
              </span>
            </div>

            <div className="hidden sm:flex absolute -right-5 bottom-24 items-center gap-2 rounded-xl border border-cyan-500/30 bg-[#0d1222]/95 px-3 py-2 shadow-xl shadow-black/40 backdrop-blur-md animate-float-delayed">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-xs font-semibold text-slate-100">
                MERN · Java · AI/ML
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stats Strip */}
      <Reveal delay={240}>
        <div className="mt-14 lg:mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-2xl p-4 sm:p-5 text-center transition hover:border-violet-500/40"
            >
              <p className="font-mono text-2xl sm:text-3xl font-bold gradient-text">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-white">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs text-slate-400">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
