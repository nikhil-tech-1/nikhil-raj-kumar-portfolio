"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Code2, Cpu, Globe, Wrench } from "lucide-react";
import { portfolioConfig, type SkillStatus } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";

const categoryIcons: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-5 w-5" />,
  web: <Globe className="h-5 w-5" />,
  cs: <Cpu className="h-5 w-5" />,
  cloud: <Cloud className="h-5 w-5" />,
  tools: <Wrench className="h-5 w-5" />,
};

const statusBadgeStyles: Record<SkillStatus, string> = {
  Familiar: "border-cyan/40 bg-cyan/10 text-cyan",
  Practicing: "border-electric/40 bg-electric/15 text-[#9EA7FF]",
  Learning: "border-neon/40 bg-neon/15 text-[#D8B4FE]",
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? portfolioConfig.skillCategories
      : portfolioConfig.skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          <motion.div variants={fadeUpVariant} className="mb-10 text-center">
            <span className="font-mono text-xs tracking-[0.3em] text-cyan">
              TECHNICAL CAPABILITIES
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Skills &amp;{" "}
              <span className="bg-gradient-to-r from-electric via-neon to-cyan bg-clip-text text-transparent">
                Technologies
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-softgrey sm:text-base">
              Honest representation of technologies I am familiar with, actively practicing, and
              currently learning across software engineering and Google Cloud.
            </p>
          </motion.div>

          {/* Category Filter Tabs */}
          <motion.div
            variants={fadeUpVariant}
            className="mb-10 flex flex-wrap justify-center gap-2.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              data-interactive="true"
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedCategory === "all"
                  ? "border-cyan bg-gradient-to-r from-electric to-neon text-white shadow-[0_0_20px_rgba(88,101,255,0.4)]"
                  : "border-white/10 bg-white/[0.03] text-softgrey hover:border-white/25 hover:text-white"
              }`}
            >
              All Categories
            </button>
            {portfolioConfig.skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                data-interactive="true"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === cat.id
                    ? "border-cyan bg-gradient-to-r from-electric to-neon text-white shadow-[0_0_20px_rgba(88,101,255,0.4)]"
                    : "border-white/10 bg-white/[0.03] text-softgrey hover:border-white/25 hover:text-white"
                }`}
              >
                {categoryIcons[cat.id]}
                {cat.title}
              </button>
            ))}
          </motion.div>

          {/* Skill Category Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:border-electric/50 hover:bg-white/[0.05] hover:shadow-[0_0_35px_rgba(88,101,255,0.15)]"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric/30 bg-electric/15 text-cyan">
                    {categoryIcons[category.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
                    <p className="text-xs text-softgrey">{category.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-white/[0.06] bg-obsidian/60 p-3.5 transition hover:border-cyan/35"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-white">{skill.name}</span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${statusBadgeStyles[skill.status]}`}
                        >
                          {skill.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-softgrey">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

