/**
 * Navbar.jsx
 * ----------
 * Global sticky navigation bar for StudioSpace.
 *
 * Where it is used:
 * - Rendered at the top of every page via LayoutShell.jsx inside app/layout.js.
 *
 * Key Features:
 * 1. Scroll-linked compaction: Uses Motion's `useScroll` + `useTransform` to
 *    smoothly shrink height from 80px (h-20) to 64px (h-16) and transition into
 *    a frosted-glass surface once the user scrolls past 24px.
 * 2. Shared-layout active indicator: Uses Next.js `usePathname()` and Motion's
 *    `layoutId` so the active pill/underline glides smoothly between links.
 * 3. Dual Auth States:
 *    - Unauthenticated: Ghost "Login" + pill "Register" CTA.
 *    - Authenticated: Avatar pill trigger with both click (accessible) and
 *      hover-intent (delayed close timer) DropdownMenu.
 * 4. Mobile Drawer: Responsive `< lg` hamburger button opening a shadcn Sheet.
 *
 * Props:
 * - isAuthenticated (boolean): Switches between Logged Out and Logged In UI.
 * - user (object): `{ name, email, avatarUrl, role }` for the authenticated menu.
 * - onLogout (function): Callback fired when the user clicks "Logout".
 */

"use client";

import { cn } from "cn";
import {
  Building2,
  CalendarCheck,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
} from "lucide-react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { BrandLogo } from "@/components/layout/BrandLogo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

// --- Navigation Data ---
// Keeping route definitions in a single constant array prevents duplication
// between the desktop navbar and the mobile slide-over drawer.
const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/studios" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "About Us", href: "/about" },
];

const USER_MENU_LINKS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Add New Studio", href: "/studios/new", icon: PlusCircle },
  { label: "My Studio Listings", href: "/dashboard/listings", icon: Building2 },
  { label: "My Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
];

/**
 * Helper to derive 1-2 uppercase initials from a user's full name
 * for the AvatarFallback when an avatar image is missing or still loading.
 */
