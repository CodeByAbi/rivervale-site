"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

// Click-to-load map (privacy: no third-party request until the visitor asks). Frame 752x520 desktop, 350x300 mobile.
// Suburb-level only: the embed has no marker. frame-src in next.config.ts allows only openstreetmap.org.
export function MapFrame({ reveal }: { reveal?: string }) {
  const [loaded, setLoaded] = useState(false);
  const m = site.planYourStay.map;
  return (
    <div data-reveal={reveal} className="relative flex h-[300px] flex-col items-center justify-center gap-3.5 overflow-hidden rounded-image border border-hairline bg-sand md:h-[520px]">
      {loaded ? (
        <iframe
          src={m.embed}
          title={m.iframeTitle}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="block h-full w-full border-0"
        />
      ) : (
        <>
          <p className="font-display text-h2-m text-ink md:text-h2">{m.title}</p>
          <Button variant="secondary" onClick={() => setLoaded(true)}>
            {m.buttonDesktop}
          </Button>
          <p className="text-caption text-stone">
            <span className="touch:hidden">{m.note}</span>
            <span className="hidden touch:inline">{m.noteTouch}</span>
          </p>
        </>
      )}
    </div>
  );
}
