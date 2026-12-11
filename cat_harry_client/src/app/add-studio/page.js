/**
 * add-studio/page.js
 * ------------------
 * Host listing page (`/add-studio`).
 *
 * Kept as a Server Component so it can export route metadata; the interactive
 * form lives in `src/components/studio/AddStudioForm.jsx`.
 */

import { AddStudioForm } from "@/components/studio/AddStudioForm";

export const metadata = {
  title: "Add a New Studio — StudioSpace",
  description:
    "List your photo studio, film stage, podcast lounge, music suite, or workshop on StudioSpace.",
};

export default function AddStudioPage() {
  return <AddStudioForm />;
}
