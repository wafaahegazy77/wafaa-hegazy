import type { ReactNode } from "react";

/*
 * Root layout.
 *
 * The real <html>/<body> live in app/[locale]/layout.tsx.
 * This pass-through layout is required so that app/not-found.tsx
 * (rendered outside any locale) has a root layout to attach to.
 */
export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return children;
}
