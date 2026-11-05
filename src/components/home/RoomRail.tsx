"use client";

import { Children, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import { ui } from "@/content/site";

// Mobile room rail (ui.roomRail): scroll-snap, next tile peeks, dots + "n / N" underneath. Children are the already-sized tiles.
// Dots change width instantly: Motion spec bans animating width, only the colour fades.
// Position comes from scrollLeft, no IntersectionObserver: one setState per tile change.
export function RoomRail({ children, label }: { children: ReactNode; label: string }) {
  const count = Children.count(children);
  const [active, setActive] = useState(0);
  const last = useRef(0);
  const { tileWidth, gap } = ui.roomRail;

  function onScroll(e: React.UIEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    // Pinned at the right edge => last tile, even though its snap point can never reach the left edge.
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    const i = atEnd ? count - 1 : Math.round(el.scrollLeft / (tileWidth + gap));
    if (i !== last.current) {
      last.current = i;
      setActive(i);
    }
  }

  return (
    <div>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-8 flex items-center gap-2 px-5" aria-hidden="true">
        <div className="flex items-center gap-2">
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={cx("h-1 rounded-full transition-colors duration-500 ease-out-expo", i === active ? "w-6 bg-ink" : "w-2 bg-hairline")}
            />
          ))}
        </div>
        <span className="text-caption text-stone">
          {active + 1} / {count}
        </span>
      </div>
    </div>
  );
}
