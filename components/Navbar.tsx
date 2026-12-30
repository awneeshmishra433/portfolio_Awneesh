"use client";

import { useEffect, useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "@/components/SocialIcon";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("about");

  const headerSocials = SOCIAL_LINKS.filter(
    (s) => s.id === "github" || s.id === "linkedin" || s.id === "leetcode"
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#070913]/85 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/25"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#about"
          className="shrink-0 font-mono text-sm sm:text-base font-semibold tracking-tight text-white hover:text-violet-300 transition-colors"
        >
          <span className="text-violet-400">&lt;</span>
          {PROFILE.brand}
          <span className="text-cyan-400">/&gt;</span>
        </a>

        {/* Desktop & Tablet Navigation */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2 rounded-full border border-slate-800/90 bg-slate-950/60 px-2 py-1 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.replace("#", "");
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-2.5 lg:px-3.5 py-1.5 text-xs lg:text-sm font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-violet-500/20 text-violet-200 shadow-inner shadow-violet-500/20"
                    : "text-slate-300 hover:text-white"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Social Icons */}
        <div className="hidden lg:flex items-center gap-2">
          {headerSocials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${PROFILE.name} on ${social.label}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/70 text-slate-300 transition hover:border-violet-500/60 hover:text-white hover:-translate-y-0.5"
            >
              <SocialIcon id={social.id} className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 hover:border-violet-500/60 hover:text-white transition"
        >
          {menuOpen ? (
            <XMarkIcon className="h-5 w-5" />
          ) : (
            <Bars3Icon className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#070913]/95 backdrop-blur-xl px-5 pb-6 pt-3 shadow-2xl">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-violet-500/15 text-violet-200 border border-violet-500/30"
                      : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-slate-800/80 pt-4">
            {headerSocials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${PROFILE.name} on ${social.label}`}
                className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 hover:border-violet-500/50"
              >
                <SocialIcon id={social.id} className="h-4 w-4" />
                <span>{social.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
