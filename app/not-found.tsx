import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="cyber-grid-bg flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="max-w-md rounded-3xl border border-electric/40 bg-white/[0.03] p-8 backdrop-blur-xl">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/40 bg-cyan/10 text-cyan">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs tracking-[0.3em] text-cyan">ERROR 404</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-white">Page Not Found</h1>
        <p className="mt-3 text-sm text-softgrey">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric to-neon px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}

