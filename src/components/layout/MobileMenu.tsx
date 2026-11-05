"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { lockScroll } from "@/lib/scrollLock";

// Figma: Nav "Mobile open" (7:1499): full-screen ink sheet, room list in serif 28px with hairline dividers, contact buttons pinned to the bottom.
// A native modal <dialog>: focus trap, Esc to close and focus return come from the platform; the page behind becomes inert.
export type MenuProps = {
  name: [string, string]; // wordmark parts
  open: string;
  close: string;
  items: { label: string; href: string }[];
  actions: { label: string; href: string }[]; // only contacts that exist; first one is the primary button
};

export function MobileMenu({ name, open, close, items, actions }: MenuProps) {
  const dlg = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const release = useRef<(() => void) | null>(null);
  const [isOpen, setOpen] = useState(false);

  function show() {
    dlg.current?.showModal();
    release.current = lockScroll();
    setOpen(true);
  }
  // Release the scroll lock synchronously here, not only in onClose (the close event is a queued task): a hash link needs the page scrollable.
  function hide() {
    release.current?.();
    release.current = null;
    dlg.current?.close();
  }

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches && dlg.current?.open) hide();
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" aria-expanded={isOpen} onClick={show} className="-mr-2 min-h-11 min-w-11 px-2 text-btn md:hidden">
        {open}
      </button>
      <dialog
        ref={dlg}
        aria-label={open}
        onClose={() => {
          release.current?.();
          release.current = null;
          setOpen(false);
          trigger.current?.focus({ preventScroll: true }); // Safari does not focus buttons on click, so native focus return can land on <body>; preventScroll so a #hash jump is not undone
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-ink p-0 text-paper open:flex open:flex-col backdrop:bg-transparent"
      >
        {/* w-full: `shell` centres with auto margins, which would shrink it to its content inside this flex column */}
        <div className="shell flex min-h-full w-full flex-1 flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <span className="flex items-baseline gap-2 font-display text-wordmark-m">
              <span>{name[0]}</span>
              <em>{name[1]}</em>
            </span>
            <button type="button" onClick={hide} autoFocus className="-mr-2 min-h-11 min-w-11 px-2 text-btn">
              {close}
            </button>
          </div>
          <nav aria-label={open} className="pt-3">
            <ul>
              {items.map((it) => (
                <li key={it.label} className="border-b border-hairline-on-ink">
                  <Link href={it.href} onClick={hide} className="block py-2.5 font-display text-[28px] leading-[1.05] tracking-[-0.005em]">
                    {it.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {actions.length > 0 && (
            <div className="mt-auto flex flex-col gap-3 pt-6 pb-10">
              {actions.map((a, i) => (
                <Button key={a.label} tone="dark" variant={i === 0 ? "primary" : "secondary"} href={a.href} full>
                  {a.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
