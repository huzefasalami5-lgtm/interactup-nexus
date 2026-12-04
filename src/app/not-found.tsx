import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-nexus-grid flex min-h-screen items-center justify-center bg-[#FAF9F5] px-4 pt-20 text-slate-950 dark:bg-[#060913] dark:text-white">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl dark:border-white/15 dark:bg-[#0B1222]">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono-code text-xs font-semibold uppercase tracking-wider text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-300">
          404 · Route Not Found
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
          This Track Isn&apos;t on the Map
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Head back to the InteractUp Nexus Earth Globe or explore our University Immersion,
          Mind Nutrients, Summits, and Spotlight Arena.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#FAF9F5] px-5 py-3 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <Compass className="h-4 w-4 text-amber-500" />
            Explore Programs
          </Link>
        </div>
      </div>
    </div>
  );
}
