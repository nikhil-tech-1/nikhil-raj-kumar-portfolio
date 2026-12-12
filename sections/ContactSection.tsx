"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Github, Instagram, Linkedin, Mail, Send } from "lucide-react";
import { portfolioConfig } from "@/lib/config";
import { fadeUpVariant, staggerContainer } from "@/animations/variants";
import { MagneticButton } from "@/components/MagneticButton";

export function ContactSection() {
  const { social, contact } = portfolioConfig;

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "success" | "info" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam honeypot check
    if (form.honeypot) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setStatus({ type: "error", text: "Please fill in all fields before sending." });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    // Real Formspree backend submission if configured
    if (contact.formspreeEndpoint) {
      setStatus({ type: "submitting", text: "Sending your message..." });
      try {
        const res = await fetch(contact.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (res.ok) {
          setStatus({
            type: "success",
            text: "Message sent successfully! Thank you for reaching out.",
          });
          setForm({ name: "", email: "", subject: "", message: "", honeypot: "" });
          return;
        }
        throw new Error("Submission failed");
      } catch {
        setStatus({
          type: "error",
          text: "Could not submit via the configured endpoint. Please verify your Formspree ID.",
        });
        return;
      }
    }

    // Mailto fallback if owner email is configured
    if (social.email) {
      const mailtoUrl = `mailto:${encodeURIComponent(social.email)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      window.location.href = mailtoUrl;
      setStatus({
        type: "info",
        text: "Opening your email client to send this message directly.",
      });
      return;
    }

    // Honest status when neither Formspree nor email is configured yet
    setStatus({
      type: "info",
      text: "Form validated! Connect your email or Formspree endpoint in lib/config.ts to enable live message delivery.",
    });
  };

  const socialCards = [
    {
      label: "GitHub",
      value: social.githubUsername ? `@${social.githubUsername}` : "Configure in lib/config.ts",
      href: social.githubUrl,
      icon: <Github className="h-5 w-5 text-cyan" />,
    },
    {
      label: "LinkedIn",
      value: social.linkedinUrl ? "Connect on LinkedIn" : "Add LinkedIn URL in lib/config.ts",
      href: social.linkedinUrl,
      icon: <Linkedin className="h-5 w-5 text-electric" />,
    },
    {
      label: "Instagram",
      value: social.instagramUrl ? "Follow on Instagram" : "Add Instagram URL in lib/config.ts",
      href: social.instagramUrl,
      icon: <Instagram className="h-5 w-5 text-neon" />,
    },
    {
      label: "Email",
      value: social.email || "Add Email in lib/config.ts",
      href: social.email ? `mailto:${social.email}` : "",
      icon: <Mail className="h-5 w-5 text-cyan" />,
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          {/* Left Info */}
          <motion.div variants={fadeUpVariant} className="lg:col-span-5">
            <span className="font-mono text-xs tracking-[0.3em] text-cyan">CONTACT</span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              HAVE AN IDEA? <br />
              <span className="bg-gradient-to-r from-electric via-neon to-cyan bg-clip-text text-transparent">
                LET&apos;S BUILD SOMETHING AMAZING.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-softgrey sm:text-base">
              Open to collaborating on web applications, cloud computing projects, and creative
              software ideas. Reach out via the form or connect through the social channels below.
            </p>

            <div className="mt-8 space-y-3">
              {socialCards.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label === "Email" ? undefined : "_blank"}
                    rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                    data-interactive="true"
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl transition hover:border-cyan/50 hover:bg-white/[0.06]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-obsidian">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-softgrey">{item.label}</p>
                      <p className="font-medium text-white">{item.value}</p>
                    </div>
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-obsidian opacity-70">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-softgrey">{item.label}</p>
                      <p className="font-mono text-xs text-softgrey">{item.value}</p>
                    </div>
                  </div>
                )
              )}
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div variants={fadeUpVariant} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl sm:p-8"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm((f) => ({ ...f, honeypot: e.target.value }))}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-softgrey">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-softgrey/50 outline-none transition focus:border-cyan"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-softgrey">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-softgrey/50 outline-none transition focus:border-cyan"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-softgrey">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project idea, collaboration, or inquiry"
                  className="w-full rounded-xl border border-white/10 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-softgrey/50 outline-none transition focus:border-cyan"
                />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-softgrey">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about what you would like to build..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-softgrey/50 outline-none transition focus:border-cyan"
                />
              </div>

              {status.type !== "idle" && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs ${
                    status.type === "error"
                      ? "border-red-500/40 bg-red-500/10 text-red-300"
                      : status.type === "success"
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                        : "border-cyan/40 bg-cyan/10 text-cyan"
                  }`}
                >
                  {status.type === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="mt-6">
                <MagneticButton
                  type="submit"
                  disabled={status.type === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric via-neon to-cyan px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(88,101,255,0.35)] transition hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status.type === "submitting" ? "Sending..." : "Send Message"}
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

