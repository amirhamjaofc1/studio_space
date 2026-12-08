/**
 * mongodb.js
 * ----------
 * Reusable MongoDB connection helper for Next.js Server Components & Route Handlers.
 *
 * Why cache the client on `globalThis`?
 * In Next.js development mode, Hot Module Replacement (HMR) reloads modules on
 * every file save. Caching the `MongoClient` promise on `globalThis` prevents
 * opening dozens of duplicate database connections during development.
 *
 * Behavior when `MONGODB_URI` is unset:
 * Returns `null` so callers (like `getFeaturedStudios`) can gracefully fall back
 * to dummy data without crashing the app or build.
 */

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "studiospace";

let clientPromise = null;

if (uri) {
  if (process.env.NODE_ENV === "development") {
    if (!globalThis._mongoClientPromise) {
      const client = new MongoClient(uri);
      globalThis._mongoClientPromise = client.connect();
    }
    clientPromise = globalThis._mongoClientPromise;
  } else {
    const client = new MongoClient(uri);
    clientPromise = client.connect();
  }
}

/**
 * Returns the connected MongoDB `Db` instance, or `null` if `MONGODB_URI`
 * is not configured yet.
 */
export async function getDatabase() {
  if (!clientPromise) {
    return null;
  }

  const client = await clientPromise;
  return client.db(dbName);
}
