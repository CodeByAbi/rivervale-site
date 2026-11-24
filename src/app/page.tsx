import { Facilities } from "@/components/home/Facilities";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { PlanYourStay } from "@/components/home/PlanYourStay";
import { Rooms } from "@/components/home/Rooms";
import { SearchCard } from "@/components/Hostex";
import { Cta } from "@/components/layout/Cta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { StickyBar } from "@/components/layout/StickyBar";
import { actions } from "@/content/site";

export default function Home() {
  const a = actions();
  return (
    <>
      <Nav tone="overImage" />
      <main>
        <Hero />
        {/* Search sits outside the hero: its animated (transform) ancestors would clip the widget's date and guest dropdowns. */}
        <section aria-label="Check availability" className="relative z-10 bg-paper pt-10 md:pt-16">
          <div className="shell">
            <SearchCard />
          </div>
        </section>
        <Intro />
        <Rooms />
        <Facilities />
        <PlanYourStay />
        <Cta />
      </main>
      <Footer reserveBar={a.stickyBar} />
      {a.stickyBar && a.primary && <StickyBar label={a.primary.label} href={a.primary.href} />}
    </>
  );
}
