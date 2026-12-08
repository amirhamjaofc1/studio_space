/**
 * BrandLogo.jsx
 * -------------
 * Reusable StudioSpace brand identity component used in both the global Navbar
 * and Footer (as well as the mobile navigation drawer).
 *
 * Features:
 * - Custom geometric camera-aperture / studio-spotlight SVG mark.
 * - Warm amber/gold studio-light glow accent behind the aperture on hover.
 * - Spring-powered rotation of the inner aperture blades when hovered.
 * - Crisp, tight-tracked editorial wordmark ("StudioSpace").
 *
 * Props:
 * - className (string, optional): Extra Tailwind classes for the outer wrapper.
 * - showWordmark (boolean, default true): Set to false to render only the icon.
 * - size ("default" | "sm", default "default"): Controls icon and text scale.
 */

"use client";

import { cn } from "cn";
import { motion } from "motion/react";

export function BrandLogo({
  className,
  showWordmark = true,
  size = "default",
}) {
  const isSmall = size === "sm";

  return (
    // "group" lets child elements react when the user hovers anywhere on the logo.
    // motion.div acts as the hover trigger for child variants via initial/whileHover.
    <motion.div
      className={cn(
        "group relative inline-flex items-center gap-2.5 select-none",
        className,
      )}
      initial="rest"
      whileHover="hover"
      animate="rest"
    >
      {/* --- 1. Camera Aperture / Studio Spotlight Mark --- */}
      <div
        className={cn(
          "relative flex items-center justify-center rounded-xl border border-border/70 bg-card shadow-xs transition-colors duration-300 group-hover:border-amber-500/50",
          isSmall ? "size-8" : "size-9",
        )}
      >
        {/* Warm amber studio-light glow that softly illuminates on hover */}
        <motion.span
          aria-hidden="true"
          variants={{
            rest: { opacity: 0.18, scale: 0.85 },
            hover: { opacity: 0.45, scale: 1.1 },
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="pointer-events-none absolute inset-0 rounded-xl bg-amber-400/40 blur-md dark:bg-amber-500/30"
        />

        {/* Outer static lens housing + inner rotating aperture blades */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={cn(
            "relative z-10 text-foreground",
            isSmall ? "size-4.5" : "size-5",
          )}
        >
          {/* Outer precision lens ring */}
          <circle
            cx="16"
            cy="16"
            r="12.5"
            stroke="currentColor"
            strokeWidth="1.6"
            className="opacity-85"
          />

          {/* Subtle warm studio-light center dot */}
          <circle
            cx="16"
            cy="16"
            r="2.2"
            className="fill-amber-500 transition-transform duration-300 group-hover:scale-110"
          />

          {/* Inner aperture blades: rotate 45deg with spring physics on hover */}
          <motion.g
            variants={{
              rest: { rotate: 0 },
              hover: { rotate: 45 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ originX: "16px", originY: "16px" }}
          >
            <path
              d="M16 5.5L19.5 12.2M26.5 16L19.8 19.5M16 26.5L12.5 19.8M5.5 16L12.2 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M23.4 8.6L19.2 14.2M23.4 23.4L17.8 19.2M8.6 23.4L12.8 17.8M8.6 8.6L14.2 12.8"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              className="opacity-60"
            />
          </motion.g>
        </svg>
      </div>

      {/* --- 2. Editorial Wordmark --- */}
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-semibold tracking-[-0.03em] text-foreground",
              isSmall ? "text-base" : "text-lg",
            )}
          >
            Studio
            <span className="font-normal text-muted-foreground">Space</span>
          </span>
          <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] text-amber-600 uppercase dark:text-amber-400">
            Curated Sets
          </span>
        </div>
      )}
    </motion.div>
  );
}
