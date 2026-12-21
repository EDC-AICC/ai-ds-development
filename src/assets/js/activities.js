/* Activity frames. Each activity reports its own height (see
   src/assets/activity/embed.js), and the frame is sized to match, so there
   is never a scrollbar inside it or dead space under it. Also the
   Fullscreen button in the frame's title bar. */
import { say } from "./announce.js";

export function startActivities() {
  const frames = [...document.querySelectorAll(".activity-embed iframe")];
  if (!frames.length) return;

  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || d.type !== "activity-height" || typeof d.height !== "number") return;
    frames.forEach((f) => { if (f.contentWindow === e.source) f.style.height = d.height + "px"; });
  });

  const ask = (f) => {
    try { f.contentWindow.postMessage({ type: "activity-height-request" }, "*"); } catch (e) {}
  };
  /* A frame loads when the reader gets near it, which can be before the
     listener above exists or long after, so each one is asked now and again
     once it has loaded. */
  frames.forEach((f) => {
    f.addEventListener("load", () => ask(f));
    ask(f);
  });
  /* An activity watches its own resizing, but a frame left at a stale
     height shows a scrollbar, so ask once more after the window settles. */
  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => frames.forEach(ask), 120);
  });

  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-fullscreen]");
    if (!button) return;
    const frame = button.closest(".activity-embed").querySelector("iframe");
    const go = frame.requestFullscreen || frame.webkitRequestFullscreen;
    if (go) { go.call(frame); say("Full screen. Press Escape to leave."); }
  });
}
