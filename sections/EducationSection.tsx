"use client";

import { motion } from "framer-motion";
import { BookOpen, Building2, Calendar, CheckCircle2, GraduationCap } from "lucide-react";
import { portfolioConfig } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";
import { TiltCard } from "@/components/TiltCard";

export function EducationSection() {
  const { education } = portfolioConfig;

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeUpVariant} className="mb-12 text-center">
            <span className="font-mono text-xs tracking-[0.3em] text-neon">ACADEMICS</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Education{" "}
              <span className="bg-gradient-to-r from-neon to-cyan bg-clip-text text-transparent">
                Timeline
              </span>
            </h2>
          </motion.div>

          <motion.div variants={fadeUpVariant} className="mx-auto max-w-4xl">
            <TiltCard
              maxTilt={6}
              className="rounded-3xl border border-electric/30 bg-gradient-to-br from-[#0E1222]/90 via-[#121024]/90 to-[#0B1320]/90 p-7 shadow-[0_0_50px_rgba(88,101,255,0.12)] backdrop-blur-xl sm:p-10"
            >
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-electric/40 bg-electric/15 text-cyan shadow-[0_0_24px_rgba(88,101,255,0.3)]">
                    <GraduationCap className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-cyan">
                      <Calendar className="h-3 w-3" /> {education.semester} &bull; Ongoing
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                      {education.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-electric">{education.branch}</p>
                    <p className="mt-2 flex items-center gap-2 text-sm text-softgrey">
                      <Building2 className="h-4 w-4 text-neon" />
                      {education.college}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left md:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-softgrey">
                    Academic Status
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    Pursuing CSE
                  </p>
                  <p className="text-xs text-cyan">{education.location}</p>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-softgrey">
                  <BookOpen className="h-4 w-4 text-electric" /> Core Academic Focus
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {education.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-2.5 text-sm text-white/90"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

