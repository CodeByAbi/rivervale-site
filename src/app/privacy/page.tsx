import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.privacy.title };

// Figma Utility 7:1534: title left (312), article right (640 max, ~65ch), sections divided by hairlines. Stacked below xl
// (Figma has no mobile or tablet frame for this page; single column is the stand-in).
// Copy is Figma's draft and still needs owner/legal review (CONTENT_TODO.md). It is a normal sentence list, so no sections render empty.
export default function PrivacyPage() {
  const p = site.privacy;
  return (
    <>
      <Nav />
      <main className="shell flex flex-col gap-10 pt-12 pb-20 md:pt-16 md:pb-32 xl:flex-row xl:gap-[136px] xl:pt-24 xl:pb-40">
        <h1 className="font-display text-h1-m md:text-[88px] md:leading-[0.95] md:tracking-[-0.02em] xl:w-[312px] xl:shrink-0">{p.title}</h1>
        <div className="flex max-w-[640px] flex-col gap-10">
          {p.sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-3 border-t border-hairline pt-6">
              <h2 className="font-display text-h4-m md:text-h3">{s.title}</h2>
              <p className="text-body-m text-stone md:text-body">{s.body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
