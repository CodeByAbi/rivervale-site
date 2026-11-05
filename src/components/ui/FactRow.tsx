import { cx } from "@/lib/cx";

// Figma: FactRow (7:208).
// "row": desktop = cells in a row with hairline dividers, mobile = stacked label/value rows.
// "list": always stacked, hairline above each row, 26px values (Plan your stay).
type Fact = { label: string; value: string };

// TODO(refactor): Figma sets the first two values at 40px and the longer two at 28px by hand. Length heuristic stands in for that.
const long = (v: string) => v.length > 12;

export function FactRow({ facts, variant = "row", className, reveal }: { facts: readonly Fact[]; variant?: "row" | "list"; className?: string; reveal?: string }) {
  if (variant === "list")
    return (
      <dl className={cx("flex flex-col", className)}>
        {facts.map((f) => (
          <div key={f.label} data-reveal={reveal} className="flex items-center justify-between gap-4 border-t border-hairline py-4">
            <dt className="text-label uppercase text-stone">{f.label}</dt>
            <dd className="font-display text-h4">{f.value}</dd>
          </div>
        ))}
      </dl>
    );
  return (
    <dl className={cx("flex flex-col border-y border-hairline md:flex-row", className)}>
      {facts.map((f) => (
        <div
          key={f.label}
          data-reveal={reveal}
          className="flex items-center justify-between gap-4 border-t border-hairline py-5 first:border-t-0 md:flex-1 md:flex-col md:items-start md:justify-start md:gap-3 md:border-t-0 md:border-l md:px-6 md:py-8 md:first:border-l-0 md:first:pl-0"
        >
          <dt className="text-label uppercase text-stone">{f.label}</dt>
          <dd className={cx("font-display text-h3 md:text-fact", long(f.value) && "md:text-[28px] md:leading-[1.15]")}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
