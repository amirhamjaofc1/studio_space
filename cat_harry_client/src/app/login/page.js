/**
 * login/page.js
 * -------------
 * StudioSpace User Login Page (`/login`).
 *
 * UI & Requirements Included:
 * - Login title & subtitle
 * - Email field, Password field (with show/hide toggle), Forgot Password link (UI only),
 *   and Login submit button
 * - Inline error banner inside the form for failed login attempts
 * - Link to the Register page (`/register`)
 * - Social Login button (Google only)
 *
 * Better Auth Integration (TODO):
 * - The authentication handlers (`handleLoginSubmit` and `handleGoogleLogin`)
 *   are intentionally left empty with step-by-step Better Auth comments so you
 *   can plug in `authClient` once your Better Auth backend is configured.
 */

"use client";

import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { AuthShell, GoogleIcon } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // --- 1. Email & Password Login Handler (Better Auth Stub) ---
  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setFormError("");
    setIsSubmitting(true);

    try {
      /**
       * TODO (Better Auth): Implement Email + Password Sign-In here.
       *
       * 1. Create `src/lib/auth-client.js` using `createAuthClient()` from "better-auth/react".
       * 2. Import `authClient` and `useRouter` / `useSearchParams` from "next/navigation".
       * 3. Determine the redirect destination:
       *    `const callbackUrl = searchParams.get("callbackUrl") || "/";`
       * 4. Call Better Auth:
       *    ```js
       *    const { error } = await authClient.signIn.email({
       *      email,
       *      password,
       *      callbackURL: callbackUrl,
       *    });
       *
       *    if (error) {
       *      setFormError(error.message || "Invalid email or password.");
       *      return;
       *    }
       *
       *    router.push(callbackUrl);
       *    router.refresh();
       *    ```
       */
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- 2. Google Social Login Handler (Better Auth Stub) ---
  const handleGoogleLogin = async () => {
    setFormError("");

    /**
     * TODO (Better Auth): Implement Google OAuth Sign-In here.
     *
     * 1. Configure `socialProviders: { google: { clientId, clientSecret } }`
     *    inside your Better Auth server config (`src/lib/auth.js`).
     * 2. Call Better Auth social sign-in:
     *    ```js
     *    const callbackUrl = searchParams.get("callbackUrl") || "/";
     *    await authClient.signIn.social({
     *      provider: "google",
     *      callbackURL: callbackUrl,
     *    });
     *    ```
     */
  };

  return (
    <AuthShell
      eyebrow="Member Access"
      title="Welcome back"
      subtitle="Log in to manage your studio bookings, saved sets, and host dashboard."
      errorMessage={formError}
      footer={
        <p>
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-amber-600 dark:hover:text-amber-400"
          >
            Register
          </Link>
        </p>
      }
    >
      <form onSubmit={handleLoginSubmit} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@studiospace.co"
              className="h-10 pl-9"
            />
          </div>
        </div>

        {/* Password Field + Forgot Password UI Link */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="text-xs font-medium tracking-wide text-foreground"
            >
              Password
            </label>

            {/*
              Forgot Password UI link only:
              Per assignment instructions, do NOT implement a password-reset
              email flow or email verification yet.
            */}
            <button
              type="button"
              onClick={() =>
                setFormError(
                  "Password reset is disabled in this preview. Please use your registered password or Google Sign-In.",
                )
              }
              className="text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="h-10 pr-10 pl-9"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        {/* Submit Login Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 h-10 w-full rounded-full font-semibold"
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Or continue with
        </span>
        <Separator className="flex-1" />
      </div>

      {/* Social Login (Google Only) */}
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleLogin}
        className="h-10 w-full gap-2.5 rounded-full font-medium"
      >
        <GoogleIcon className="size-4" />
        <span>Continue with Google</span>
      </Button>
    </AuthShell>
  );
}
