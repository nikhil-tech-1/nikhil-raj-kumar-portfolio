# Nikhil Raj Kumar — Creative Developer Portfolio

A futuristic, responsive 3D developer portfolio built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Three.js**, **Framer Motion**, **GSAP**, and **Lucide Icons**.

## Features

- **Interactive 3D Hero Visual**: Custom Three.js WebGL sphere, rotating neon rings, orbiting geometric nodes, particle field, and mouse parallax (with `prefers-reduced-motion` support and WebGL fallback).
- **Custom Cursor & Magnetic Interactions**: Desktop cursor glow, magnetic buttons, and 3D perspective tilt cards.
- **Honest Portfolio Data**: Editable configuration in `lib/config.ts` so missing links, profile image, resume PDF, or certificates can be added cleanly without fabricated placeholders.
- **Live GitHub Integration**: Fetches public profile and repositories directly from GitHub API (`nikhil-tech-1`).
- **Accessible & Responsive**: Mobile-first layout, custom 404 page, SEO metadata, and Open Graph support.

## Project Structure

```text
app/            Next.js App Router pages, layout, global CSS, and 404 page
components/     Reusable UI, 3D canvas, cursor, tilt cards, magnetic buttons
sections/       Modular portfolio sections (Hero, About, Skills, Projects, etc.)
animations/     Shared Framer Motion variants
hooks/          Custom React hooks (mouse position, reduced motion)
lib/            Central editable configuration & GitHub API fetcher
public/images/  SVG project artwork assets
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure personal links (optional)**
   Edit `lib/config.ts` to add your contact email, Formspree endpoint, LinkedIn/Instagram URLs, resume PDF path, profile photo, project URLs, or verified certificates.

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   npm start
   ```

