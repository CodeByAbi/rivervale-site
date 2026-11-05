import { Cta } from "@/components/home/Cta";
import { Facilities } from "@/components/home/Facilities";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { PlanYourStay } from "@/components/home/PlanYourStay";
import { Rooms } from "@/components/home/Rooms";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";

export default function Home() {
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
      <Footer />
    </>
  );
}
