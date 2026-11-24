import type { Metadata } from "next";
import { SearchCard, SearchResultWidget } from "@/components/Hostex";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Button } from "@/components/ui/Button";
import { contactLinks, site } from "@/content/site";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: false } };

// Static page; the Hostex widgets read the query string client-side, so direct loads and refreshes work with no rewrite.
export default function SearchPage() {
  const s = site.search;
  const contact = contactLinks()[0]; // null contacts => no button, never a dead one
  return (
    <>
      <Nav />
      <main className="shell flex flex-col gap-10 pt-12 pb-20 md:gap-14 md:pt-16 md:pb-32">
        <h1 className="font-display text-h1-m text-balance md:text-h1-t">Find your dates</h1>
        <SearchCard />
        <SearchResultWidget />
        <div className="flex flex-col gap-4 border-t border-hairline pt-6 md:flex-row md:items-center md:justify-between md:gap-6">
          <p className="max-w-[640px] text-body-m text-stone md:text-body">
            <noscript>{s.noscript} </noscript>
            {s.fallback}
          </p>
          <div className="flex flex-col gap-3 md:flex-row">
            <Button variant="secondary" href="/#rooms" className="max-md:w-full">
              {s.rooms}
            </Button>
            {contact && (
              <Button variant="secondary" href={contact.href} className="max-md:w-full">
                {contact.label}
              </Button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
