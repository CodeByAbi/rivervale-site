"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/Button";
import { lockScroll } from "@/lib/scrollLock";
import type { LightboxPhoto } from "@/lib/images";

// Lightbox (Figma Utility 7:1479 / 7:1491, motion spec #4). Ink, object-fit: contain, native modal <dialog>:
// focus trap, Esc and inert page come from the platform. We add: FLIP open/close from the grid thumbnail (0.8s), backdrop + controls
// fade (0.5s), arrows/swipe, tap-outside to close, focus return. Reduced motion: no flight, fades only.
// Animates transform, clip-path and opacity only. Renders the thumbnail grid too, because every thumbnail is the opener.

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const COARSE = "(hover: none)";
const subscribeCoarse = (cb: () => void) => {
  const mq = matchMedia(COARSE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

type Box = { left: number; top: number; width: number; height: number };

// Where the photo really sits inside its (object-fit: contain) box.
function contained(b: Box, w: number, h: number): Box {
  const k = Math.min(b.width / w, b.height / h);
  const cw = w * k;
  const ch = h * k;
  return { left: b.left + (b.width - cw) / 2, top: b.top + (b.height - ch) / 2, width: cw, height: ch };
}

// State that makes the full-size image look exactly like the grid thumbnail (a centred object-fit: cover crop of the same photo).
function thumbState(box: Box, w: number, h: number, thumb: Box) {
  const v = contained(box, w, h);
  const s = Math.max(thumb.width / v.width, thumb.height / v.height); // cover scale; also keeps the insets below >= 0
  const dx = thumb.left + thumb.width / 2 - (box.left + box.width / 2);
  const dy = thumb.top + thumb.height / 2 - (box.top + box.height / 2);
  const ix = (box.width - thumb.width / s) / 2;
  const iy = (box.height - thumb.height / s) / 2;
  return { transform: `translate(${dx}px, ${dy}px) scale(${s})`, clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px)` };
}
const FULL = { transform: "translate(0px, 0px) scale(1)", clipPath: "inset(0px 0px 0px 0px)" };

// The thumbnail's box, or null when it is not on screen (hidden on mobile, scrolled away): then we fade instead of flying.
function onScreen(el: HTMLElement | undefined): Box | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const ok = r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  return ok ? { left: r.left, top: r.top, width: r.width, height: r.height } : null;
}

type Props = {
  label: string; // "Room 1", shown in the desktop counter
  dialogLabel: string; // accessible name of the dialog, e.g. "Room 1 photos"
  photos: LightboxPhoto[]; // every photo of the room, in lightbox order
  thumbs: { index: number; mobileHidden: boolean; node: ReactNode }[]; // grid items; `index` points into `photos`
  copy: { close: string; prev: string; next: string; hintKeys: string; hintTouch: string; viewAll: string; viewAllMobile: string };
};

export function GalleryLightbox({ label, dialogLabel, photos, thumbs, copy }: Props) {
  const dlg = useRef<HTMLDialogElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const thumbEls = useRef(new Map<number, HTMLElement>());
  const opener = useRef<HTMLElement | null>(null);
  const release = useRef<(() => void) | null>(null);
  const closing = useRef(false);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false); // true after a prev/next: the new photo fades in (the first one flies in instead)
  const coarse = useSyncExternalStore(subscribeCoarse, () => matchMedia(COARSE).matches, () => false); // touch-only device: show the swipe hint
  const n = photos.length;
  const photo = photos[index];

  // Warm the neighbours so arrows/swipes do not show a blank frame.
  useEffect(() => {
    if (!open) return;
    for (const j of [index + 1, index - 1]) {
      const p = photos[(j + n) % n];
      const im = new Image();
      im.sizes = SIZES;
      im.srcset = p.srcSet;
      im.src = p.src;
    }
  }, [open, index, n, photos]);

  // `at` is passed in because openAt runs in a handler closed over the previous render: `index` / `photo` there are stale.
  function run(dir: "in" | "out", flip: boolean, at: number = index): Animation[] {
    const d = dlg.current;
    const im = img.current;
    if (!d || !im) return [];
    const shot = photos[at];
    const a = dir === "in" ? 0 : 1;
    const b = 1 - a;
    d.getAnimations({ subtree: true }).forEach((x) => x.cancel());
    const timing = (ms: number): KeyframeAnimationOptions => ({ duration: ms, easing: EASE, fill: "both" });
    const fades = [bg.current, ...d.querySelectorAll("[data-fade]")].filter((el): el is Element => !!el);
    const list = fades.map((el) => el.animate([{ opacity: a }, { opacity: b }], timing(500)));
    const thumb = flip && !matchMedia(REDUCED).matches ? onScreen(thumbEls.current.get(at)) : null;
    if (thumb) {
      const from = thumbState(im.getBoundingClientRect(), shot.width, shot.height, thumb);
      list.push(im.animate(dir === "in" ? [from, FULL] : [FULL, from], timing(800)));
    } else {
      list.push(im.animate([{ opacity: a }, { opacity: b }], timing(500)));
    }
    return list;
  }

  function openAt(i: number, from: HTMLElement, flip: boolean) {
    opener.current = from;
    flushSync(() => {
      setIndex(i);
      setMoved(false);
      setOpen(true);
    });
    dlg.current?.showModal();
    release.current = lockScroll();
    run("in", flip, i);
  }

  async function close() {
    if (closing.current || !dlg.current?.open) return;
    closing.current = true;
    const anims = run("out", true);
    // Race a timer against the animations: a hidden or throttled tab never ticks frames, and `finished` would then never resolve (dialog stuck open).
    await Promise.race([Promise.all(anims.map((x) => x.finished.catch(() => undefined))), new Promise((r) => setTimeout(r, 1000))]);
    release.current?.(); // now, not only in onClose: the close event is a queued task and the page should be scrollable the moment the dialog goes
    release.current = null;
    dlg.current?.close(); // -> onClose below does the rest of the cleanup, whichever way the dialog closed
  }

  function go(delta: number) {
    if (closing.current) return;
    setMoved(true);
    setIndex((i) => (i + delta + n) % n);
  }

  function onPointerUp(e: PointerEvent) {
    const s = swipe.current;
    swipe.current = null;
    if (!s || e.pointerType === "mouse") return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 80 && dy > Math.abs(dx)) void close();
  }

  const frame = "inline-flex items-center justify-center rounded-image border border-paper text-btn text-paper transition-colors duration-500 ease-out-expo hover:bg-paper hover:text-ink";

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-6">
        {thumbs.map((t) => (
          <li key={t.index} data-reveal="gallery" className={t.mobileHidden ? "max-md:hidden" : undefined}>
            <button
              type="button"
              aria-haspopup="dialog"
              ref={(el) => {
                if (el) thumbEls.current.set(t.index, el);
                else thumbEls.current.delete(t.index);
              }}
              onClick={(e) => openAt(t.index, e.currentTarget, true)}
              className="block w-full cursor-zoom-in text-left"
            >
              {t.node}
            </button>
          </li>
        ))}
      </ul>

      <Button variant="secondary" onClick={(e) => openAt(0, e.currentTarget, false)} className="w-full md:w-auto">
        <span className="md:hidden">{copy.viewAllMobile}</span>
        <span className="hidden md:inline">{copy.viewAll}</span>
      </Button>

      <dialog
        ref={dlg}
        aria-label={dialogLabel}
        onCancel={(e) => {
          e.preventDefault(); // Esc: run our animated close instead of the instant native one
          void close();
        }}
        onClose={() => {
          closing.current = false;
          dlg.current?.getAnimations({ subtree: true }).forEach((x) => x.cancel());
          release.current?.();
          release.current = null;
          setOpen(false);
          (thumbEls.current.get(index) ?? opener.current)?.focus({ preventScroll: true }); // Safari/Firefox may not restore focus to a clicked button
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          else if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-transparent p-0 text-paper backdrop:bg-transparent"
      >
        <div ref={bg} aria-hidden="true" className="absolute inset-0 bg-ink" />
        <div className="relative flex h-full flex-col">
          <div data-fade className="shell absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-4 pt-4 md:pt-6">
            <p className="text-caption" aria-hidden="true">
              <span className="hidden md:inline">
                {label}
                {"  ·  "}
              </span>
              {index + 1} / {n}
            </p>
            <button type="button" onClick={() => void close()} autoFocus className={`${frame} h-11 min-w-20 gap-3 px-4 md:h-12 md:w-28`}>
              {copy.close}
              <span aria-hidden="true" className="hidden md:inline">
                ✕
              </span>
            </button>
          </div>

          <div
            onClick={(e) => e.target === e.currentTarget && void close()}
            onPointerDown={(e) => (swipe.current = { x: e.clientX, y: e.clientY })}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipe.current = null)}
            className="flex min-h-0 flex-1 touch-none items-center justify-center pt-[150px] md:px-[104px] md:pt-[76px] xl:px-[124px] xl:pt-[50px]"
          >
            {open && (
              // key => a fresh element per photo; only navigation (not the opening flight) adds the fade
              // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP with its own srcset (images.unoptimized), same as ui/Photo
              <img
                key={photo.id}
                ref={img}
                src={photo.src}
                srcSet={photo.srcSet}
                sizes={SIZES}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                decoding="async"
                draggable={false}
                className={`block h-full w-full object-contain md:max-w-[640px] ${moved ? "lb-fade" : ""}`}
              />
            )}
            <button type="button" aria-label={copy.prev} onClick={() => go(-1)} data-fade className={`${frame} absolute top-1/2 left-5 h-12 w-12 -translate-y-1/2 max-md:hidden md:left-10 xl:left-[60px]`}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" aria-label={copy.next} onClick={() => go(1)} data-fade className={`${frame} absolute top-1/2 right-5 h-12 w-12 -translate-y-1/2 max-md:hidden md:right-10 xl:right-[60px]`}>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* The visible caption is the photo's alt text, already announced via the <img>; hidden from AT to avoid reading it twice. */}
          <div data-fade className="shell pt-[30px] pb-[max(2rem,env(safe-area-inset-bottom))] xl:grid xl:grid-cols-[1fr_640px_1fr] xl:items-baseline xl:pt-2.5 xl:pb-5">
            <p aria-hidden="true" className="text-caption xl:col-start-2">
              {photo.caption}
            </p>
            <p className="mt-12 text-caption md:mt-4 xl:col-start-3 xl:mt-0 xl:justify-self-end">
              <span className="md:hidden">{copy.hintTouch}</span>
              <span className="hidden md:inline">{coarse ? copy.hintTouch : copy.hintKeys}</span>
            </p>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {index + 1} / {n}
        </p>
      </dialog>
    </>
  );
}

const SIZES = "(min-width: 768px) 640px, 100vw";
