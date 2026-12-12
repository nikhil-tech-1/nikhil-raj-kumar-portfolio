"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, ExternalLink, GitFork, Github, Star } from "lucide-react";
import type { GitHubRepo, GitHubUser } from "@/lib/github";
import { portfolioConfig } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";
import { MagneticButton } from "@/components/MagneticButton";

interface GitHubSectionProps {
  user: GitHubUser | null;
  repos: GitHubRepo[];
}

export function GitHubSection({ user, repos }: GitHubSectionProps) {
  const { social } = portfolioConfig;

  return (
    <section id="github" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div
            variants={fadeUpVariant}
            className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div>
              <span className="font-mono text-xs tracking-[0.3em] text-cyan">OPEN SOURCE</span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                CODE. CREATE.{" "}
                <span className="bg-gradient-to-r from-electric via-neon to-cyan bg-clip-text text-transparent">
                  CONTRIBUTE.
                </span>
              </h2>
            </div>

            {social.githubUrl && (
              <MagneticButton
                href={social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full border border-electric/50 bg-electric/15 px-5 py-3 text-xs font-semibold text-white transition hover:bg-electric/25"
              >
                <Github className="h-4 w-4 text-cyan" />
                Visit GitHub Profile (@{social.githubUsername})
                <ExternalLink className="h-3.5 w-3.5 text-cyan" />
              </MagneticButton>
            )}
          </motion.div>

          {/* Real GitHub Profile Card */}
          <motion.div
            variants={fadeUpVariant}
            className="mb-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:flex-row sm:items-center sm:p-8"
          >
            <div className="flex items-center gap-4">
              {user?.avatar_url ? (
                <Image
                  src={user.avatar_url}
                  alt={user.login}
                  width={64}
                  height={64}
                  className="rounded-2xl border border-electric/40"
                />
              ) : (
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-electric/40 bg-electric/15 text-cyan">
                  <Github className="h-8 w-8" />
                </div>
              )}
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {user?.name || portfolioConfig.personal.fullName}
                </h3>
                <p className="font-mono text-xs text-cyan">@{user?.login || social.githubUsername}</p>
                {user?.bio && <p className="mt-1 text-xs text-softgrey">{user.bio}</p>}
              </div>
            </div>

            {user ? (
              <div className="flex flex-wrap gap-4 text-center">
                <div className="rounded-2xl border border-white/10 bg-obsidian/60 px-5 py-3">
                  <p className="font-display text-xl font-bold text-white">{user.public_repos}</p>
                  <p className="font-mono text-[10px] uppercase text-softgrey">Public Repos</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-obsidian/60 px-5 py-3">
                  <p className="font-display text-xl font-bold text-white">{user.followers}</p>
                  <p className="font-mono text-[10px] uppercase text-softgrey">Followers</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-obsidian/60 px-5 py-3">
                  <p className="font-display text-xl font-bold text-white">{user.following}</p>
                  <p className="font-mono text-[10px] uppercase text-softgrey">Following</p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-softgrey">
                Live GitHub API metrics load automatically from{" "}
                <code className="font-mono text-cyan">github.com/{social.githubUsername}</code>.
              </p>
            )}
          </motion.div>

          {/* Real Repository Cards */}
          {repos.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <motion.a
                  key={repo.id}
                  variants={fadeUpVariant}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-interactive="true"
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan/50 hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-display text-base font-semibold text-white group-hover:text-cyan">
                        <Code2 className="h-4 w-4 text-electric" />
                        {repo.name}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-softgrey group-hover:text-cyan" />
                    </div>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-softgrey">
                      {repo.description || "Public repository hosted on GitHub."}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-softgrey">
                    <span className="font-mono text-cyan">{repo.language || "Code"}</span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-neon" /> {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5 text-electric" /> {repo.forks_count}
                      </span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          ) : (
            <motion.div
              variants={fadeUpVariant}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center text-sm text-softgrey"
            >
              Repositories from{" "}
              <a
                href={social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan underline"
              >
                github.com/{social.githubUsername}
              </a>{" "}
              will appear here as public repositories are synced.
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

