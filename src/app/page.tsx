import { Facilities } from "@/components/home/Facilities";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { PlanYourStay } from "@/components/home/PlanYourStay";
import { Rooms } from "@/components/home/Rooms";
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
