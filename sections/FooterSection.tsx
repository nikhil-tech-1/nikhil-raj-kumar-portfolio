"use client";

import { ArrowUp, Github, Instagram, Linkedin, Mail } from "lucide-react";
import { portfolioConfig } from "@/lib/config";

export function FooterSection() {
  const { social } = portfolioConfig;

  return (
    <footer className="border-t border-white/10 bg-[#05060A] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold text-white">
            Designed &amp; Developed by {portfolioConfig.personal.fullName}
          </p>
          <p className="mt-1 text-xs italic text-softgrey">
            &ldquo;Turning ideas into digital experiences.&rdquo;
          </p>
        </div>

        <div className="flex items-center gap-3">
          {social.githubUrl && (
            <a
              href={social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-interactive="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-softgrey transition hover:border-cyan/50 hover:text-cyan"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {social.linkedinUrl && (
            <a
              href={social.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              data-interactive="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-softgrey transition hover:border-electric/50 hover:text-electric"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {social.instagramUrl && (
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              data-interactive="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-softgrey transition hover:border-neon/50 hover:text-neon"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}
          {social.email && (
            <a
              href={`mailto:${social.email}`}
              aria-label="Email"
              data-interactive="true"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-softgrey transition hover:border-cyan/50 hover:text-cyan"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-interactive="true"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-electric/40 bg-electric/10 px-3.5 py-2 text-xs font-semibold text-cyan transition hover:bg-electric/20"
          >
            Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

