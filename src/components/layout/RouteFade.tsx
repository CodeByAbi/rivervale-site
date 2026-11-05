"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

// Route fade (Figma Motion spec: "opacity fade 0.5s out → in. No slide transitions."). Keyed by pathname so EVERY page change fires, including
// /rooms/room-1 -> /rooms/room-2 (a template would not remount there: the root segment is the same). Hash-only jumps keep the pathname, so no fade.
// Classes are defined in globals.css (route-in / route-out). Browsers without the View Transitions API swap instantly.
export function RouteFade({ children }: { children: ReactNode }) {
  return (
    <ViewTransition key={usePathname()} enter="route-in" exit="route-out" default="none">
      {children}
    </ViewTransition>
  );
}
