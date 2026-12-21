/* The practice blocks: {% choice %}, {% answer %} and {% sort %}. Each is
   plain HTML that can be read and opened with no script (the feedback sits
   in <details>). This file adds the checking: one option open at a time, a
   typed answer compared with the accepted ones, and pile buttons with a
   count at the end. Nothing is saved or sent anywhere. {% reflect %} needs
   no script.
   Whatever a sighted reader sees change (a message appearing, a pile button
   filling in) is also said to a screen reader. */
import { say } from "./announce.js";
import { reveal } from "./reveal.js";
import { norm, same, sameNumber } from "./grading.js";

export function startPractice() {
  document.querySelectorAll(".pb-reveal > summary").forEach(showOrHide);
  document.querySelectorAll(".pb-choice").forEach(choice);
  document.querySelectorAll(".pb-answer").forEach(answer);
  document.querySelectorAll(".pb-sort").forEach(sort);
}

/* "Show the answer" reads "Hide the answer" while the answer is open. A
   right answer opens it by itself, and would otherwise leave a button
   offering to show what is already showing. */
function showOrHide(summary) {
  if (summary.textContent.trim() !== "Show the answer") return;
  const details = summary.parentNode;
  details.addEventListener("toggle", () => {
    summary.textContent = details.open ? "Hide the answer" : "Show the answer";
  });
}

/* choice: opening an option closes the others */
function choice(block) {
  const options = block.querySelectorAll(".pb-opt");
  options.forEach((option) => {
    option.addEventListener("toggle", () => {
      if (!option.open) return;
      options.forEach((other) => { if (other !== option) other.open = false; });
      /* right or wrong shows as green or orange; say it as well */
      say(option.hasAttribute("data-right") ? "Correct." : "Not the answer.");
    });
  });
}

/* answer: check what was typed */
function answer(block) {
  const form = block.querySelector(".pb-form"), input = block.querySelector(".pb-input");
  const message = block.querySelector(".pb-msg"), explanation = block.querySelector(".pb-reveal");
  let accepted;
  try { accepted = JSON.parse(block.dataset.accept || "[]"); } catch (e) { return; }
  form.hidden = false;
  /* .pb-form is a div (see the answer block in _config/practice-blocks.js),
     so Enter is wired here. */
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); check(); } });
  form.querySelector(".pb-btn").addEventListener("click", check);

  function check() {
    const typed = input.value;
    if (!norm(typed)) return;
    const before = message.hidden ? null : message.innerHTML;
    message.hidden = false;
    respond(typed);
    /* The same answer checked twice gives the same message, and a status
       region whose text does not change is not spoken again, so say it. */
    if (message.innerHTML === before) say(message.textContent);
  }

  function respond(typed) {
    /* What was typed is tried as written first, against the answers and
       then the "If N:" lines, so "15%" finds "If 15%:" before "If 15:".
       Then the number in it is tried the same way. */
    let right = false, nudge = null;
    for (const match of [same, sameNumber]) {
      right = accepted.some((a) => match(a, typed));
      if (right) break;
      nudge = [...block.querySelectorAll("[data-when]")].find((n) => match(n.dataset.when, typed)) || null;
      if (nudge) break;
    }
    if (right) {
      message.className = "pb-msg good";
      message.textContent = "Correct.";
      if (explanation.open) reveal(message);
      else explanation.open = true; /* opening it scrolls it into view */
      return;
    }
    nudge = nudge || block.querySelector("[data-hint]");
    message.className = "pb-msg warn";
    if (nudge) message.innerHTML = nudge.innerHTML;
    else message.textContent = "Check your work and try again.";
    reveal(message);
  }
}

/* sort: one pick per item, then a count */
function sort(block) {
  const message = block.querySelector(".pb-msg");
  const items = block.querySelectorAll(".pb-item");
  let done = 0, right = 0;
  block.classList.add("js");
  items.forEach((item) => {
    const buttons = item.querySelector(".pb-btns");
    buttons.hidden = false;
    buttons.addEventListener("click", (e) => {
      const picked = e.target.closest("button");
      if (!picked || item.dataset.done) return;
      item.dataset.done = "1";
      done++;
      const ok = picked.dataset.v === item.dataset.b;
      if (ok) right++;
      picked.classList.add("on");
      /* aria-disabled where "disabled" would be expected: a disabled button
         drops keyboard focus in some browsers, and the reader would lose
         their place. The data-done check above is what stops a second pick. */
      buttons.querySelectorAll("button").forEach((button) => {
        button.setAttribute("aria-disabled", "true");
        button.setAttribute("aria-pressed", button === picked ? "true" : "false");
        /* the pick keeps its Tab stop (focus is on it); the others are spent */
        if (button !== picked) button.setAttribute("tabindex", "-1");
      });
      item.classList.add(ok ? "right" : "miss");
      const explanation = item.querySelector(".pb-reveal");
      explanation.open = true;
      /* Right or wrong shows as a color on the pile name; say it too. */
      const why = explanation.querySelector(".pb-why");
      let spoken = (ok ? "Correct. " : "Not quite. ") + (why ? why.textContent.trim() : "");
      if (done === items.length) {
        message.hidden = false;
        message.className = "pb-msg" + (right === items.length ? " good" : "");
        message.textContent = `You matched ${right} of ${items.length}.`;
        /* one announcement: the pick, then the count */
        spoken += " " + message.textContent;
        setTimeout(() => reveal(message), 0);
      }
      say(spoken);
    });
  });
}
