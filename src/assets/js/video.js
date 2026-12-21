/* The recordings have captions burned into the picture, so Vimeo's own
   caption track would print the same words twice. This turns it off once
   the player says it is ready, and again on play in case it comes back. */

const VIMEO = "https://player.vimeo.com";

function send(frame, method, value) {
  try { frame.contentWindow.postMessage(JSON.stringify({ method, value }), VIMEO); } catch (e) {}
}

export function startVideo() {
  const frames = [...document.querySelectorAll("iframe[data-vimeo]")];
  if (!frames.length) return;

  window.addEventListener("message", (e) => {
    if (e.origin !== VIMEO) return;
    let d = e.data;
    if (typeof d === "string") { try { d = JSON.parse(d); } catch (err) { return; } }
    if (!d || (d.event !== "ready" && d.event !== "play")) return;
    frames.forEach((frame) => {
      if (frame.contentWindow !== e.source) return;
      if (d.event === "ready") send(frame, "addEventListener", "play");
      send(frame, "disableTextTrack");
    });
  });

  /* Asking the player to say "ready" covers one that finished loading
     before the listener above existed. */
  frames.forEach((frame) => {
    frame.addEventListener("load", () => send(frame, "addEventListener", "ready"));
  });
}
