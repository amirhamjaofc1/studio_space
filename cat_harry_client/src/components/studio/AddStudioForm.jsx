/**
 * AddStudioForm.jsx
 * -----------------
 * Client UI for the `/add-studio` page.
 *
 * Layout:
 * - Editorial page header (amber eyebrow, title, subtitle, back link).
 * - Left column: a stack of form cards (Host details, Studio basics,
 *   Pricing & capacity, Location & media, Amenities).
 * - Right column: a sticky "live preview" card that mirrors what the listing
 *   will look like, plus the Publish button.
 *
 * Current wiring status:
 * - Name & Email are read-only and intentionally empty. Replace them with the
 *   authenticated user's values once the Better Auth session is connected.
 * - The Publish Studio button has NO click handler. Hook up the API call later.
 */

"use client";

import { cn } from "cn";
import {
  ArrowLeft,
  Building2,
  Check,
  ChevronDown,
  DollarSign,
  ImageIcon,
  Lock,
  MapPin,
  Plus,
  Sparkles,
  Tag,
  User,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

// --- Static Options ---

const CATEGORY_OPTIONS = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Workshop",
];

const AMENITY_OPTIONS = [
  "Natural Light",
  "Blackout Curtains",
  "Cyclorama Wall",
  "Green Screen",
  "Soundproofing",
  "WiFi",
  "Parking",
  "Elevator",
  "Makeup Room",
  "Wardrobe Rack",
  "Loading Dock",
  "Kitchenette",
  "AC / Heating",
  "PA System",
  "Lighting Kit",
  "Backdrop Stands",
];

// --- Small Helpers ---