function getInitials(fullName = "Creator") {
  return fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export function Navbar({
  isAuthenticated = false,
  user = {
    name: "Elena Vance",
    email: "elena@studiospace.co",
    avatarUrl: "",
    role: "Studio Host",
  },
  onLogout,
}) {
  // Next.js hook that returns the current URL path (e.g. "/studios").
  const pathname = usePathname();

  // Controls whether the frosted-glass / shadow styles are active.
  const [isScrolled, setIsScrolled] = useState(false);

  // Controls the desktop authenticated DropdownMenu open state.
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  // Controls the mobile Sheet drawer open state so clicking a link closes it.
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Ref storing the hover-close timeout ID so we can cancel it if the cursor
  // moves quickly from the trigger pill into the dropdown content.
  const hoverCloseTimerRef = useRef(null);

  // --- 1. Scroll-Linked Header Animation ---
  // `useScroll()` tracks window scroll position without causing React re-renders
  // on every pixel. `useTransform()` maps scrollY [0px -> 24px] to height [80px -> 64px].
  const { scrollY } = useScroll();
  const headerHeight = useTransform(scrollY, [0, 24], [80, 64]);

  // Listen to scrollY changes only to flip a boolean when crossing the 24px threshold.
  useMotionValueEvent(scrollY, "change", (latestScrollY) => {
    const nextIsScrolled = latestScrollY > 24;
    if (nextIsScrolled !== isScrolled) {
      setIsScrolled(nextIsScrolled);
    }
  });

  // Clean up any pending hover timer if the Navbar unmounts.
  useEffect(() => {
    return () => {
      if (hoverCloseTimerRef.current) {
        clearTimeout(hoverCloseTimerRef.current);
      }
    };
  }, []);

  // --- Hover-Intent Handlers for the Authenticated User Menu ---
  // Why use a timer? Between the trigger button and the dropdown popup there is
  // a small gap (sideOffset). Without a short delay (~150ms), moving the mouse
  // across that gap triggers `onMouseLeave` and closes the menu prematurely.
  const handleUserMenuMouseEnter = () => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    setIsUserMenuOpen(true);
  };

  const handleUserMenuMouseLeave = () => {
    hoverCloseTimerRef.current = setTimeout(() => {
      setIsUserMenuOpen(false);
    }, 150);
  };

  const firstName = user?.name?.split(" ")[0] || "Account";

  return (
    <motion.header
      style={{ height: headerHeight }}
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300",
        isScrolled
          ? "border-border bg-background/80 shadow-sm backdrop-blur-md"
          : "border-border/40 bg-background/95",
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* --- Left: Brand Identity --- */}
        <Link
          href="/"
          aria-label="StudioSpace Home"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo />
        </Link>

        {/* --- 2. Desktop Navigation Links (Center) --- */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            // Exact match for Home ("/"), prefix match for nested routes.
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {/*
                  Motion `layoutId` magic:
                  Because every active link renders a span with the same `layoutId`,
                  Motion automatically animates its position & width from the old
                  active link to the new one using spring physics.
                */}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-muted/90 ring-1 ring-border/70"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* --- 3. Right: Theme Toggle, Authentication Controls & Mobile Trigger --- */}
        <div className="flex items-center gap-2">
          <ThemeToggle className="rounded-full" />

          {/* Desktop Auth Controls (hidden on mobile < lg; shown inside Sheet instead) */}
          <div className="hidden items-center gap-2 lg:flex">
            {!isAuthenticated ? (
              /* State A: Unauthenticated */
              <>
                {/*
                  Note on Base UI `render` prop:
                  This project uses shadcn's `base-nova` style (@base-ui/react).
                  Instead of Radix's `asChild`, Base UI uses `render={<Link ... />}`
                  plus `nativeButton={false}` when the rendered element is an <a> tag.
                */}
                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<Link href="/login" />}
                  className="rounded-full px-4"
                >
                  Login
                </Button>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  <Button
                    nativeButton={false}
                    render={<Link href="/register" />}
                    className="rounded-full px-5 shadow-xs"
                  >
                    Register
                  </Button>
                </motion.div>
              </>
            ) : (
              /* State B: Authenticated User Dropdown */
              <DropdownMenu
                open={isUserMenuOpen}
                onOpenChange={setIsUserMenuOpen}
              >
                <DropdownMenuTrigger
                  onMouseEnter={handleUserMenuMouseEnter}
                  onMouseLeave={handleUserMenuMouseLeave}
                  render={
                    <button
                      type="button"
                      aria-label="Open user account menu"
                      className="group flex items-center gap-2 rounded-full border border-border/80 bg-card py-1 pr-3 pl-1 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-amber-500/40 hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  }
                >
                  <Avatar
                    size="sm"
                    className="size-7 ring-2 ring-amber-500/30 transition-all group-hover:ring-amber-500/60"
                  >
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback className="bg-amber-500/15 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>

                  {/* Show user first name on wider xl+ screens to keep tablet nav airy */}
                  <span className="hidden max-w-28 truncate xl:inline">
                    {firstName}
                  </span>

                  <ChevronDown
                    className={cn(
                      "size-3.5 text-muted-foreground transition-transform duration-200",
                      isUserMenuOpen && "rotate-180 text-foreground",
                    )}
                  />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  sideOffset={8}
                  onMouseEnter={handleUserMenuMouseEnter}
                  onMouseLeave={handleUserMenuMouseLeave}
                  className="w-60 p-1.5"
                >
                  {/* User Identity Header */}
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="flex items-center gap-2.5 px-2 py-2 font-normal">
                      <Avatar className="size-9 ring-1 ring-border">
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback className="bg-amber-500/15 text-xs font-semibold text-amber-700 dark:text-amber-300">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="truncate text-sm font-semibold text-foreground">
                            {user.name}
                          </span>
                          <Badge
                            variant="secondary"
                            className="h-4 px-1.5 text-[10px] font-medium"
                          >
                            {user.role || "Host"}
                          </Badge>
                        </div>
                        <span className="truncate text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      </div>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  {/* Authenticated Navigation Links */}
                  <DropdownMenuGroup>
                    {USER_MENU_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem
                          key={item.href}
                          render={
                            <Link
                              href={item.href}
                              onClick={() => setIsUserMenuOpen(false)}
                            />
                          }
                          className="cursor-pointer gap-2.5 px-2 py-2"
                        >
                          <Icon className="size-4 text-muted-foreground" />
                          <span>{item.label}</span>
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator />

                  {/* Logout Action */}
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      if (onLogout) onLogout();
                    }}
                    className="cursor-pointer gap-2.5 px-2 py-2 text-destructive focus:text-destructive"
                  >
                    <LogOut className="size-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>

          {/* --- 4. Mobile Slide-Over Navigation Drawer (< lg) --- */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="rounded-full"
                  />
                }
              >
                <Menu className="size-5" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="flex w-[86vw] max-w-sm flex-col justify-between p-0"
              >
                <div>
                  <SheetHeader className="border-b border-border/60 px-6 py-5 text-left">
                    <SheetTitle className="sr-only">
                      StudioSpace Navigation
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                      Browse studio pages and manage your account.
                    </SheetDescription>
                    <BrandLogo size="sm" />
                  </SheetHeader>

                  {/* Staggered Mobile Navigation Links */}
                  <nav
                    aria-label="Mobile Navigation"
                    className="flex flex-col gap-1 px-4 py-5"
                  >
                    {NAV_LINKS.map((item, index) => {
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href);

                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, x: 16 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.05 * index,
                            duration: 0.25,
                            ease: "easeOut",
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={cn(
                              "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                              isActive
                                ? "bg-muted text-foreground"
                                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                            )}
                          >
                            <span>{item.label}</span>
                            {isActive && (
                              <span className="size-1.5 rounded-full bg-amber-500" />
                            )}
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* Mobile Drawer Auth Footer */}
                <div className="border-t border-border/60 bg-muted/30 p-5">
                  {!isAuthenticated ? (
                    <div className="flex flex-col gap-2.5">
                      <Button
                        variant="outline"
                        nativeButton={false}
                        render={
                          <Link
                            href="/login"
                            onClick={() => setIsMobileMenuOpen(false)}
                          />
                        }
                        className="h-10 w-full rounded-full"
                      >
                        Login
                      </Button>
                      <Button
                        nativeButton={false}
                        render={
                          <Link
                            href="/register"
                            onClick={() => setIsMobileMenuOpen(false)}
                          />
                        }
                        className="h-10 w-full rounded-full"
                      >
                        Register
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3 px-1">
                        <Avatar className="size-10 ring-2 ring-amber-500/30">
                          <AvatarImage src={user.avatarUrl} alt={user.name} />
                          <AvatarFallback className="bg-amber-500/15 text-xs font-semibold text-amber-700 dark:text-amber-300">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-foreground">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {USER_MENU_LINKS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <Button
                              key={item.href}
                              variant="outline"
                              size="sm"
                              nativeButton={false}
                              render={
                                <Link
                                  href={item.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                />
                              }
                              className="justify-start gap-1.5 rounded-lg"
                            >
                              <Icon className="size-3.5 text-muted-foreground" />
                              <span className="truncate">{item.label}</span>
                            </Button>
                          );
                        })}
                      </div>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          if (onLogout) onLogout();
                        }}
                        className="mt-1 w-full gap-2 rounded-lg"
                      >
                        <LogOut className="size-3.5" />
                        <span>Logout</span>
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
