"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, Download, ExternalLink, MessageSquare, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/lib/config";
import { HeroCanvas3D } from "@/components/HeroCanvas3D";
import { MagneticButton } from "@/components/MagneticButton";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroSection() {
  const reducedMotion = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [resumeNotice, setResumeNotice] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % portfolioConfig.personal.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".gsap-hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleResumeClick = () => {
    if (portfolioConfig.personal.resumeUrl) {
      window.open(portfolioConfig.personal.resumeUrl, "_blank", "noopener,noreferrer");
    } else {
      setResumeNotice(true);
      setTimeout(() => setResumeNotice(false), 4500);
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32"
    >
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-electric/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-[380px] w-[380px] rounded-full bg-neon/15 blur-[130px]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <div className="gsap-hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-full border border-electric/40 bg-electric/10 px-4 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-cyan" />
            <span className="font-mono text-xs font-semibold tracking-[0.25em] text-cyan">
              HELLO, I&apos;M
            </span>
          </div>

          <h1 className="gsap-hero-stagger font-display text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="block">{portfolioConfig.personal.firstName}</span>
            <span className="mt-1 block bg-gradient-to-r from-electric via-neon to-cyan bg-clip-text text-transparent">
              {portfolioConfig.personal.lastName}
            </span>
          </h1>

          {/* Animated Role Switcher */}
          <div className="gsap-hero-stagger mt-5 flex h-9 items-center gap-2.5 overflow-hidden">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_10px_#00E5FF]" />
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIdx}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
                className="font-mono text-sm font-medium text-cyan sm:text-base"
              >
                {portfolioConfig.personal.roles[roleIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="gsap-hero-stagger mt-5 max-w-xl text-base leading-relaxed text-softgrey sm:text-lg">
            {portfolioConfig.personal.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric via-neon to-cyan px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(88,101,255,0.45)] transition hover:brightness-110"
            >
              Explore My Work
              <ExternalLink className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan/60 hover:bg-white/[0.08]"
            >
              Download Resume
              <Download className="h-4 w-4 text-cyan" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-neon/40 bg-neon/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-neon/20"
            >
              Let&apos;s Connect
              <MessageSquare className="h-4 w-4 text-neon" />
            </MagneticButton>
          </div>

          {/* Resume Notice if not yet attached in config */}
          <AnimatePresence>
            {resumeNotice && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                role="status"
                className="mt-4 max-w-lg rounded-xl border border-cyan/30 bg-cyan/10 px-4 py-3 text-xs text-cyan"
              >
                Resume file is configurable: add your PDF to{" "}
                <code className="font-mono text-white">public/resume.pdf</code> and set{" "}
                <code className="font-mono text-white">personal.resumeUrl</code> in{" "}
                <code className="font-mono text-white">lib/config.ts</code>.
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Metadata Strip */}
          <div className="gsap-hero-stagger mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-softgrey">
            <span>
              <strong className="text-white">B.Tech CSE</strong> &bull; 3rd Semester
            </span>
            <span>
              <strong className="text-white">Vivekananda Global University</strong>
            </span>
            <span>
              <strong className="text-cyan">{portfolioConfig.personal.location}</strong>
            </span>
          </div>
        </div>

        {/* Right 3D Visual */}
        <div className="flex justify-center lg:col-span-5">
          <HeroCanvas3D />
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs text-softgrey transition hover:text-cyan sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.3em]">SCROLL</span>
        <motion.span
          animate={reducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-cyan" />
        </motion.span>
      </a>
    </section>
  );
}

