import { ViewTransition } from "react";

/**
 * Wraps a page's content so navigating between pages crossfades (site-motion 11).
 * It belongs in each page.tsx, not the layout: layouts persist, so enter and exit never fire there.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
