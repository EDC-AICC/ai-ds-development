/* say("Copied") is spoken by a screen reader and shows nothing on screen.
   One polite live region serves the whole page and sits outside the lesson
   text. */

const live = document.createElement("div");
live.className = "vh";
live.setAttribute("role", "status");
live.setAttribute("data-live", "");
document.body.appendChild(live);

let clearTimer;

export function say(message) {
  live.textContent = "";
  clearTimeout(clearTimer);
  setTimeout(() => { live.textContent = message; }, 50);
  /* Wiped once it has been spoken, or a reader going down the page later
     meets an old "Correct" at the bottom of a new section. */
  clearTimer = setTimeout(() => { live.textContent = ""; }, 7000);
}
