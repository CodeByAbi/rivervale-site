import { useEffect, useState } from "react";

// True once the hero (the element marked `data-hero`) has scrolled out of view, minus `offset` px at the top.
// Nav uses offset = nav height so it turns solid when the hero's bottom edge reaches the nav's bottom edge (Figma: scrollY > hero height - 88).
// The sticky mobile bar uses offset 0 ("after the hero leaves the viewport"). Pages without a hero never flip it.
// IntersectionObserver instead of a scroll listener: one callback per crossing, nothing on every scroll event.
export function useHeroPassed(offset = 0) {
  const [passed, setPassed] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPassed(!e.isIntersecting), { rootMargin: `-${offset}px 0px 0px 0px`, threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, [offset]);
  return passed;
}
