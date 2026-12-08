/**
 * FeaturedStudios.jsx
 * -------------------
 * Interactive, slideable carousel of 6 featured studio spaces fetched dynamically
 * via `getFeaturedStudios()` (MongoDB `.limit(6)` with dummy fallback).
 *
 * Features:
 * - Swiper.js responsive carousel (`1.15` cards peek on mobile -> `2` on tablet
 *   -> `3` on desktop) with grab-cursor drag, keyboard navigation, autoplay
 *   (pauses on hover), and custom prev/next controls + pagination dots.
 * - Motion `whileInView` reveal and tactile hover lift (`y: -6`).
 * - Generous 24px (`p-6`) internal card padding and clean architectural hierarchy.
 */

"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function FeaturedStudios({ studios = [] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      {/* --- Section Header + Carousel Navigation Controls --- */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
      >
        <div className="space-y-2.5">
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
            Curated Selection
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Featured Studios
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Top-rated daylight lofts, sound stages, and recording rooms vetted
            for reliability and production quality.
          </p>
        </div>

        {/* Right Controls: Prev / Next Slider Buttons + View All */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous featured studio"
              className="featured-swiper-prev flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs transition-colors hover:border-amber-500/50 hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next featured studio"
              className="featured-swiper-next flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs transition-colors hover:border-amber-500/50 hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>

          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/studios" />}
            className="h-10 rounded-full px-5 text-sm font-medium"
          >
            View All
            <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </motion.div>

      {/* --- Slideable Swiper Carousel --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Swiper
          modules={[Autoplay, Navigation, Pagination, Keyboard]}
          grabCursor
          speed={650}
          keyboard={{ enabled: true }}
          autoplay={{
            delay: 4800,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            prevEl: ".featured-swiper-prev",
            nextEl: ".featured-swiper-next",
          }}
          pagination={{
            el: ".featured-swiper-pagination",
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1.12,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 32,
            },
          }}
          className="!overflow-visible sm:!overflow-hidden !py-2"
        >
          {studios.map((studio, index) => {
            const detailHref = `/studios/${studio.slug || studio._id}`;

            return (
              <SwiperSlide key={studio._id} className="!h-auto">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    delay: Math.min(index * 0.06, 0.24),
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className="h-full"
                >
                  <Card className="group flex h-full flex-col gap-0 overflow-hidden rounded-2xl border border-border/75 bg-card p-0 shadow-xs ring-0 transition-all duration-300 hover:border-amber-500/45 hover:shadow-xl">
                    {/* --- 1. Edge-to-Edge Studio Image --- */}
                    <Link
                      href={detailHref}
                      aria-label={`View ${studio.title}`}
                      className="relative aspect-[16/11] w-full overflow-hidden bg-muted"
                    >
                      <Image
                        src={studio.imageUrl}
                        alt={studio.title}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Subtle vignette for crisp badge contrast */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/35 via-transparent to-zinc-950/20"
                      />

                      {/* Top-Left Category Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge
                          variant="secondary"
                          className="rounded-full border border-white/20 bg-zinc-950/70 px-3 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md"
                        >
                          {studio.category}
                        </Badge>
                      </div>

                      {/* Top-Right Rating Badge */}
                      <div className="absolute top-4 right-4">
                        <Badge
                          variant="secondary"
                          className="gap-1.5 rounded-full border border-white/20 bg-zinc-950/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md"
                        >
                          <Star className="size-3 fill-amber-400 text-amber-400" />
                          <span>{Number(studio.rating).toFixed(2)}</span>
                        </Badge>
                      </div>
                    </Link>

                    {/* --- 2. Card Body (24px Balanced Padding) --- */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {/* Location & Review Count Row */}
                        <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                          <span className="flex min-w-0 items-center gap-1.5 font-medium">
                            <MapPin className="size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                            <span className="truncate">{studio.location}</span>
                          </span>
                          <span className="shrink-0 text-[11px] text-muted-foreground/80">
                            {studio.reviewCount || 40} reviews
                          </span>
                        </div>

                        {/* Studio Title */}
                        <h3 className="mt-2.5 line-clamp-1 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-400">
                          <Link href={detailHref}>{studio.title}</Link>
                        </h3>
                      </div>

                      {/* --- 3. Price & Action Footer --- */}
                      <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-5">
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-semibold tracking-tight text-foreground">
                            ${studio.hourlyRate}
                          </span>
                          <span className="text-xs font-medium text-muted-foreground">
                            / hr
                          </span>
                        </div>

                        <Button
                          size="sm"
                          nativeButton={false}
                          render={<Link href={detailHref} />}
                          className="h-9 rounded-full px-4.5 text-xs font-semibold shadow-xs transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          View Details
                          <ArrowUpRight className="size-3.5" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Custom Pagination Dots */}
        <div className="featured-swiper-pagination mt-8 flex items-center justify-center gap-2 [&_.swiper-pagination-bullet]:h-1.5 [&_.swiper-pagination-bullet]:w-5 [&_.swiper-pagination-bullet]:cursor-pointer [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-border [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet-active]:w-9 [&_.swiper-pagination-bullet-active]:bg-amber-500" />
      </motion.div>
    </section>
  );
}
