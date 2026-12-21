/* Embed mode. ?embed on a lesson URL drops the sidebar, the breadcrumb and
   the Continue buttons (shell.css, under .embed) and shows only the section
   named in the hash, or the whole page when there is no hash, so a course
   management system can put one piece of a lesson in a frame. &theme=light
   or &theme=dark matches the host page. The README shows the URL. */

export const isEmbed = () => /(^|[?&])embed(=|&|$)/.test(location.search);

export function startEmbed({ heading, sections }) {
  const root = document.documentElement;
  root.classList.add("embed");
  const theme = /[?&]theme=(light|dark)\b/.exec(location.search);
  if (theme) root.setAttribute("data-theme", theme[1]);

  const only = sections.find((s) => s.dataset.sec === location.hash.replace("#", ""));
  if (only) {
    only.classList.add("current");
    heading.textContent = only.dataset.title;
  } else {
    root.classList.add("embed-all");
    sections.forEach((s) => s.classList.add("current"));
  }

  /* The frame tells the host page its height, so the host can size the
     iframe (design/embed-demo.html shows how). */
  const report = () => {
    try { parent.postMessage({ type: "embed-height", height: root.scrollHeight }, "*"); } catch (e) {}
  };
  report();
  window.addEventListener("load", report);
  new ResizeObserver(report).observe(document.body);
}
