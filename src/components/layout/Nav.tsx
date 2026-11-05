import { actions, contactLinks, rooms, site, ui } from "@/content/site";
import { NavBar } from "./NavBar";

// Server side of the nav: turns site.ts into plain props (what exists, what is null) so the client bar and menu hold no content logic.
// Mobile menu items follow Figma: Home, the five rooms, then Plan your stay (Figma's "Stay details" + "Location", merged like the nav link).
export function Nav({ tone = "light" }: { tone?: "light" | "overImage" }) {
  const a = actions();
  const n = site.nav;
  const plan = n.links.find((l) => l.href === "/#plan");
  const [first, ...rest] = site.name.split(" ");
  return (
    <NavBar
      tone={tone}
      solidOffset={ui.nav.navHeight}
      name={[first, rest.join(" ")]}
      links={n.links}
      contact={a.navContact && a.contactHref ? { label: n.contact, href: a.contactHref } : null}
      menu={{
        name: [first, rest.join(" ")],
        open: n.menu,
        close: n.menuClose,
        items: [{ label: n.menuHome, href: "/" }, ...rooms.map((r) => ({ label: r.title, href: `/rooms/${r.slug}` })), ...(plan ? [plan] : [])],
        actions: [...contactLinks().map((c) => ({ label: c.label, href: c.href })), ...(a.airbnb ? [a.airbnb] : [])],
      }}
    />
  );
}
