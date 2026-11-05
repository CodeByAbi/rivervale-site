import { FactRow } from "@/components/ui/FactRow";
import { site } from "@/content/site";
import { MapFrame } from "./MapFrame";

// Figma: Plan your stay (27:1952 / 27:1974). Desktop: heading + body + 4 fact rows left (472), click-to-load map right (752x520), vertically centred.
// Stacked below 1200 (no tablet frame in Figma).
export function PlanYourStay() {
  const p = site.planYourStay;
  return (
    <section id="plan" aria-labelledby="plan-title" className="bg-paper py-20 text-ink md:py-40">
      <div className="shell flex flex-col gap-8 xl:grid xl:grid-cols-[472px_1fr] xl:items-center xl:gap-24">
        <div className="flex flex-col gap-6 md:gap-10">
          <h2 id="plan-title" data-reveal="plan-head" className="font-display text-h2-m md:text-h2">
            {p.title}
          </h2>
          <p data-reveal="plan-head" className="text-body-m text-stone md:text-body">{p.body}</p>
          <FactRow facts={p.facts} variant="list" className="md:-mt-0" reveal="plan-facts" />
        </div>
        <MapFrame reveal="plan-map" />
      </div>
    </section>
  );
}