/** True only for syntactically valid http(s) URLs — used to gate the preview. */
function isValidImageUrl(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/** Formats a numeric string as `$1,200` while keeping the raw input value. */
function formatCurrency(value) {
  const amount = Number(value);
  if (!value || Number.isNaN(amount)) return "—";
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

/** Shared ghost-style card section wrapper (icon chip + heading + body). */
function FormSection({ icon: Icon, title, description, action, children }) {
  return (
    <Card className="gap-0 overflow-hidden rounded-2xl border border-border/75 bg-card p-0 shadow-xs ring-0">
      <div className="flex items-start gap-3 border-b border-border/60 bg-muted/20 px-5 py-4 sm:px-6">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 ring-1 ring-amber-500/20 dark:text-amber-400">
          <Icon className="size-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-semibold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {action}
      </div>
      <div className="px-5 py-5 sm:px-6 sm:py-6">{children}</div>
    </Card>
  );
}

/** Label + control wrapper so every field shares the same rhythm. */
function Field({ htmlFor, label, hint, children, className }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-xs font-medium tracking-wide text-foreground"
        >
          {label}
        </label>
        {hint && (
          <span className="text-[11px] font-medium text-muted-foreground">
            {hint}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

/**
 * Image thumbnail with a graceful placeholder for empty/invalid/broken URLs.
 * Tracks the failed URL itself so a new URL automatically retries the preview.
 */
function StudioImagePreview({ src, alt }) {
  const [failedSrc, setFailedSrc] = useState("");
  const hasError = Boolean(src) && failedSrc === src;

  if (!src || hasError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-amber-500/10 via-muted to-muted text-muted-foreground">
        <ImageIcon className="size-6 opacity-70" />
        <span className="text-[11px] font-medium">Image preview</span>
      </div>
    );
  }

  return (
    // biome-ignore lint/performance/noImgElement: Remote host is user supplied, so next/image allowlisting does not apply yet.
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}

const handleSubmit = (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const studioData = {
    ...Object.fromEntries(formData.entries()),
    // Amenities share one name, so collect every selected value as an array.
    amenities: formData.getAll("amenities"),
  };

  console.log(studioData, formData);
};

export function AddStudioForm() {
  // --- Studio fields ---
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [capacity, setCapacity] = useState("");
  const [location, setLocation] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [overview, setOverview] = useState("");

  // --- Amenities (predefined + custom tags) ---
  const [amenities, setAmenities] = useState([]);
  const [customAmenity, setCustomAmenity] = useState("");

  const trimmedImageUrl = imageUrl.trim();
  const previewImageUrl = isValidImageUrl(trimmedImageUrl)
    ? trimmedImageUrl
    : "";

  // Predefined chips first, then any custom tags the host added.
  const amenityChips = [
    ...AMENITY_OPTIONS,
    ...amenities.filter((item) => !AMENITY_OPTIONS.includes(item)),
  ];

  const toggleAmenity = (amenity) => {
    setAmenities((previous) =>
      previous.includes(amenity)
        ? previous.filter((item) => item !== amenity)
        : [...previous, amenity],
    );
  };

  const addCustomAmenity = () => {
    const nextAmenity = customAmenity.trim();
    if (!nextAmenity) return;

    setAmenities((previous) =>
      previous.some((item) => item.toLowerCase() === nextAmenity.toLowerCase())
        ? previous
        : [...previous, nextAmenity],
    );
    setCustomAmenity("");
  };

  /**
   * TODO (submit):
   * - Validate required fields.
   * - Send `{ title, category, hourlyRate, securityDeposit, capacity,
   *   location, imageUrl, overview, amenities }` to your studio API.
   * - Redirect to `/dashboard/listings` on success.
   *
   * The button below intentionally does nothing for now.
   */

  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-6 lg:px-8">
      {/* Subtle architectural amber glow behind the header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-2xl rounded-full bg-amber-500/10 blur-3xl dark:bg-amber-500/5"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* --- Page Header --- */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10"
        >
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back to home
          </Link>

          <p className="text-xs font-semibold tracking-[0.2em] text-amber-600 uppercase dark:text-amber-400">
            List Your Space
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Add a new studio
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Share the details of your space so creators can discover, compare,
            and book it. You can fine-tune everything later from your host
            dashboard.
          </p>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
          {/* ============================ LEFT: FORM ============================ */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <form
              id="add-studio-form"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* --- 1. Host Details (read-only, filled by auth later) --- */}
              <FormSection
                icon={User}
                title="Host details"
                description="These come from the account that owns this listing."
                action={
                  <Badge
                    variant="outline"
                    className="h-6 shrink-0 gap-1 rounded-full px-2.5 text-[10px] font-medium text-muted-foreground"
                  >
                    <Lock className="size-3" />
                    Read only
                  </Badge>
                }
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field htmlFor="studio-owner-name" label="Name">
                    <div className="relative">
                      <User className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      {/* TODO: bind readOnly value to the signed-in user's name. */}
                      <Input
                        id="studio-owner-name"
                        name="ownerName"
                        type="text"
                        readOnly
                        value=""
                        placeholder="Signed-in user name"
                        className="h-10 cursor-not-allowed bg-muted/40 pl-9 text-muted-foreground"
                      />
                    </div>
                  </Field>

                  <Field htmlFor="studio-owner-email" label="Email">
                    <div className="relative">
                      <Lock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      {/* TODO: bind readOnly value to the signed-in user's email. */}
                      <Input
                        id="studio-owner-email"
                        name="ownerEmail"
                        type="email"
                        readOnly
                        value=""
                        placeholder="Signed-in user email"
                        className="h-10 cursor-not-allowed bg-muted/40 pl-9 text-muted-foreground"
                      />
                    </div>
                  </Field>
                </div>

                <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-foreground">
                  <Sparkles className="mt-0.5 size-3 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>
                    Account details are verified automatically once
                    authentication is connected.
                  </span>
                </p>
              </FormSection>

              {/* --- 2. Studio Basics --- */}
              <FormSection
                icon={Building2}
                title="Studio basics"
                description="Name your space and describe what makes it production-ready."
              >
                <div className="space-y-4">
                  <Field
                    htmlFor="studio-title"
                    label="Title"
                    hint={`${title.length}/80`}
                  >
                    <Input
                      id="studio-title"
                      name="title"
                      type="text"
                      required
                      maxLength={80}
                      value={title}
                      onChange={(event) => setTitle(event.target.value)}
                      placeholder="Sunlit Brooklyn loft with 14ft ceilings"
                      className="h-10"
                    />
                  </Field>

                  <Field htmlFor="studio-category" label="Category">
                    <div className="relative">
                      <Tag className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <select
                        id="studio-category"
                        name="category"
                        required
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        className={cn(
                          "h-10 w-full appearance-none rounded-lg border border-input bg-transparent pr-9 pl-9 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30",
                          category
                            ? "text-foreground"
                            : "text-muted-foreground",
                        )}
                      >
                        <option value="" disabled>
                          Select a category
                        </option>
                        {CATEGORY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </Field>

                  <Field
                    htmlFor="studio-overview"
                    label="Detailed overview"
                    hint={`${overview.length}/600`}
                  >
                    <textarea
                      id="studio-overview"
                      name="overview"
                      required
                      rows={6}
                      maxLength={600}
                      value={overview}
                      onChange={(event) => setOverview(event.target.value)}
                      placeholder="Describe the light, the gear, the layout, access details, and what kind of productions the space suits best."
                      className="w-full resize-y rounded-lg border border-input bg-transparent px-3 py-2.5 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30"
                    />
                  </Field>
                </div>
              </FormSection>

              {/* --- 3. Pricing & Capacity --- */}
              <FormSection
                icon={DollarSign}
                title="Pricing & capacity"
                description="Set your hourly rate, refundable deposit, and guest limit."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field htmlFor="studio-hourly-rate" label="Hourly rate (USD)">
                    <div className="relative">
                      <DollarSign className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="studio-hourly-rate"
                        name="hourlyRate"
                        type="number"
                        inputMode="decimal"
                        required
                        min={1}
                        step="0.01"
                        value={hourlyRate}
                        onChange={(event) => setHourlyRate(event.target.value)}
                        placeholder="85"
                        className="h-10 pl-9"
                      />
                    </div>
                  </Field>

                  <Field
                    htmlFor="studio-security-deposit"
                    label="Security deposit (USD)"
                  >
                    <div className="relative">
                      <DollarSign className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="studio-security-deposit"
                        name="securityDeposit"
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="0.01"
                        value={securityDeposit}
                        onChange={(event) =>
                          setSecurityDeposit(event.target.value)
                        }
                        placeholder="250"
                        className="h-10 pl-9"
                      />
                    </div>
                  </Field>

                  <Field htmlFor="studio-capacity" label="Max capacity">
                    <div className="relative">
                      <Users className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="studio-capacity"
                        name="capacity"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        step="1"
                        value={capacity}
                        onChange={(event) => setCapacity(event.target.value)}
                        placeholder="12"
                        className="h-10 pr-16 pl-9"
                      />
                      <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[11px] font-medium text-muted-foreground">
                        guests
                      </span>
                    </div>
                  </Field>
                </div>
              </FormSection>

              {/* --- 4. Location & Media --- */}
              <FormSection
                icon={MapPin}
                title="Location & media"
                description="Where the studio sits and the hero image guests will see first."
              >
                <div className="space-y-4">
                  <Field htmlFor="studio-location" label="Location / address">
                    <div className="relative">
                      <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="studio-location"
                        name="location"
                        type="text"
                        required
                        value={location}
                        onChange={(event) => setLocation(event.target.value)}
                        placeholder="145 Greenpoint Ave, Brooklyn, NY"
                        className="h-10 pl-9"
                      />
                    </div>
                  </Field>

                  <Field
                    htmlFor="studio-image-url"
                    label="Image URL"
                    hint={
                      trimmedImageUrl && !previewImageUrl
                        ? "Must start with http(s)://"
                        : undefined
                    }
                  >
                    <div className="relative">
                      <ImageIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="studio-image-url"
                        name="imageUrl"
                        type="url"
                        value={imageUrl}
                        onChange={(event) => setImageUrl(event.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        aria-invalid={Boolean(
                          trimmedImageUrl && !previewImageUrl,
                        )}
                        className="h-10 pl-9"
                      />
                    </div>
                  </Field>

                  {/* Live hero-image preview */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/70 bg-muted">
                    <StudioImagePreview
                      src={previewImageUrl}
                      alt={title || "Studio preview"}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent"
                    />
                    <Badge
                      variant="secondary"
                      className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-zinc-950/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md"
                    >
                      {category || "Category"}
                    </Badge>
                  </div>
                </div>
              </FormSection>

              {/* --- 5. Amenities --- */}
              <FormSection
                icon={Sparkles}
                title="Amenities"
                description="Toggle everything included with the booking, or add your own."
                action={
                  <Badge
                    variant="outline"
                    className="h-6 shrink-0 rounded-full px-2.5 text-[10px] font-medium text-muted-foreground"
                  >
                    {amenities.length} selected
                  </Badge>
                }
              >
                <div className="flex flex-wrap gap-2">
                  {amenityChips.map((amenity) => {
                    const isSelected = amenities.includes(amenity);
                    const isCustom = !AMENITY_OPTIONS.includes(amenity);

                    return (
                      <button
                        key={amenity}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleAmenity(amenity)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                          isSelected
                            ? "border-amber-500/50 bg-amber-500/12 text-amber-700 shadow-xs dark:text-amber-300"
                            : "border-border bg-background text-muted-foreground hover:border-amber-500/35 hover:text-foreground",
                        )}
                      >
                        {isSelected ? (
                          isCustom ? (
                            <X className="size-3" />
                          ) : (
                            <Check className="size-3" />
                          )
                        ) : (
                          <Plus className="size-3 opacity-60" />
                        )}
                        <span>{amenity}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected amenities mirrored into FormData-compatible hidden inputs. */}
                {amenities.map((amenity) => (
                  <input
                    key={amenity}
                    type="hidden"
                    name="amenities"
                    value={amenity}
                  />
                ))}

                {/* Add a custom amenity */}
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Plus className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="studio-custom-amenity"
                      name="customAmenity"
                      type="text"
                      maxLength={40}
                      value={customAmenity}
                      onChange={(event) => setCustomAmenity(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addCustomAmenity();
                        }
                      }}
                      placeholder="Add a custom amenity (e.g. Rooftop access)"
                      className="h-10 pl-9"
                    />
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addCustomAmenity}
                    disabled={!customAmenity.trim()}
                    className="h-10 rounded-full px-5"
                  >
                    Add
                  </Button>
                </div>
              </FormSection>
            </form>
          </motion.div>

          {/* ============================ RIGHT: PREVIEW ============================ */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label="Studio listing preview"
            className="lg:sticky lg:top-24"
          >
            <Card className="gap-0 overflow-hidden rounded-2xl border border-border/75 bg-card p-0 shadow-sm ring-0">
              {/* Image */}
              <div className="relative aspect-[16/10] w-full bg-muted">
                <StudioImagePreview
                  src={previewImageUrl}
                  alt={title || "Studio preview"}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-transparent to-zinc-950/25"
                />
                <Badge
                  variant="secondary"
                  className="absolute top-3 left-3 rounded-full border border-white/20 bg-zinc-950/70 px-3 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md"
                >
                  {category || "Category"}
                </Badge>
              </div>

              <div className="p-5">
                <p className="text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Live preview
                </p>

                <h2 className="mt-1.5 line-clamp-1 text-lg font-semibold tracking-tight text-foreground">
                  {title.trim() || "Untitled studio"}
                </h2>

                <p className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span className="truncate">
                    {location.trim() || "Location not set"}
                  </span>
                </p>

                <Separator className="my-4" />

                <dl className="grid grid-cols-2 gap-x-3 gap-y-4 text-sm">
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Hourly rate
                    </dt>
                    <dd className="mt-1 flex items-baseline gap-1 font-semibold text-foreground">
                      {formatCurrency(hourlyRate)}
                      {hourlyRate && (
                        <span className="text-[11px] font-medium text-muted-foreground">
                          /hr
                        </span>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Deposit
                    </dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      {formatCurrency(securityDeposit)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Capacity
                    </dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      {capacity ? `${capacity} guests` : "—"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Amenities
                    </dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      {amenities.length || "—"}
                    </dd>
                  </div>
                </dl>

                <Separator className="my-4" />

                <div className="flex flex-wrap gap-1.5">
                  {amenities.length > 0 ? (
                    <>
                      {amenities.slice(0, 6).map((amenity) => (
                        <Badge
                          key={amenity}
                          variant="secondary"
                          className="h-6 max-w-full gap-1 rounded-full px-2.5 text-[11px] font-medium"
                        >
                          <span className="truncate">{amenity}</span>
                        </Badge>
                      ))}
                      {amenities.length > 6 && (
                        <Badge
                          variant="outline"
                          className="h-6 rounded-full px-2.5 text-[11px] font-medium text-muted-foreground"
                        >
                          +{amenities.length - 6}
                        </Badge>
                      )}
                    </>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      No amenities selected yet.
                    </p>
                  )}
                </div>

                <Separator className="my-4" />

                {/* No handler on purpose — wire this up when the studio API exists. */}
                <Button
                  type="submit"
                  form="add-studio-form"
                  className="h-10 w-full rounded-full font-semibold shadow-xs"
                >
                  Publish Studio
                </Button>

                <p className="mt-2.5 text-center text-[11px] leading-relaxed text-muted-foreground">
                  Your listing stays private until you publish it.
                </p>

                <Button
                  variant="ghost"
                  nativeButton={false}
                  render={<Link href="/" />}
                  className="mt-1 h-9 w-full rounded-full text-xs font-medium text-muted-foreground"
                >
                  Cancel
                </Button>
              </div>
            </Card>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
