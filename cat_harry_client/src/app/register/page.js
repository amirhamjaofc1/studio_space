/**
 * register/page.js
 * ----------------
 * StudioSpace User Registration Page (`/register`).
 *
 * UI & Requirements Included:
 * - Registration title & subtitle
 * - Name, Email, Photo URL, Password (with show/hide toggle), & Register button
 * - Client-side password validation (blocks submission & shows inline error):
 *   1. Must contain at least one Uppercase letter (`/[A-Z]/`)
 *   2. Must contain at least one Lowercase letter (`/[a-z]/`)
 *   3. Length must be at least 6 characters
 * - Inline error banner inside the form
 * - Link to the Login page (`/login`)
 * - Social Login buttons (Google & GitHub)
 *
 * Better Auth Integration (TODO):
 * - The registration & social auth handlers (`handleRegisterSubmit` and
 *   `handleSocialLogin`) are intentionally left empty with step-by-step Better
 *   Auth comments so you can wire up `authClient` later.
 */

"use client";

import { cn } from "cn";
import {
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  ImageIcon,
  Lock,
  Mail,
  User,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { AuthShell, GitHubIcon, GoogleIcon } from "@/components/auth/AuthShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";

/**
 * Validates the password against all 3 required assignment criteria.
 * Returns `{ isValid, rules, errorMessage }`.
 */
function validatePassword(password) {
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasMinLength = password.length >= 6;

  const rules = [
    { label: "At least one uppercase letter (A-Z)", passed: hasUppercase },
    { label: "At least one lowercase letter (a-z)", passed: hasLowercase },
    { label: "At least 6 characters long", passed: hasMinLength },
  ];

  if (!hasUppercase) {
    return {
      isValid: false,
      rules,
      errorMessage: "Password must include at least one uppercase letter.",
    };
  }
  if (!hasLowercase) {
    return {
      isValid: false,
      rules,
      errorMessage: "Password must include at least one lowercase letter.",
    };
  }
  if (!hasMinLength) {
    return {
      isValid: false,
      rules,
      errorMessage: "Password must be at least 6 characters long.",
    };
  }

  return { isValid: true, rules, errorMessage: "" };
}

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const passwordCheck = validatePassword(password);

  // --- 1. Email & Password Registration Handler (Better Auth Stub) ---
  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setFormError("");

    // Enforce password criteria before attempting registration.
    if (!passwordCheck.isValid) {
      setFormError(passwordCheck.errorMessage);
      return;
    }

    setIsSubmitting(true);

    try {
      /**
       * TODO (Better Auth): Implement Email + Password Sign-Up here.
       *
       * 1. Create `src/lib/auth-client.js` using `createAuthClient()` from "better-auth/react".
       * 2. Import `authClient` and `useRouter` from "next/navigation".
       * 3. Call Better Auth signUp (Note: Better Auth uses `image` for Photo URL;
       *    disable `requireEmailVerification` in `src/lib/auth.js` so examiners
       *    are not blocked by email verification):
       *    ```js
      //  *    const { error } = await authClient.signUp.email({
       *      name,
       *      email,
       *      password,
       *      image: photoUrl || undefined,
       *    });
       *
       *    if (error) {
       *      setFormError(error.message || "Could not create account. Please try again.");
       *      return;
       *    }
       *
       *    // Navigate to Login page after successful registration:
       *    router.push("/login");
       *    ```
       */

       const { error } = await authClient.signUp.email({
            name,
             email,
             password,
             image: photoUrl || undefined,
           });
       
           if (error) {
             setFormError(error.message || "Could not create account. Please try again.");
             return;
           }
       
           // Navigate to Login page after successful registration:
          router.push("/login");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- 2. Social Login Handler (Better Auth Stub) ---
  const handleSocialLogin = async (provider) => {
    setFormError("");

    /**
     * TODO (Better Auth): Implement Social Sign-In (`provider`: "google" | "github").
     *
     * 1. Configure `socialProviders` (google, github) in `src/lib/auth.js`.
     * 2. Call Better Auth social sign-in and redirect to Home (`/`):
     *    ```js
     *    await authClient.signIn.social({
     *      provider,
     *      callbackURL: "/",
     *    });
     *    ```
     */
    void provider;
  };

  return (
    <AuthShell
      eyebrow="Join StudioSpace"
      title="Create your account"
      subtitle="Book architectural studios or list your creative space in minutes."
      errorMessage={formError}
      footer={
        <p>
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-amber-600 dark:hover:text-amber-400"
          >
            Login
          </Link>
        </p>
      }
    >
      <form onSubmit={handleRegisterSubmit} className="space-y-4">
        {/* Name Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-name"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="register-name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Elena Vance"
              className="h-10 pl-9"
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-email"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="register-email"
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

        {/* Photo URL Field */}
        <div className="space-y-1.5">
          <label
            htmlFor="register-photo-url"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Photo URL
          </label>
          <div className="relative">
            <ImageIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="register-photo-url"
              type="url"
              value={photoUrl}
              onChange={(e) => setPhotoUrl(e.target.value)}
              placeholder="https://images.unsplash.com/photo-..."
              className="h-10 pl-9"
            />
          </div>
        </div>

        {/* Password Field + Live Validation Checklist */}
        <div className="space-y-2">
          <label
            htmlFor="register-password"
            className="text-xs font-medium tracking-wide text-foreground"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="register-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (formError) setFormError("");
              }}
              placeholder="Create a strong password"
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

          {/* Live Password Criteria Indicators */}
          <ul className="space-y-1 rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5">
            {passwordCheck.rules.map((rule) => (
              <li
                key={rule.label}
                className={cn(
                  "flex items-center gap-2 text-xs transition-colors",
                  rule.passed
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground",
                )}
              >
                {rule.passed ? (
                  <CheckCircle2 className="size-3.5 shrink-0" />
                ) : (
                  <Circle className="size-3.5 shrink-0 opacity-60" />
                )}
                <span>{rule.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Submit Register Button */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 h-10 w-full rounded-full font-semibold"
        >
          {isSubmitting ? "Creating account..." : "Register"}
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

      {/* Social Login Buttons (Google & GitHub) */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => handleSocialLogin("google")}
          className="h-10 w-full gap-2 rounded-full font-medium"
        >
          <GoogleIcon className="size-4" />
          <span>Google</span>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => handleSocialLogin("github")}
          className="h-10 w-full gap-2 rounded-full font-medium"
        >
          <GitHubIcon className="size-4" />
          <span>GitHub</span>
        </Button>
      </div>
    </AuthShell>
  );
}
