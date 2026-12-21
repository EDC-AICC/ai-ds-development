/* Something that opens or appears below the bottom of the window (a fold's
   contents, the feedback after Check) is scrolled up into view, or a
   keyboard user would not know anything happened. Never so far that what
   was pressed goes off the top. */

const TOP = 72; /* clear of the sticky top bar */

export function reveal(el) {
  if (!el || !el.getBoundingClientRect) return;
  const r = el.getBoundingClientRect(), h = window.innerHeight;
  if (!r.height || r.bottom <= h) return;
  const by = Math.min(r.bottom - h + 16, r.top - TOP);
  if (by > 0) window.scrollBy({ top: by, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/* Every fold on the page, when it is opened. Folds that start open are left
   alone, so this waits until the page has loaded. */
export function startReveal() {
  let ready = false;
  window.addEventListener("load", () => setTimeout(() => { ready = true; }, 300));
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (ready && d.open && d.tagName === "DETAILS") reveal(d);
  }, true);
}
