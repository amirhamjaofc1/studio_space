/**
 * page.js
 * -------
 * StudioSpace Home Page (Server Component).
 *
 * Fetches up to 6 featured studios dynamically from MongoDB via
 * `getFeaturedStudios()` (automatically falling back to 6 dummy studios
 * when `MONGODB_URI` is unset), and renders all 5 home page sections:
 * 1. Banner / Hero Slider (`HeroSlider`)
 * 2. Featured Studios (`FeaturedStudios`)
 * 3. Browse by Studio Categories (`StudioCategories`)
 * 4. How Booking Works (`HowBookingWorks`)
 * 5. Host Guarantee & Creator Support (`HostGuarantee`)
 */

import { FeaturedStudios } from "@/components/home/FeaturedStudios";
import { HeroSlider } from "@/components/home/HeroSlider";
import { HostGuarantee } from "@/components/home/HostGuarantee";
import { HowBookingWorks } from "@/components/home/HowBookingWorks";
import { StudioCategories } from "@/components/home/StudioCategories";
import { getFeaturedStudios } from "@/lib/studios";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { studios } = await getFeaturedStudios();

  return (
    <div className="flex flex-col">
      <HeroSlider />
      <FeaturedStudios studios={studios} />
      <StudioCategories />
      <HowBookingWorks />
      <HostGuarantee />
    </div>
  );
}
