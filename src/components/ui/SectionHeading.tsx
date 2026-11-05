import { cx } from "@/lib/cx";

// Figma: SectionHeading (7:181). Size switches by breakpoint instead of a prop. Body is optional.
type Props = {
  id?: string; // on the heading element, for aria-labelledby
  eyebrow?: string;
  title: string;
  body?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, body, tone = "light", as: H = "h2", className }: Props) {
  const dark = tone === "dark";
  return (
    <div className={cx("flex flex-col gap-4 md:gap-6", className)}>
      {eyebrow && <p className={cx("text-label uppercase", dark ? "text-brass" : "text-brass-text")}>{eyebrow}</p>}
      <H id={id} className={cx("font-display text-h2-m md:text-h2", dark ? "text-paper" : "text-ink")}>{title}</H>
      {body && <p className={cx("max-w-[620px] text-body-m md:text-body-lg", dark ? "text-paper" : "text-stone")}>{body}</p>}
    </div>
  );
}
