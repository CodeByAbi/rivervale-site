import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cta } from "@/components/layout/Cta";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { RoomGallery } from "@/components/room/RoomGallery";
import { RoomHeader } from "@/components/room/RoomHeader";
import { RoomPager } from "@/components/room/RoomPager";
import { FactRow } from "@/components/ui/FactRow";
import { getRoom, roomFacts, roomNeighbours, rooms } from "@/content/site";

// Five static pages from site.ts. Any other slug renders on demand and calls notFound(), which shows this segment's own not-found.tsx
// (Figma's "This room doesn't exist."). dynamicParams = false would skip it and fall through to the generic 404.
export const generateStaticParams = () => rooms.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }: PageProps<"/rooms/[slug]">): Promise<Metadata> {
  const room = getRoom((await params).slug);
  return room ? { title: room.title, description: room.description } : {};
}

export default async function RoomPage({ params }: PageProps<"/rooms/[slug]">) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();
  const { prev, next } = roomNeighbours(slug);
  return (
    <>
      <Nav />
      <main>
        <RoomHeader room={room} />
        <section aria-label="Stay facts" className="pb-12 md:pb-24">
          <div className="shell">
            <FactRow facts={roomFacts(room)} reveal="facts" />
          </div>
        </section>
        <RoomGallery room={room} />
        <RoomPager prev={prev} next={next} />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
// No sticky bar here: Figma specifies it "after the hero", and room pages have no hero.
