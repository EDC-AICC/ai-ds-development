/* A table, code block or transcript wider or taller than its box scrolls
   inside it. A mouse or a finger can do that; a keyboard can only if the box
   takes focus. So a box gets a tab stop and a name while it actually
   scrolls, and loses them when it no longer does (a wider window, a closed
   block). */

function name(box) {
  if (box.matches(".transcript-body")) return "Transcript";
  if (box.matches("pre")) return "Code";
  const caption = box.querySelector("caption");
  return caption ? caption.textContent.trim() : "Table";
}

function check(box) {
  const scrolls = box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1;
  if (scrolls && !box.hasAttribute("tabindex")) {
    box.setAttribute("tabindex", "0");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", name(box) + ", scrollable");
  } else if (!scrolls && box.hasAttribute("tabindex")) {
    box.removeAttribute("tabindex");
    box.removeAttribute("role");
    box.removeAttribute("aria-label");
  }
}

export function startScrollBoxes() {
  const boxes = document.querySelectorAll(".tablescroll, pre, .transcript-body");
  if (!boxes.length) return;
  const observer = new ResizeObserver((entries) => entries.forEach((entry) => check(entry.target)));
  boxes.forEach((box) => observer.observe(box));
  /* The observer answers a frame late, and only when the box itself changes
     size. So also look now, once everything has loaded (a late font can
     widen a table inside a box that stays the same size), and whenever the
     page shows something new: another section, an opened fold. */
  const checkAll = () => boxes.forEach(check);
  checkAll();
  window.addEventListener("load", checkAll);
  window.addEventListener("hashchange", () => setTimeout(checkAll, 0));
  document.addEventListener("toggle", checkAll, true);
}
