"use client";

import { motion } from "framer-motion";
import { Briefcase, Cog, Rocket, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";

export function ExperienceSection() {
  const { mechanicalBackground, learningJourney } = portfolioConfig;

  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={fadeUpVariant} className="mb-14 text-center">
            <span className="font-mono text-xs tracking-[0.3em] text-neon">
              EXPERIENCE &amp; GROWTH
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Journey &amp;{" "}
              <span className="bg-gradient-to-r from-electric via-neon to-cyan bg-clip-text text-transparent">
                Background
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Learning Journey Timeline */}
            <motion.div variants={fadeUpVariant} className="lg:col-span-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan/30 bg-cyan/10 text-cyan">
                  <Rocket className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Software &amp; Cloud Learning Journey
                  </h3>
                  <p className="text-xs text-softgrey">
                    Continuous progression in Computer Science &amp; Engineering
                  </p>
                </div>
              </div>

              <div className="relative space-y-5 border-l border-electric/30 pl-6">
                {learningJourney.map((step) => (
                  <div
                    key={step.phase}
                    className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition hover:border-cyan/40"
                  >
                    <span className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-cyan bg-obsidian shadow-[0_0_12px_#00E5FF]" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-electric">
                        STEP {step.phase}
                      </span>
                      <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan">
                        {step.status}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-lg font-semibold text-white">
                      {step.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-softgrey">{step.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Mechanical Diploma Background (Clearly Separated) */}
            <motion.div variants={fadeUpVariant} className="lg:col-span-5">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon/30 bg-neon/10 text-neon">
                  <Cog className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {mechanicalBackground.title}
                  </h3>
                  <p className="text-xs text-softgrey">
                    Prior industrial background (distinct from software employment)
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-neon/30 bg-gradient-to-b from-neon/[0.08] to-white/[0.02] p-6 backdrop-blur-xl">
                <div className="mb-5 flex items-start gap-3 rounded-2xl border border-white/10 bg-obsidian/60 p-4 text-xs text-softgrey">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                  <p>{mechanicalBackground.note}</p>
                </div>

                <div className="space-y-4">
                  {mechanicalBackground.roles.map((role) => (
                    <div
                      key={role.area}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-neon/50"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-display text-base font-bold text-white">{role.area}</h4>
                        <span className="rounded-full border border-neon/40 bg-neon/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#E9D5FF]">
                          {role.duration}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-softgrey">{role.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-softgrey">
                  <Sparkles className="h-4 w-4 text-cyan" />
                  <span>
                    Precision, quality discipline &amp; process thinking carried into software
                    engineering.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

