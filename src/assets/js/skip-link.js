/* "Skip to main content", the first thing a keyboard reaches. Focus goes to
   the page heading (on a lesson, the section title) or to <main>. Done here
   instead of by the link's own #main, which a lesson page would read as the
   name of a section. */

export function startSkipLink() {
  const skip = document.querySelector("[data-skip]");
  if (!skip) return;
  skip.addEventListener("click", (e) => {
    const to = document.querySelector("[data-heading]") || document.getElementById("main");
    if (!to) return;
    e.preventDefault();
    to.focus();
    to.scrollIntoView({ block: "start" });
  });
}
