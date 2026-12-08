/**
 * LayoutShell.jsx
 * ---------------
 * Client-side application shell that wraps every page in `src/app/layout.js`.
 *
 * Why a separate Client Component?
 * In Next.js App Router, `layout.js` is a Server Component by default, whereas
 * Motion's `<MotionConfig>` and interactive preview state require `"use client"`.
 * Keeping `LayoutShell` as a thin client wrapper lets `layout.js` stay a fast
 * Server Component with metadata exports.
 *
 * Features:
 * - Wraps the app in `<MotionConfig reducedMotion="user">` so all Motion
 *   animations automatically respect the user's OS "Reduce Motion" setting.
 * - Renders the global `<Navbar />`, `<main>`, and `<Footer />`.
 * - Includes a subtle floating Auth State Preview Toggle (Logged Out vs.
 *   Logged In) so developers can test both Navbar states without a backend.
 */

"use client";

import { MotionConfig } from "motion/react";
import { useState } from "react";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";

// Sample authenticated user profile for previewing State B in the Navbar.
const DEMO_USER = {
  name: "Elena Vance",
  email: "elena@studiospace.co",
  avatarUrl: "",
  role: "Studio Host",
};

export function LayoutShell({ children }) {
  // Toggle between State A (false) and State B (true) to preview Navbar auth UI.
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {/* Global Sticky Header */}
      <Navbar
        isAuthenticated={isAuthenticated}
        user={DEMO_USER}
        onLogout={() => setIsAuthenticated(false)}
      />

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Global 4-Column Footer */}
      <Footer />

      {/* --- Developer Preview Switcher (Logged Out vs. Logged In) --- */}
      {/* Remove this floating pill once real authentication is wired up. */}
      <aside
        aria-label="Auth state preview switcher"
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border border-border bg-card/95 p-1.5 shadow-lg backdrop-blur-md"
      >
        <span className="pl-2.5 text-[11px] font-medium text-muted-foreground">
          Navbar Preview:
        </span>
        <Button
          size="xs"
          variant={isAuthenticated ? "ghost" : "default"}
          onClick={() => setIsAuthenticated(false)}
          className="rounded-full"
        >
          Logged Out
        </Button>
        <Button
          size="xs"
          variant={isAuthenticated ? "default" : "ghost"}
          onClick={() => setIsAuthenticated(true)}
          className="rounded-full"
        >
          Logged In
        </Button>
      </aside>
    </MotionConfig>
  );
}
