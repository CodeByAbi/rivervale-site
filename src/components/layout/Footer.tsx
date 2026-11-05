import Link from "next/link";
import { contactLinks, rooms, site } from "@/content/site";

// Figma: Footer (7:406). Ink, hairline-on-ink divider. Mobile drops the Stay column.
// The Contact column lists only what exists and is dropped when empty (Figma "Empty contacts state").
const col = "flex flex-col gap-3";
const head = "text-label uppercase text-brass";
const item = "text-caption py-3 -my-3"; // 44px hit area without moving the layout

export function Footer({ reserveBar }: { reserveBar?: boolean }) {
  const contacts = contactLinks();
  const f = site.footer;
  return (
    <footer className="bg-ink text-paper">
      {/* reserveBar: the fixed mobile bar (77px) would otherwise cover the last footer row at the end of the page */}
      <div className={`shell flex flex-col gap-10 pt-14 md:gap-16 md:pt-24 md:pb-12 ${reserveBar ? "pb-28" : "pb-10"}`}>
        <div className="flex flex-col gap-10 xl:flex-row xl:justify-between xl:gap-12">
          <div className="flex flex-col gap-3">
            <p className="font-display text-h2-m md:text-brand">{site.name}</p>
            <p className="text-caption">{f.tagline}</p>
          </div>
          <div className="flex gap-10 md:gap-20">
            <nav aria-label={f.roomsLabel} className={col}>
              <p className={head}>{f.roomsLabel}</p>
              {rooms.map((r) => (
                <Link key={r.slug} href={`/rooms/${r.slug}`} className={item}>
                  {r.title}
                </Link>
              ))}
            </nav>
            <nav aria-label={f.stayLabel} className={`${col} hidden md:flex`}>
              <p className={head}>{f.stayLabel}</p>
              {f.stay.map((s) => (
                <Link key={s.label} href={s.href} className={item}>
                  {s.label}
                </Link>
              ))}
            </nav>
            {contacts.length > 0 && (
              <nav aria-label={f.contactLabel} className={col}>
                <p className={head}>{f.contactLabel}</p>
                {contacts.map((c) => (
                  <a key={c.key} href={c.href} className={item} {...(c.key === "whatsapp" ? { target: "_blank", rel: "noopener noreferrer" } : null)}>
                    {c.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-hairline-on-ink pt-6 md:flex-row md:justify-between md:gap-6">
          <p className="text-caption">© {site.name}</p>
          <Link href="/privacy" className="text-caption py-3 -my-3 self-start">
            {f.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
