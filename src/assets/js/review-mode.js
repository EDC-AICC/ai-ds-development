/* Review mode for course staff (see /review/). Students never load it: its
   code is fetched only in a browser where a reviewer turned review mode on,
   or opened a link with ?review, and never inside an LMS embed. Everything
   else about review mode lives in src/assets/review/. */
import { isEmbed } from "./lms-embed.js";

export function startReviewMode() {
  if (isEmbed()) return;
  let on = false;
  try {
    if (/(^|[?&])review(=|&|$)/.test(location.search)) {
      localStorage.setItem("aids-review", '"on"');
      /* Drop ?review once honoured, or Exit (which reloads) would turn
         review mode straight back on. */
      const url = new URL(location.href);
      url.searchParams.delete("review");
      history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    }
    on = localStorage.getItem("aids-review") === '"on"';
  } catch (e) {}
  if (on) import("../review/review.js");
}
