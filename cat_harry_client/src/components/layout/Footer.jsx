/**
 * Footer.jsx
 * ----------
 * Global 4-column editorial footer for StudioSpace.
 *
 * Where it is used:
 * - Rendered at the bottom of every page via LayoutShell.jsx inside app/layout.js.
 *
 * Key Features:
 * 1. Scroll-reveal choreography: Uses Motion's `whileInView` with `staggerChildren`
 *    so each of the 4 columns rises (`y: 16 -> 0`) and fades in cleanly once scrolled
 *    into the viewport.
 * 2. Column 1 (Brand & Socials): Matching `<BrandLogo />`, mission copy, and
 *    circular social buttons including the modern X (`𝕏`) SVG mark.
 * 3. Column 2 (Quick Navigation): Editorial links with a subtle horizontal nudge
 *    and revealing arrow icon on hover.
 * 4. Column 3 (Popular Studio Categories): Deep-links to filtered `/studios` views.
 * 5. Column 4 (Newsletter Dispatch): Email form using `<AnimatePresence mode="wait">`
 *    to smoothly morph into a confirmation state ("You're on the list").
 * 6. Bottom Legal Bar: Separated by `<Separator />` with dynamic year & legal links.
 */

"use client";

import { cn } from "cn";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

// --- Footer Link & Category Data ---
const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
  { label: "List Your Studio", href: "/studios/new" },
];

const STUDIO_CATEGORIES = [
  { label: "Daylight Lofts", href: "/studios?category=daylight-lofts" },
  { label: "Cyclorama Stages", href: "/studios?category=cyclorama-stages" },
  {
    label: "Podcast & Audio Suites",
    href: "/studios?category=podcast-audio",
  },
  {
    label: "Rooftop & Outdoor Spaces",
    href: "/studios?category=rooftop-outdoor",
  },
  {
    label: "Production Warehouses",
    href: "/studios?category=production-warehouses",
  },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Settings", href: "/cookies" },
];

// --- Motion Variants for Staggered Scroll Reveal ---
// The parent container orchestrates timing (`staggerChildren: 0.08`), while
// each child column defines its own hidden -> visible transition.
const footerGridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const footerColumnVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Custom monochrome modern X (formerly Twitter) SVG logo.
 * Intentionally avoids the legacy bird icon.
 */
function ModernXIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6z" />
    </svg>
  );
}

function LinkedInIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "X",
    href: "https://x.com",
    icon: ModernXIcon,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: InstagramIcon,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: YouTubeIcon,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: LinkedInIcon,
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Handles newsletter form submission and switches to the animated badge state.
  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setIsSubscribed(true);
    setEmail("");
  };

  // Safe inside a "use client" component; matches the browser's current year.
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/70 bg-muted/30 text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        {/* --- 1. Staggered 4-Column Grid --- */}
        <motion.div
          variants={footerGridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8"
        >
          {/* Column 1: Brand, Mission & Socials */}
          <motion.div
            variants={footerColumnVariants}
            className="flex flex-col gap-5 lg:col-span-4 lg:pr-6"
          >
            <Link
              href="/"
              aria-label="StudioSpace Home"
              className="w-fit rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <BrandLogo />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Connecting photographers, filmmakers, and audio creators with
              architecturally distinct, production-ready studio spaces across
              every city.
            </p>

            {/* Circular Social Buttons with Motion hover lift */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.div
                    key={social.name}
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Follow StudioSpace on ${social.name}`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "icon" }),
                        "size-9 rounded-full border-border/80 bg-background/80 hover:border-amber-500/50 hover:bg-background",
                      )}
                    >
                      <Icon className="size-4" />
                      <span className="sr-only">
                        Follow StudioSpace on {social.name}
                      </span>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2: Quick Navigation */}
          <motion.div
            variants={footerColumnVariants}
            className="flex flex-col gap-4 lg:col-span-2"
          >
            <h3 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/85 transition-all duration-200 hover:translate-x-[3px] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="size-3.5 -translate-x-1 text-amber-600 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:text-amber-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Popular Studio Categories */}
          <motion.div
            variants={footerColumnVariants}
            className="flex flex-col gap-4 lg:col-span-3"
          >
            <h3 className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Studio Categories
            </h3>
            <ul className="flex flex-col gap-2.5">
              {STUDIO_CATEGORIES.map((category) => (
                <li key={category.href}>
                  <Link
                    href={category.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-foreground/85 transition-all duration-200 hover:translate-x-[3px] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span>{category.label}</span>
                    <ArrowRight className="size-3.5 -translate-x-1 text-amber-600 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 dark:text-amber-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Newsletter Subscription */}
          <motion.div
            variants={footerColumnVariants}
            className="flex flex-col gap-4 lg:col-span-3"
          >
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-[0.16em] text-amber-600 uppercase dark:text-amber-400">
                Creator Dispatch
              </h3>
              <p className="text-base font-medium tracking-tight text-foreground">
                Curated spaces &amp; creator dispatch
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Monthly highlights of newly opened architectural lofts,
                cyclorama stages, and lighting notes.
              </p>
            </div>

            {/*
              AnimatePresence mode="wait" waits for the form to exit before
              mounting the confirmation badge, creating a clean state morph.
            */}
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form
                  key="newsletter-form"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row"
                >
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <Input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.com"
                    className="h-9 bg-background"
                  />
                  <Button type="submit" className="h-9 shrink-0 px-4">
                    Subscribe
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="newsletter-success"
                  initial={{ opacity: 0, scale: 0.96, y: 6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  role="status"
                  aria-live="polite"
                  className="flex items-center justify-between gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm font-medium text-foreground"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="size-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <span>You&apos;re on the list</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSubscribed(false)}
                    className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Reset
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* --- 2. Bottom Legal Bar --- */}
        <Separator className="my-10 bg-border/70" />

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p suppressHydrationWarning>
            &copy; {currentYear} StudioSpace Inc. All rights reserved.
          </p>

          <nav
            aria-label="Legal Navigation"
            className="flex flex-wrap items-center gap-5"
          >
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
