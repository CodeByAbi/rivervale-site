// Section reveal numbers (Figma Motion spec 02). Kept apart from the component so check:actions can assert the stagger rule.
export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
export const REVEAL = { duration: 800, shift: 24, step: 60, maxRank: 5, threshold: 0.15, rootMargin: "0px 0px -10% 0px" } as const;

// Items entering together are staggered 60ms in DOM order; the 7th and later share the 6th's delay ("max 6 staggered, rest appear with the 6th").
export const staggerDelay = (rank: number) => Math.min(rank, REVEAL.maxRank) * REVEAL.step;
