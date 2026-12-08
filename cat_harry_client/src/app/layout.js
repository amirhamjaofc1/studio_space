/**
 * layout.js
 * ---------
 * Root Next.js App Router layout for StudioSpace.
 *
 * Configures:
 * - Google Font (`Plus_Jakarta_Sans`) mapped to `--font-sans` for Tailwind v4.
 * - Global SEO metadata.
 * - `<LayoutShell>` wrapping every route with MotionConfig, Navbar, and Footer.
 */

import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

import { LayoutShell } from "@/components/layout/LayoutShell";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata = {
  title: "StudioSpace — Curated Creative Photography, Film & Podcast Studios",
  description:
    "Discover and book architecturally distinct daylight lofts, cyclorama stages, and podcast suites.",
};

const themeInitScript = `
  (function () {
    try {
      var saved = localStorage.getItem("studiospace-theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (saved === "dark" || (!saved && prefersDark)) {
        document.documentElement.classList.add("dark");
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Static pre-hydration theme script with no user input */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
