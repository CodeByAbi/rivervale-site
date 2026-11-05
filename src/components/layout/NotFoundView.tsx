import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { actions, site } from "@/content/site";

// Figma Utility 7:1593: copy left (760) vertically centred against a 424x530 hallway photo right. Stacked below xl (no mobile frame in Figma).
// Owner decision: the title is neutral ("This page doesn't exist.") for any unknown URL; Figma's "This room doesn't exist." is only for a bad room URL.
export function NotFoundView({ variant = "page" }: { variant?: "page" | "room" }) {
  const n = site.notFound;
  const a = actions();
  return (
    <>
      <Nav />
      <main className="shell flex flex-col gap-10 pt-12 pb-20 md:pt-16 md:pb-32 xl:flex-row xl:items-center xl:justify-between xl:gap-[136px] xl:pt-24 xl:pb-40">
        <div className="flex max-w-[760px] flex-col gap-5 md:gap-7">
          <p className="text-label uppercase text-brass-text">{n.eyebrow}</p>
          <h1 className="font-display text-h2-m md:text-h2">{variant === "room" ? n.roomTitle : n.title}</h1>
          <p className="max-w-[560px] text-body-m text-stone md:text-body-lg">{n.body}</p>
          <div className="flex flex-col gap-3 pt-2 md:flex-row md:pt-3">
            <Button href={a.secondary.href} className="w-full md:w-auto">
              {n.rooms}
            </Button>
            <Button variant="secondary" href="/" className="w-full md:w-auto">
              {n.home}
            </Button>
          </div>
        </div>
        <Photo id={n.image} sizes="(min-width:1200px) 424px, 100vw" aspect="4 / 5" className="w-full max-md:max-w-none md:max-w-[424px] xl:shrink-0" />
      </main>
      <Footer />
    </>
  );
}
