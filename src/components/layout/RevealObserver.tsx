"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { EASE, REVEAL, staggerDelay } from "@/lib/reveal";

// Section reveals (Figma Motion spec 02). Server components mark elements with data-reveal="<group>"; this one component does the rest.
// Progressive enhancement: the server renders everything in its final state. After hydration, ONLY elements that are not on screen get a paused
// opacity/translateY animation (so a late or failed bundle never hides content, and nothing that is already in view is ever hidden).
// IntersectionObserver (threshold 0.15, rootMargin 0 0 -10% 0) plays each once, then cancels it; never again on scroll up.
// Elements entering in the same callback stagger 60ms in DOM order per group (staggerDelay). Reduced motion: nothing is set up, content stays visible.
// transform + opacity only, so no layout shift.
export function RevealObserver() {
  const pathname = usePathname(); // re-scan after every client navigation (the layout persists, the page does not)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const held = new Map<Element, Animation>();
    const io = new IntersectionObserver(
      (entries) => {
        const rank = new Map<string, number>();
        entries
          .filter((e) => e.intersectionRatio >= REVEAL.threshold && held.has(e.target))
          .sort((a, b) => (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .forEach((e) => {
            const group = e.target.getAttribute("data-reveal") ?? "";
            const n = rank.get(group) ?? 0;
            rank.set(group, n + 1);
            const a = held.get(e.target)!;
            held.delete(e.target);
            io.unobserve(e.target);
            a.effect?.updateTiming({ delay: staggerDelay(n) });
            a.play();
            a.finished.then(() => a.cancel(), () => {}); // back to the element's own (identical) final style; cleanup rejects with AbortError
          });
      },
      { threshold: REVEAL.threshold, rootMargin: REVEAL.rootMargin },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) {
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 && (r.width || r.height)) continue; // already above the viewport at load (hash URL, restored scroll): passed, so shown as is
      if (!r.width && !r.height) continue; // display:none (the other breakpoint's copy): never observable, so never hide it
      if (r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) continue; // on screen at load: does not animate (spec: "above the fold")
      const a = el.animate(
        [{ opacity: 0, transform: `translateY(${REVEAL.shift}px)` }, { opacity: 1, transform: "none" }],
        { duration: REVEAL.duration, easing: EASE, fill: "both" },
      );
      a.pause(); // holds the first keyframe: hidden until it is seen
      held.set(el, a);
      io.observe(el);
    }
    // Skipped past (anchor jump, End key, fast fling): IntersectionObserver never reports an element that goes from below the viewport to above it
    // without crossing, so a passive scroll sweep releases those to their final state. Scrolling back up then never reveals what was passed.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      for (const [el, a] of held) {
        if (el.getBoundingClientRect().bottom >= 0) continue;
        a.cancel();
        held.delete(el);
        io.unobserve(el);
      }
    };
    const onScroll = () => (raf ||= requestAnimationFrame(sweep));
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
      held.forEach((a) => a.cancel());
    };
  }, [pathname]);
  return null;
}
