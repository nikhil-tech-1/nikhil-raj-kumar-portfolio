"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Cpu, GraduationCap, MapPin, User } from "lucide-react";
import { portfolioConfig } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";
import { TiltCard } from "@/components/TiltCard";

export function AboutSection() {
  const { personal, education } = portfolioConfig;

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeUpVariant} className="mb-12">
            <span className="font-mono text-xs tracking-[0.3em] text-cyan">ABOUT ME</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              WHO AM{" "}
              <span className="bg-gradient-to-r from-electric to-cyan bg-clip-text text-transparent">
                I?
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Configurable Profile Visual Card */}
            <motion.div variants={fadeUpVariant} className="lg:col-span-4">
              <TiltCard className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
                <div className="relative mx-auto flex aspect-square max-w-[260px] items-center justify-center overflow-hidden rounded-2xl border border-electric/30 bg-gradient-to-br from-[#0F1326] via-[#13102A] to-[#081523]">
                  {personal.profileImage ? (
                    <Image
                      src={personal.profileImage}
                      alt={personal.fullName}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-3 p-6 text-center">
                      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan/40 bg-electric/15 shadow-[0_0_30px_rgba(88,101,255,0.3)]">
                        <User className="h-10 w-10 text-cyan" />
                      </div>
                      <p className="font-display text-lg font-bold tracking-wider text-white">
                        {personal.fullName}
                      </p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] text-softgrey">
                        Configurable Profile Image
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-softgrey">
                      <MapPin className="h-4 w-4 text-cyan" /> Location
                    </span>
                    <span className="font-medium text-white">{personal.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-softgrey">
                      <GraduationCap className="h-4 w-4 text-neon" /> Degree
                    </span>
                    <span className="font-medium text-white">B.Tech CSE ({education.semester})</span>
                  </div>
                </div>
              </TiltCard>
            </motion.div>

            {/* Introduction & Interests */}
            <motion.div variants={fadeUpVariant} className="flex flex-col justify-between gap-6 lg:col-span-8">
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8">
                <div className="space-y-4 text-base leading-relaxed text-softgrey sm:text-lg">
                  <p>
                    I&apos;m <strong className="text-white">Nikhil Raj Kumar</strong>, a Computer
                    Science Engineering student passionate about software development, modern web
                    technologies, cloud computing and creative digital experiences.
                  </p>
                  <p>
                    I enjoy learning new technologies, developing practical projects and
                    transforming ideas into useful digital solutions.
                  </p>
                  <p>
                    My goal is to become a skilled software developer and create meaningful
                    technology products.
                  </p>
                </div>

                {/* Technology Interests */}
                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan">
                    <Compass className="h-4 w-4" />
                    Technology Interests
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {personal.interests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full border border-electric/30 bg-electric/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:border-cyan/60 hover:bg-cyan/10"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Animated Info Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-electric/40">
                  <Cpu className="mb-2 h-5 w-5 text-electric" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Engineering Mindset
                  </h3>
                  <p className="mt-1 text-xs text-softgrey">
                    Structured problem solving with C, Java, Data Structures &amp; Algorithms.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-neon/40">
                  <Compass className="mb-2 h-5 w-5 text-neon" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Creative Technology
                  </h3>
                  <p className="mt-1 text-xs text-softgrey">
                    Combining UI/UX design, motion, and responsive web development.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-cyan/40">
                  <GraduationCap className="mb-2 h-5 w-5 text-cyan" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Cloud Exploration
                  </h3>
                  <p className="mt-1 text-xs text-softgrey">
                    Learning GCP Compute Engine, Storage, BigQuery, Functions &amp; Firestore.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

