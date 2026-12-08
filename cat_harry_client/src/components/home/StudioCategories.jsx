/**
 * StudioCategories.jsx
 * --------------------
 * Interactive "Browse by Studio Categories" section.
 *
 * Clicking any category card navigates to `/studios?category=<slug>` so the
 * studios directory can pre-select that category filter immediately.
 */

"use client";

import {
  ArrowUpRight,
  Camera,
  Clapperboard,
  Mic,
  Music,
  Palette,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

const STUDIO_CATEGORIES = [
  {
    name: "Photo Studios",
    slug: "photo-studios",
    description: "Daylight lofts, editorial sets & strobe-ready rooms.",
    count: "140+ spaces",
    icon: Camera,
  },
  {
    name: "Sound Stages",
    slug: "sound-stages",
    description: "Pre-lit cycloramas & drive-in production bays.",
    count: "65+ spaces",
    icon: Clapperboard,
  },
  {
    name: "Podcast Rooms",
    slug: "podcast-rooms",
    description: "Broadcast mics, multi-cam rigs & acoustic treatment.",
    count: "90+ spaces",
    icon: Mic,
  },
  {
    name: "Music Suites",
    slug: "music-suites",
    description: "Isolation booths, analog consoles & live rooms.",
    count: "50+ spaces",
    icon: Music,
  },
  {
    name: "Art Workshops",
    slug: "art-workshops",
    description: "Expansive industrial floors for sculpture & mixed media.",
    count: "45+ spaces",
    icon: Palette,
  },
];

export function StudioCategories() {
  return (
    <section className="border-y border-border/60 bg-muted/25 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-600 uppercase dark:text-amber-400">
            Browse by Discipline
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Browse by Studio Categories
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Jump straight into spaces tailored to your production discipline and
            technical requirements.
          </p>
        </div>

        {/* 5 Interactive Category Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STUDIO_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  delay: index * 0.06,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
              >
                <Link
                  href={`/studios?category=${category.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-xs transition-colors duration-300 hover:border-amber-500/50 hover:bg-card/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-xl border border-border/60 bg-muted/60 text-foreground transition-colors group-hover:border-amber-500/40 group-hover:bg-amber-500/10 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                        <Icon className="size-5" />
                      </div>
                      <ArrowUpRight className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-600 dark:group-hover:text-amber-400" />
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold tracking-tight text-foreground">
                        {category.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 border-t border-border/50 pt-3 text-xs font-medium text-amber-600 dark:text-amber-400">
                    {category.count}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
