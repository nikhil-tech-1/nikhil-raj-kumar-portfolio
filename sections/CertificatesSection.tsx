"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { portfolioConfig } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";
import { TiltCard } from "@/components/TiltCard";

export function CertificatesSection() {
  const { certificates } = portfolioConfig;

  return (
    <section id="certificates" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div variants={fadeUpVariant} className="mb-12 text-center">
            <span className="font-mono text-xs tracking-[0.3em] text-cyan">CREDENTIALS</span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Verified{" "}
              <span className="bg-gradient-to-r from-electric to-cyan bg-clip-text text-transparent">
                Certificates
              </span>
            </h2>
          </motion.div>

          {certificates.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {certificates.map((cert) => (
                <motion.div key={cert.id} variants={fadeUpVariant}>
                  <TiltCard className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl">
                    <div className="relative aspect-[16/10] w-full border-b border-white/10 bg-obsidian">
                      <Image src={cert.image} alt={cert.title} fill className="object-cover" />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <span className="font-mono text-xs text-cyan">{cert.organization}</span>
                        <h3 className="mt-1 font-display text-lg font-bold text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-xs text-softgrey">Completed: {cert.date}</p>
                      </div>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-cyan hover:underline"
                        >
                          View Certificate <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              variants={fadeUpVariant}
              className="mx-auto max-w-3xl rounded-3xl border border-dashed border-electric/40 bg-white/[0.02] p-8 text-center backdrop-blur-xl sm:p-10"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/30 bg-cyan/10 text-cyan">
                <Award className="h-7 w-7" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Certificate Gallery Ready
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-sm text-softgrey">
                Only genuine, owner-supplied certificates are displayed here—no placeholder
                credentials are fabricated. Add verified entries in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan">
                  lib/config.ts
                </code>{" "}
                under <code className="font-mono text-xs text-white">certificates</code> to showcase
                course images, issuing organizations, and verification links.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-softgrey">
                <ShieldCheck className="h-4 w-4 text-cyan" />
                Zero Fake Credentials Policy Active
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

