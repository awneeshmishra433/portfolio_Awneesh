"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowTopRightOnSquareIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { SiGithub } from "react-icons/si";

import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setActiveIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (project.images.length > 1) {
        if (e.key === "ArrowRight") {
          setActiveIdx((i) => (i + 1) % project.images.length);
        } else if (e.key === "ArrowLeft") {
          setActiveIdx(
            (i) => (i - 1 + project.images.length) % project.images.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!project || !mounted) return null;

  const hasGallery = project.images.length > 0;
  const activeImg = hasGallery ? project.images[activeIdx] : null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-700/80 bg-[#0b1020] shadow-2xl shadow-black/60 animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-950/90 text-slate-200 shadow-lg transition hover:border-violet-400 hover:text-white"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>

        {/* Media Viewer */}
        <div className="relative w-full overflow-hidden border-b border-slate-800 bg-slate-950">
          {hasGallery && activeImg && (
            <>
              <div className="relative aspect-[16/9] w-full bg-slate-950">
                <Image
                  key={activeImg.src}
                  src={activeImg.src}
                  alt={activeImg.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain bg-slate-950"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-slate-800/80 bg-slate-950/95 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  {project.images.length > 1 && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        aria-label="Previous screenshot"
                        onClick={() =>
                          setActiveIdx(
                            (i) =>
                              (i - 1 + project.images.length) %
                              project.images.length
                          )
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-white transition hover:border-violet-400"
                      >
                        <ChevronLeftIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next screenshot"
                        onClick={() =>
                          setActiveIdx((i) => (i + 1) % project.images.length)
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-white transition hover:border-violet-400"
                      >
                        <ChevronRightIcon className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  <p className="text-xs text-slate-300 truncate">
                    <span className="font-mono text-cyan-300 mr-2">
                      {activeIdx + 1}/{project.images.length}
                    </span>
                    {activeImg.caption}
                  </p>
                </div>

                {project.images.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-0.5 shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {project.images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveIdx(i)}
                        aria-label={`View screenshot ${i + 1}`}
                        className={cn(
                          "relative h-9 w-14 shrink-0 overflow-hidden rounded-md border transition",
                          i === activeIdx
                            ? "border-violet-400 ring-1 ring-violet-400/50"
                            : "border-slate-700 opacity-65 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-violet-500/30 bg-violet-500/15 px-3 py-1 font-mono text-xs text-violet-200">
              {project.category}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {project.period}
            </span>
          </div>

          <h3
            id="modal-project-title"
            className="mt-3 text-2xl sm:text-3xl font-bold text-white"
          >
            {project.title}
          </h3>

          {project.previewNote && (
            <p className="mt-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
              {project.previewNote}
            </p>
          )}

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
            {project.summary}
          </p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Action links */}
          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-violet-400 hover:bg-slate-800"
            >
              <SiGithub className="h-4 w-4" aria-hidden="true" />
              View Code
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:brightness-110"
              >
                Live Demo
                <ArrowTopRightOnSquareIcon className="h-4 w-4" />
              </a>
            )}

            {project.extraLinks?.map((extra) => (
              <a
                key={extra.url}
                href={extra.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-sm font-medium text-cyan-200 transition hover:border-cyan-400 hover:text-white"
              >
                {extra.label}
                <ArrowTopRightOnSquareIcon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
