"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { useHeroPassed } from "@/lib/useHeroPassed";
import { MobileMenu, type MenuProps } from "./MobileMenu";

// Figma: Nav (7:325) + "Nav — solid state" (27:2008).
// overImage (Home): transparent with paper text over the hero; once the hero is passed, a 0.5s fade to the paper state with a hairline. Never hides on scroll.
// light (every other page): paper state always. Desktop nav is sticky/fixed; the mobile bar scrolls with the page (only the desktop nav is specified as sticky).
// TODO(refactor): the 88px lives in three places: ui.nav.navHeight (passed in as `solidOffset`), the `md:h-22` class below, and `scroll-padding-top` in globals.css.
type Props = {
  tone: "light" | "overImage";
  solidOffset: number; // px: nav turns solid when the hero's bottom edge reaches the nav's bottom edge
  name: [string, string];
  links: readonly { label: string; href: string }[];
  contact: { label: string; href: string } | null; // null => no Contact button (nothing to contact)
  menu: MenuProps;
};

export function NavBar({ tone, solidOffset, name, links, contact, menu }: Props) {
  const passed = useHeroPassed(solidOffset);
  const over = tone === "overImage";
  const solid = !over || passed;
  return (
    <header
      className={cx(
        "z-30 h-16 w-full border-b transition-colors duration-500 ease-out-expo md:h-22",
        over ? "absolute inset-x-0 top-0 md:fixed" : "md:sticky md:top-0",
        solid ? "border-hairline bg-paper text-ink" : "border-transparent text-paper",
      )}
    >
      <div className="shell flex h-full items-center justify-between gap-8">
        <Link href="/" aria-label={`${name.join(" ")}, home`} className="-my-3 flex items-baseline gap-2 py-3 font-display text-wordmark-m md:text-wordmark">
          <span>{name[0]}</span>
          <em className={cx("transition-colors duration-500 ease-out-expo", solid && "text-stone")}>{name[1]}</em>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="-my-4 py-4 text-nav">
              {l.label}
            </Link>
          ))}
          {contact && (
            <Button variant="secondary" tone={solid ? "light" : "dark"} href={contact.href}>
              {contact.label}
            </Button>
          )}
        </nav>
        <MobileMenu {...menu} />
      </div>
    </header>
  );
}
