import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

// Figma section frames: 160px top/bottom desktop, 80px mobile; 60/40/20 side gutters via `shell`.
// `flush` drops the top padding: Figma's Rooms frame starts at 0 because the section above already pads its bottom.
const tones = { paper: "bg-paper text-ink", sand: "bg-sand text-ink", ink: "bg-ink text-paper" } as const;

type Props = { id?: string; tone?: keyof typeof tones; flush?: boolean; className?: string; innerClassName?: string; children: ReactNode; "aria-label"?: string };

export function Section({ id, tone = "paper", flush, className, innerClassName, children, ...rest }: Props) {
  return (
    <section id={id} className={cx(tones[tone], flush ? "pb-20 md:pb-40" : "py-20 md:py-40", className)} {...rest}>
      <div className={cx("shell", innerClassName)}>{children}</div>
    </section>
  );
}
