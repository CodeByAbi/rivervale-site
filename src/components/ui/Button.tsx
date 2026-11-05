import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cx } from "@/lib/cx";

// Figma: Button (7:164). Style x Tone x State. Hover is CSS, so this stays a server component.
// Not clickable (no href, `disabled`, or `pending`) => aria-disabled span, never a dead link.
type Props = {
  variant?: "primary" | "secondary";
  tone?: "light" | "dark";
  href?: string | null;
  onClick?: MouseEventHandler<HTMLButtonElement>; // renders a real <button> (client callers only), e.g. "Show map"
  disabled?: boolean;
  pending?: boolean; // dashed outline; caller passes the label + note as children
  full?: boolean; // full-width (mobile stacks)
  className?: string;
  children: ReactNode;
};

const base =
  "inline-flex h-[52px] items-center justify-center gap-2.5 rounded-image px-7 text-btn transition-colors duration-500 ease-out-expo";

const live = {
  "primary-light": "bg-ink text-paper hover:bg-brass hover:text-ink",
  "primary-dark": "bg-paper text-ink hover:bg-brass hover:text-ink",
  "secondary-light": "border border-ink text-ink hover:bg-ink hover:text-paper",
  "secondary-dark": "border border-paper text-paper hover:bg-paper hover:text-ink",
} as const;

// TODO(refactor): Figma's dark disabled/pending fills are black at 12-75% alpha, which vanishes on ink. Used paper alpha instead.
const inert = {
  light: { disabled: "bg-sand text-ink/60", pending: "border border-dashed border-stone text-ink" },
  dark: { disabled: "bg-paper/12 text-paper/60", pending: "border border-dashed border-paper text-paper/75" },
} as const;

export function Button({ variant = "primary", tone = "light", href, onClick, disabled, pending, full, className, children }: Props) {
  const width = full && "w-full";
  if (onClick && !disabled && !pending)
    return (
      <button type="button" onClick={onClick} className={cx(base, live[`${variant}-${tone}`], width, className)}>
        {children}
      </button>
    );
  if (pending || disabled || !href) {
    return (
      <span aria-disabled="true" className={cx(base, inert[tone][pending ? "pending" : "disabled"], width, className)}>
        {children}
      </span>
    );
  }
  const cls = cx(base, live[`${variant}-${tone}`], width, className);
  if (/^https?:/.test(href))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  if (/^(mailto|tel):/.test(href))
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
