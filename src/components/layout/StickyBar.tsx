"use client";

import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { useHeroPassed } from "@/lib/useHeroPassed";

// Figma 27:2004: full-width "Message us" on paper with a hairline top, mobile only. Slides up 0.5s once the hero has left the viewport.
// The caller renders it only when WhatsApp exists (actions().stickyBar). The open menu and the lightbox are modal <dialog>s in the
// top layer, so they cover the bar without any extra "hide when" wiring. Bottom padding = max(12px, safe-area inset).
export function StickyBar({ label, href }: { label: string; href: string }) {
  const passed = useHeroPassed(0);
  return (
    <div
      inert={!passed}
      className={cx(
        "fixed inset-x-0 bottom-0 z-20 border-t border-hairline bg-paper px-5 pt-3 transition-transform duration-500 ease-out-expo motion-reduce:transition-none md:hidden",
        passed ? "translate-y-0" : "translate-y-full",
      )}
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      <Button href={href} full>
        {label}
      </Button>
    </div>
  );
}
