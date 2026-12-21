/* The Copy buttons: a transcript's paragraphs, or an example code block. */
import { say } from "./announce.js";

export function startCopyButtons() {
  document.addEventListener("click", (e) => {
    const button = e.target.closest("[data-copy-transcript], [data-copy-code]");
    if (!button) return;
    let text;
    if (button.hasAttribute("data-copy-code")) {
      text = button.closest("details.excode").querySelector("pre code").textContent;
    } else {
      const body = button.closest("details.transcript").querySelector(".transcript-body");
      text = [...body.querySelectorAll("p")].map((p) => p.textContent).join("\n\n");
    }
    const label = button.textContent;
    const done = (result) => {
      button.textContent = result;
      say(result);
      setTimeout(() => { button.textContent = label; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done("Copied"), () => done("Copy failed"));
    } else {
      done("Copy failed");
    }
  });
}
