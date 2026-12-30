import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { SocialIcon } from "@/components/SocialIcon";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#05070f]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 sm:px-6 lg:px-8">
        <a
          href="#about"
          className="font-mono text-base font-semibold tracking-tight text-white"
        >
          <span className="text-violet-400">&lt;</span>
          {PROFILE.name}
          <span className="text-cyan-400">/&gt;</span>
        </a>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-violet-300 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target={social.id === "email" ? undefined : "_blank"}
              rel={social.id === "email" ? undefined : "noopener noreferrer"}
              aria-label={`Contact ${PROFILE.name} via ${social.label}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-violet-500/60 hover:text-white hover:-translate-y-0.5"
            >
              <SocialIcon id={social.id} className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-500 text-center">
          &copy; {new Date().getFullYear()} {PROFILE.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
