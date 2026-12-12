"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, Layers, X } from "lucide-react";
import { portfolioConfig, type ProjectItem } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";
import { TiltCard } from "@/components/TiltCard";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          <motion.div variants={fadeUpVariant} className="mb-14">
            <span className="font-mono text-xs tracking-[0.3em] text-cyan">FEATURED WORK</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Selected{" "}
              <span className="bg-gradient-to-r from-electric via-neon to-cyan bg-clip-text text-transparent">
                Projects
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-softgrey sm:text-base">
              Practical concepts and software builds across campus utility platforms, sustainable
              smart farming, Google Cloud infrastructure, and visual storytelling.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {portfolioConfig.projects.map((project) => (
              <motion.div key={project.id} variants={fadeUpVariant}>
                <TiltCard
                  maxTilt={5}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-colors hover:border-electric/50"
                >
                  {/* Project Cover Image */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#0A0C16]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full border border-cyan/40 bg-obsidian/80 px-3 py-1 font-mono text-xs font-semibold text-cyan backdrop-blur-md">
                        PROJECT {project.number}
                      </span>
                      <span className="rounded-full border border-white/15 bg-obsidian/80 px-3 py-1 text-xs text-softgrey backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-softgrey">
                        {project.description}
                      </p>

                      <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                        {project.highlights.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-white/85">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-electric/25 bg-electric/10 px-2.5 py-1 font-mono text-[11px] text-[#B8C0FF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-interactive="true"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-neon px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                        >
                          View Project <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          data-interactive="true"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-neon px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                        >
                          View Project <Layers className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-interactive="true"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan/60 hover:text-cyan"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub Repository
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          data-interactive="true"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-softgrey transition hover:border-cyan/50 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub Repository
                        </button>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Honest Project Details Modal (when external live/repo URLs are not yet linked) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="w-full max-w-xl rounded-3xl border border-electric/40 bg-[#0D101B] p-6 shadow-[0_0_50px_rgba(88,101,255,0.3)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-cyan">
                    PROJECT {selectedProject.number} &bull; {selectedProject.category}
                  </span>
                  <h3 id="modal-project-title" className="mt-1 font-display text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project modal"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-softgrey hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-softgrey">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
                  Key Features &amp; Scope
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs text-white/90">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-cyan/25 bg-cyan/5 p-4 text-xs text-softgrey">
                <strong className="text-cyan">Repository / Live URL Notice:</strong> External URLs
                are not linked yet so no placeholder links are fabricated. Add{" "}
                <code className="font-mono text-white">liveUrl</code> or{" "}
                <code className="font-mono text-white">repoUrl</code> in{" "}
                <code className="font-mono text-white">lib/config.ts</code> to enable direct
                navigation.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

