/**
 * HeroSlider.jsx
 * --------------
 * Interactive full-bleed Banner / Hero Slider built with Swiper.js.
 *
 * Features:
 * - 3 curated editorial slides with high-res photography, dark gradient scrims,
 *   punchy headlines, subtext, and dual primary CTAs ("Explore Studios" and
 *   "Host Your Space") linking to `/studios`.
 * - Smooth cross-fade transitions (`EffectFade`), autoplay with pause-on-hover,
 *   keyboard navigation, and custom monochrome/amber controls.
 */

"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const HERO_SLIDES = [
  {
    id: "daylight-lofts",
    eyebrow: "Editorial Daylight Lofts",
    headline: "Architectural light, framed for every production.",
    subtext:
      "Book south-facing industrial lofts, blackout cycloramas, and bespoke sets by the hour—curated for photographers and film directors.",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
    imageAlt: "Sunlit architectural loft studio with floor-to-ceiling windows",
  },
  {
    id: "sound-stages",
    eyebrow: "Cinema & Sound Stages",
    headline: "Full-scale stages built for ambitious shoots.",
    subtext:
      "Pre-lit grids, drive-in loading bays, and acoustic isolation ready for commercial campaigns, music videos, and lookbooks.",
    imageUrl:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1920&q=85",
    imageAlt: "Cinema and sound stage with professional lighting setup",
  },
  {
    id: "podcast-music",
    eyebrow: "Podcast & Music Suites",
    headline: "Tuned acoustics and broadcast-grade gear on demand.",
    subtext:
      "Step into acoustically treated podcast rooms and analog mixing suites—engineered so you can hit record the moment you arrive.",
    imageUrl:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1920&q=85",
    imageAlt: "Warmly lit podcast and audio recording studio",
  },
];

export function HeroSlider() {
  return (
    <section
      aria-label="Featured StudioSpace Showcase"
      className="relative w-full overflow-hidden border-b border-border/60 bg-zinc-950 text-white"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        loop
        speed={750}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        navigation={{
          prevEl: ".hero-swiper-prev",
          nextEl: ".hero-swiper-next",
        }}
        pagination={{
          el: ".hero-swiper-pagination",
          clickable: true,
        }}
        className="relative h-[540px] w-full sm:h-[600px] lg:h-[660px]"
      >
        {HERO_SLIDES.map((slide, index) => (
          <SwiperSlide key={slide.id} className="relative h-full w-full">
            {/* High-Resolution Background Visual */}
            <Image
              src={slide.imageUrl}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />

            {/* Editorial Dark Gradient Scrim for Crisp Text Contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-zinc-950/65 to-zinc-950/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/30"
            />

            {/* Slide Content */}
            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl space-y-6">
                <Badge
                  variant="secondary"
                  className="gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-xs font-medium tracking-wide text-amber-300 backdrop-blur-sm"
                >
                  <Sparkles className="size-3" />
                  <span>{slide.eyebrow}</span>
                </Badge>

                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {slide.headline}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-zinc-200 sm:text-lg">
                  {slide.subtext}
                </p>

                {/* Primary CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button
                    size="lg"
                    nativeButton={false}
                    render={<Link href="/studios" />}
                    className="h-11 rounded-full bg-amber-500 px-6 text-sm font-semibold text-zinc-950 shadow-md hover:bg-amber-400"
                  >
                    Explore Studios
                    <ArrowUpRight className="size-4" />
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    nativeButton={false}
                    render={<Link href="/studios" />}
                    className="h-11 rounded-full border-white/30 bg-white/10 px-6 text-sm font-medium text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/20 hover:text-white"
                  >
                    Host Your Space
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Bottom Controls: Pagination Dots + Prev/Next Buttons */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="hero-swiper-pagination pointer-events-auto flex items-center gap-2 [&_.swiper-pagination-bullet]:h-1.5 [&_.swiper-pagination-bullet]:w-6 [&_.swiper-pagination-bullet]:cursor-pointer [&_.swiper-pagination-bullet]:rounded-full [&_.swiper-pagination-bullet]:bg-white/40 [&_.swiper-pagination-bullet]:opacity-100 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet-active]:w-10 [&_.swiper-pagination-bullet-active]:bg-amber-400" />

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              className="hero-swiper-prev flex size-10 items-center justify-center rounded-full border border-white/25 bg-zinc-950/50 text-white backdrop-blur-md transition-colors hover:border-amber-400/60 hover:bg-zinc-900"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              className="hero-swiper-next flex size-10 items-center justify-center rounded-full border border-white/25 bg-zinc-950/50 text-white backdrop-blur-md transition-colors hover:border-amber-400/60 hover:bg-zinc-900"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </Swiper>
    </section>
  );
}
