import { notFound } from "next/navigation";

/*
 * Catch-all for unknown paths under a locale (e.g. /en/unknown).
 * Triggers app/[locale]/not-found.tsx so the 404 keeps the
 * localized layout, fonts and translations.
 */
export default function CatchAllPage() {
    notFound();
}
