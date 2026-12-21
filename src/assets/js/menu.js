/* On a phone, or a desktop zoomed far in, the sidebar is a menu that slides
   in. Open, it behaves like a dialog: focus moves into it, the page behind
   is inert (out of reach of Tab and of a screen reader), and Escape or the
   Close button shuts it and hands focus back to the Menu button. Closed,
   shell.css takes it out of the tab order. */

export function startMenu({ main, heading }) {
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.querySelector("[data-menu]");
  const scrim = document.querySelector("[data-scrim]");
  const closeButton = sidebar.querySelector("[data-menu-close]");
  const behind = [document.querySelector(".topbar"), main, document.querySelector("[data-skip]")];

  function setOpen(open, refocus) {
    if (open) sidebar.classList.add("was-open"); /* lets it slide shut before it is hidden; see shell.css */
    sidebar.classList.toggle("open", open);
    document.body.classList.toggle("drawer-open", open);
    if (menuButton) menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    behind.forEach((el) => { if (el) el.inert = open; });
    if (open) {
      /* Start where the reader is: the current section, else the current part. */
      const first = sidebar.querySelector(".side-secs li.active a") || sidebar.querySelector("li.current > a") || sidebar.querySelector("a");
      if (first) first.focus();
    } else if (refocus && menuButton) {
      menuButton.focus();
    }
  }
  function close(refocus) {
    if (sidebar.classList.contains("open")) setOpen(false, refocus);
  }

  if (menuButton) menuButton.addEventListener("click", () => setOpen(true));
  if (scrim) scrim.addEventListener("click", () => close(true));
  if (closeButton) closeButton.addEventListener("click", () => close(true));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(true); });
  /* A window widened past the phone layout while the menu is open. */
  window.addEventListener("resize", () => { if (window.innerWidth > 900) close(false); });
  sidebar.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link || !sidebar.classList.contains("open")) return;
    close(false);
    /* A link to the section already on screen brings no hashchange to move
       focus, and the link that had focus has just been hidden. */
    if (link.getAttribute("href") === location.hash) heading.focus({ preventScroll: true });
  });
}
