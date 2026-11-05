import { Photo } from "@/components/ui/Photo";
import { site } from "@/content/site";

// Figma: Home Intro (7:485 / 7:656). Desktop: copy left (760) + 424x530 photo bottom-aligned. Mobile: text first, then a 350x300 photo.
// Two-column starts at xl; 768-1199 stacks (no tablet frame in Figma).
export function Intro() {
  const i = site.intro;
  return (
    <section id="house" className="bg-paper py-20 text-ink md:py-40">
      <div className="shell flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between xl:gap-16">
        <div data-reveal="intro" className="flex flex-col gap-6 md:gap-8 xl:max-w-[760px] xl:flex-1">
          <p className="text-label uppercase text-brass-text">{i.eyebrow}</p>
          <h2 className="font-display text-h2-m md:text-h2">{i.title}</h2>
          <div className="flex max-w-[560px] flex-col gap-6 text-body-m text-stone md:gap-5 md:text-body">
            {i.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {/* TODO(refactor): two Photos (one per crop) because the crop box differs by breakpoint; the hidden one never loads (lazy + display:none). */}
        <Photo id={i.image} crop={i.cropMobile} aspect="7 / 6" sizes="(min-width:768px) 688px, 350px" className="xl:hidden" reveal="intro" />
        <Photo id={i.image} crop={i.crop} aspect="4 / 5" sizes="424px" className="hidden xl:block xl:w-[424px] xl:shrink-0" reveal="intro" />
      </div>
    </section>
  );
}
