// Page scroll lock for modal <dialog>s (showModal makes the page inert but does not stop it scrolling). Counted, so nested use is safe.
// Hiding the scrollbar widens the viewport, which would shift the page behind a fading backdrop; padding-right of the same width cancels that.
// (scrollbar-gutter: stable was tried instead, but it leaves a paper strip the full-screen dialog cannot paint over.)
let locks = 0;

export function lockScroll(): () => void {
  const el = document.documentElement;
  if (locks++ === 0) {
    const bar = innerWidth - el.clientWidth; // measure before overflow: hidden removes it
    if (bar > 0) el.style.paddingRight = `${bar}px`;
    el.style.overflow = "hidden";
  }
  let released = false;
  return () => {
    if (released) return;
    released = true;
    if (--locks === 0) {
      el.style.overflow = "";
      el.style.paddingRight = "";
    }
  };
}
