"use client";

import { useState, type FormEvent } from "react";
import {
  CheckIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
  MapPinIcon,
  PaperAirplaneIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";

import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialIcon";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [sentNote, setSentNote] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Hi Awneesh,\n\n${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNote(true);
    setTimeout(() => setSentNote(false), 4000);
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-6 lg:px-8"
    >
      <Reveal className="text-center">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
          Let&apos;s Build Together
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Get In <span className="gradient-text">Touch</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-400">
          Actively looking for Full-Stack / SDE and AI/ML internship opportunities. Feel free to reach out!
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct contact cards */}
        <Reveal className="min-w-0 lg:col-span-5">
          <div className="glass-panel flex h-full w-full min-w-0 flex-col justify-between gap-6 rounded-2xl p-5 sm:p-7">
            <div className="space-y-4 min-w-0">
              <h3 className="text-lg font-bold text-white">Direct Contact</h3>

              <div className="flex w-full min-w-0 items-center justify-between gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <div className="flex flex-1 min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                    <EnvelopeIcon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-mono uppercase text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-xs sm:text-sm font-medium text-white hover:text-violet-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:border-cyan-400 hover:text-white"
                >
                  {copied ? (
                    <CheckIcon className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <ClipboardDocumentIcon className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="text-sm font-medium text-white hover:text-cyan-300"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
                  <MapPinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-5">
              <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SOCIAL_LINKS.filter((s) => s.id !== "email").map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-400 hover:text-white"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4 text-violet-300" />
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Contact Form */}
        <Reveal delay={100} className="min-w-0 lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="glass-panel w-full min-w-0 rounded-2xl p-5 sm:p-7 space-y-4"
          >
            <h3 className="text-lg font-bold text-white">Send a Message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="SDE / Full-Stack Internship Opportunity"
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi Awneesh, I'd love to chat about..."
                className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 hover:-translate-y-0.5"
              >
                <PaperAirplaneIcon className="h-4 w-4" />
                Open Email Draft
              </button>

              {sentNote && (
                <span className="text-xs text-emerald-300">
                  Opening your email client with a pre-filled draft!
                </span>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
