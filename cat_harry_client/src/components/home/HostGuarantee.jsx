/**
 * HostGuarantee.jsx
 * -----------------
 * Platform trust & assurances section ("Host Guarantee & Creator Support")
 * covering liability protection, verified profiles, equipment safety, and
 * 24/7 host support.
 */

"use client";

import {
  ArrowUpRight,
  Headphones,
  Lock,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ASSURANCES = [
  {
    title: "Liability Protection",
    description:
      "Every confirmed booking includes comprehensive general liability coverage up to $1M for peace of mind on set.",
    icon: ShieldCheck,
  },
  {
    title: "Verified Profiles",
    description:
      "Every studio host and production lead completes identity verification and track-record screening.",
    icon: UserCheck,
  },
  {
    title: "Equipment Safety",
    description:
      "In-house lighting, grip, and audio gear is cataloged pre-shoot and protected against accidental damage.",
    icon: Lock,
  },
  {
    title: "24/7 Host Support",
    description:
      "Real production specialists are on call day and night to help with access, extensions, or last-minute changes.",
    icon: Headphones,
  },
];

export function HostGuarantee() {
  return (
    <section className="border-t border-border/60 bg-muted/20 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Summary */}
          <div className="space-y-5 lg:col-span-5">
            <Badge
              variant="secondary"
              className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-300"
            >
              Built for Commercial Reliability
            </Badge>

            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Host Guarantee &amp; Creator Support
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you are running a 20-person commercial unit or opening
              your private loft to fellow creators, StudioSpace safeguards every
              hour on set.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                nativeButton={false}
                render={<Link href="/studios" />}
                className="rounded-full px-5"
              >
                Explore Protected Studios
                <ArrowUpRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/how-it-works" />}
                className="rounded-full px-5"
              >
                Learn About Coverage
              </Button>
            </div>
          </div>

          {/* Right 2x2 Assurance Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {ASSURANCES.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: index * 0.07,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-border/75 bg-card p-6 shadow-xs"
                >
                  <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
