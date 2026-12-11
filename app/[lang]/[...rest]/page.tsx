import { notFound } from "next/navigation";

/**
 * Catches any URL under a locale that no other route matches, so it gets the
 * site's own not-found page (with header, footer and language) instead of the
 * bare default one.
 */
export default function CatchAll() {
  notFound();
}
