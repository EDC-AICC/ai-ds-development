/* A lesson page shows one section at a time. The build has already wrapped
   each section in <section data-sec="id" data-title="Title"> and listed
   them in the sidebar (see _config/sections.js and shell.njk). This file
   shows the one named in the URL hash, marks it in the sidebar, and sets up
   Back and Continue. The pages before and after come from data attributes
   the layout put on <main>. */

export function findLesson() {
  const main = document.querySelector("main");
  const heading = document.querySelector("[data-heading]");
  const sections = [...document.querySelectorAll("[data-content] > section[data-sec]")];
  return main && sections.length ? { main, heading, sections } : null;
}

export function startSections({ main, heading, sections }) {
  const ids = sections.map((s) => s.dataset.sec);
  const sideItems = [...document.querySelectorAll("[data-secs] > li")];
  const sidebar = document.getElementById("sidebar");

  const nav = document.querySelector("[data-secnav]");
  const back = nav.querySelector("[data-back]");
  const forward = nav.querySelector("[data-fwd]");
  const position = nav.querySelector("[data-pos]");
  nav.hidden = false;

  function hashIndex() {
    const i = ids.indexOf(location.hash.replace("#", ""));
    return i >= 0 ? i : 0;
  }

  /* The arrows are decoration, and a screen reader would read "leftwards
     arrow". aria-label gives the link its name without them. */
  function label(link, before, text, after) {
    link.textContent = (before ? before + " " : "") + text + (after ? " " + after : "");
    link.setAttribute("aria-label", text);
  }

  function show(i, scroll) {
    sections.forEach((s, j) => s.classList.toggle("current", j === i));
    sideItems.forEach((li, j) => {
      li.classList.toggle("active", j === i);
      /* The same "you are here" for a screen reader as the highlight is for
         the eye. "step", because the part above it is already the "current
         page", and on an overview both are called "Overview". */
      const link = li.querySelector("a");
      if (j === i) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
    heading.textContent = sections[i].dataset.title;
    position.innerHTML = `<span class="vh">Section ${i + 1} of ${sections.length}</span>` +
      `<span aria-hidden="true">${i + 1} / ${sections.length}</span>`;

    const d = main.dataset;
    if (i > 0) {
      label(back, "←", "Back"); back.href = "#" + ids[i - 1];
    } else if (d.prevUrl) {
      label(back, "←", d.prevLabel); back.href = d.prevUrl;
    } else {
      label(back, "←", "All modules"); back.href = d.homeUrl;
    }
    /* The last section of a unit's last page has nothing to continue to. */
    forward.hidden = false;
    if (i < sections.length - 1) {
      label(forward, "", "Continue", "→"); forward.href = "#" + ids[i + 1];
    } else if (d.nextUrl) {
      label(forward, "", "Next: " + d.nextLabel, "→"); forward.href = d.nextUrl;
    } else {
      forward.hidden = true;
    }
    if (scroll !== false) window.scrollTo({ top: 0 });
  }

  /* Changing section swaps the page under the reader with no page load, so
     nothing tells a screen reader it happened, and keyboard focus is left on
     the link at the bottom. Moving focus to the heading announces the new
     section and puts the next Tab at its top. Not on first load, where the
     browser's own start-of-page focus is right. */
  window.addEventListener("hashchange", () => {
    show(hashIndex());
    heading.focus({ preventScroll: true });
  });
  if (!location.hash) history.replaceState(null, "", "#" + ids[0]);
  show(hashIndex(), false);

  /* Left and right arrows change section, but only when nothing in
     particular has focus (the page itself, or the heading, where focus
     lands after Continue). On a text box, a slider, a scrolling table, a
     button or a link, the arrows belong to that control. */
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const t = e.target;
    if (t !== document.body && t !== document.documentElement && t !== heading && t !== main) return;
    if (document.querySelector("dialog[open]") || sidebar.classList.contains("open")) return;
    if (e.key === "ArrowRight") forward.click();
    if (e.key === "ArrowLeft") back.click();
  });
}
