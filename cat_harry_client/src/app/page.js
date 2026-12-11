/**
 * page.js
 * -------
 * StudioSpace Home Page (Server Component).
 *
 * Renders the home page sections. Featured studio data will be added when a
 * new data source is configured.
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
export default function Home() {
  const featuredStudios = [];

  return (
    <div className="flex flex-col">
      <HeroSlider />
      {featuredStudios.length > 0 && (
        <FeaturedStudios studios={featuredStudios} />
      )}
      <StudioCategories />
      <HowBookingWorks />
      <HostGuarantee />
    </div>
  );
}
