/**
 * studios.js
 * ----------
 * Server-side data access helpers for StudioSpace studio listings.
 *
 * `getFeaturedStudios()` connects to MongoDB (when `MONGODB_URI` is configured)
 * and fetches the top 6 studio spaces using `.limit(6)`. When `MONGODB_URI` is
 * unset (or if the `studios` collection is empty), it returns 6 curated dummy
 * studio records so the Home page works immediately.
 */

import { getDatabase } from "@/lib/mongodb";

export const DUMMY_FEATURED_STUDIOS = [
  {
    _id: "studio-1",
    slug: "mercer-daylight-loft",
    title: "Mercer Daylight Loft",
    category: "Photo Studios",
    categorySlug: "photo-studios",
    hourlyRate: 185,
    rating: 4.96,
    reviewCount: 128,
    location: "SoHo, New York",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "studio-2",
    slug: "stage-04-cyclorama",
    title: "Stage 04 Cyclorama",
    category: "Sound Stages",
    categorySlug: "sound-stages",
    hourlyRate: 240,
    rating: 4.92,
    reviewCount: 94,
    location: "Arts District, Los Angeles",
    imageUrl:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "studio-3",
    slug: "noir-acoustic-suite",
    title: "Noir Acoustic Suite",
    category: "Podcast Rooms",
    categorySlug: "podcast-rooms",
    hourlyRate: 95,
    rating: 4.89,
    reviewCount: 76,
    location: "Shoreditch, London",
    imageUrl:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "studio-4",
    slug: "analog-tape-music-room",
    title: "Analog Tape Music Room",
    category: "Music Suites",
    categorySlug: "music-suites",
    hourlyRate: 145,
    rating: 4.95,
    reviewCount: 63,
    location: "Williamsburg, Brooklyn",
    imageUrl:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "studio-5",
    slug: "atelier-concrete-workshop",
    title: "Atelier Concrete Workshop",
    category: "Art Workshops",
    categorySlug: "art-workshops",
    hourlyRate: 115,
    rating: 4.87,
    reviewCount: 52,
    location: "River North, Chicago",
    imageUrl:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    _id: "studio-6",
    slug: "solstice-penthouse-studio",
    title: "Solstice Penthouse Studio",
    category: "Photo Studios",
    categorySlug: "photo-studios",
    hourlyRate: 210,
    rating: 4.98,
    reviewCount: 141,
    location: "Venice Beach, California",
    imageUrl:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
];

/**
 * Fetches up to 6 featured studios from MongoDB (`studios` collection),
 * sorted by highest rating and newest creation date.
 * Falls back to `DUMMY_FEATURED_STUDIOS` if `MONGODB_URI` is unset or unreachable.
 */
export async function getFeaturedStudios() {
  try {
    const db = await getDatabase();
    if (!db) {
      return { studios: DUMMY_FEATURED_STUDIOS, source: "dummy" };
    }

    const docs = await db
      .collection("studios")
      .find({})
      .sort({ rating: -1, createdAt: -1 })
      .limit(6)
      .toArray();

    if (!docs.length) {
      return { studios: DUMMY_FEATURED_STUDIOS, source: "dummy" };
    }

    // Convert MongoDB ObjectId to plain string so Server Components can pass
    // serialized props cleanly to Client Components if needed.
    const serialized = docs.map((doc) => ({
      ...doc,
      _id: doc._id.toString(),
    }));

    return { studios: serialized, source: "mongodb" };
  } catch (error) {
    console.warn(
      "[StudioSpace] MongoDB fetch failed, falling back to dummy studios:",
      error.message,
    );
    return { studios: DUMMY_FEATURED_STUDIOS, source: "dummy" };
  }
}
