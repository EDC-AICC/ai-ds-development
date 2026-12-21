/* The dark mode button. The page follows the system setting until the
   reader presses it; the choice is then kept in this browser. A saved choice
   is applied before the page is drawn, by the short script in head.njk. */

const KEY = "aids-theme";

function current() {
  const set = document.documentElement.getAttribute("data-theme");
  if (set) return set;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function startTheme() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  /* The button is named "Dark mode" and says whether it is on. */
  button.setAttribute("aria-pressed", current() === "dark" ? "true" : "false");
  button.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
    button.setAttribute("aria-pressed", next === "dark" ? "true" : "false");
  });
}
