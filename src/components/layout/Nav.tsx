import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { actions, site } from "@/content/site";
import { cx } from "@/lib/cx";

// Figma: Nav (7:325). 88px desktop / 64px mobile. "overImage" = transparent, paper text, sits on top of the hero.
// Contact button only renders when there is something to contact (actions().navContact).
// TODO(refactor): Phase 3 turns this into the sticky nav (solid after the hero) and wires the mobile Menu sheet. Until then the Menu button is inert.
export function Nav({ tone = "light" }: { tone?: "light" | "overImage" }) {
  const over = tone === "overImage";
  const a = actions();
  const [first, ...rest] = site.name.split(" ");
  return (
    <header
      className={cx(
        "z-30 w-full",
        over ? "absolute inset-x-0 top-0 text-paper" : "border-b border-hairline bg-paper text-ink",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-8 md:h-22">
        <Link href="/" aria-label={`${site.name}, home`} className="flex items-baseline gap-2 font-display text-wordmark-m md:text-wordmark">
          <span>{first}</span>
          <em className={over ? "" : "text-stone"}>{rest.join(" ")}</em>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {site.nav.links.map((l) => (
            <Link key={l.label} href={l.href} className="text-nav">
              {l.label}
            </Link>
          ))}
          {a.navContact && a.contactHref && (
            <Button variant="secondary" tone={over ? "dark" : "light"} href={a.contactHref}>
              {site.nav.contact}
            </Button>
          )}
        </nav>
        <button type="button" aria-disabled="true" className="text-btn md:hidden">
          {site.nav.menu}
        </button>
      </div>
    </header>
  );
}
