/**
 * HowBookingWorks.jsx
 * -------------------
 * 4-step editorial workflow section explaining the StudioSpace booking flow:
 * 1. Discover Spaces -> 2. Select Shoot Hours -> 3. Book Instantly -> 4. Create & Produce
 */

"use client";

import {
  CalendarClock,
  CheckCircle2,
  Clapperboard,
  Compass,
} from "lucide-react";
import { motion } from "motion/react";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discover Spaces",
    description:
      "Filter curated studios by natural daylight, cyclorama dimensions, acoustic isolation, and neighborhood.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Select Shoot Hours",
    description:
      "Choose exact hourly blocks or full-day lockouts with transparent equipment add-ons and crew capacity.",
    icon: CalendarClock,
  },
  {
    step: "03",
    title: "Book Instantly",
    description:
      "Lock in your dates with verified host confirmation, instant calendar holds, and clear cancellation terms.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Create & Produce",
    description:
      "Arrive to a prep-ready set with load-in instructions, Wi-Fi, and dedicated support so your team can roll.",
    icon: Clapperboard,
  },
];

export function HowBookingWorks() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-12 max-w-2xl space-y-2">
        <p className="text-xs font-semibold tracking-[0.18em] text-amber-600 uppercase dark:text-amber-400">
          Seamless Production Workflow
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          How Booking Works
        </h2>
        <p className="text-sm text-muted-foreground sm:text-base">
          From location scouting to wrap time, every step is designed for fast,
          predictable production scheduling.
        </p>
      </div>

      {/* 4-Step Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {WORKFLOW_STEPS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: index * 0.08,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative flex flex-col justify-between rounded-2xl border border-border/70 bg-card p-6 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-muted text-foreground">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-400">
                    STEP {item.step}
                  </span>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
