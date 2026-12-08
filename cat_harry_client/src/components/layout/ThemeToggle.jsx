/**
 * ThemeToggle.jsx
 * ---------------
 * Accessible Dark / Light mode toggle button for StudioSpace.
 *
 * How it works without hydration mismatches:
 * - On initial page load, a tiny inline script in `app/layout.js` applies the
 *   `.dark` class to `<html>` before React hydrates.
 * - This component waits until `mounted` is true before reading the active
 *   theme from `document.documentElement.classList` so server and client HTML
 *   always match on first render.
 * - Clicking the button toggles `.dark` on `<html>` and saves the preference
 *   to `localStorage` under `"studiospace-theme"`.
 */

"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle({ className }) {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    setIsDark(nextIsDark);
    document.documentElement.classList.toggle("dark", nextIsDark);
    try {
      localStorage.setItem("studiospace-theme", nextIsDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted/private browsing contexts.
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={
        mounted && isDark ? "Switch to light mode" : "Switch to dark mode"
      }
      className={className}
    >
      {mounted && isDark ? (
        <Sun className="size-4 text-amber-400" />
      ) : (
        <Moon className="size-4" />
      )}
    </Button>
  );
}
