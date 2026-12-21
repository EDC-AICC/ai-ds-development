/* The four practice blocks: {% reflect %}, {% choice %}, {% answer %} and
   {% sort %}. An author writes each one as plain text, and the README shows
   how. Each renders as ordinary HTML that works with no script (the
   feedback sits in <details>); src/assets/js/practice.js adds the checking.
   A block written wrongly stops the build with a message naming the page. */
import { inline, block, attr, oneBlock } from "./markdown.js";

export default function (eleventyConfig) {
  /* Each block's question gets an id, so its text box is named by the
     question itself (aria-labelledby) instead of a generic "Your answer".
     Ids are numbered within a page, so a build gives the same ids each time. */
  const counts = new Map();
  const qid = (page) => {
    const n = (counts.get(page.inputPath) || 0) + 1;
    counts.set(page.inputPath, n);
    return `pbq-${n}`;
  };
  eleventyConfig.on("eleventy.before", () => counts.clear());

  /* A line starting "[ ]", "[x]" or "[2]" begins an item; the lines under it,
     up to the next item, are its feedback. */
  function parseItems(content, what, page) {
    const items = [];
    let cur = null;
    for (const raw of String(content || "").split("\n")) {
      const m = /^\s*\[([ xX]|\d+)\]\s+(.*\S)\s*$/.exec(raw);
      if (m) {
        cur = { mark: m[1].toLowerCase(), text: m[2], why: [] };
        items.push(cur);
      } else if (cur) {
        cur.why.push(raw.trim());
      } else if (raw.trim()) {
        throw new Error(`${what} in ${page}: "${raw.trim()}" comes before the first item. Every item starts with a mark in square brackets.`);
      }
    }
    items.forEach((i) => { i.why = i.why.join("\n").trim(); });
    return items;
  }

  /* {% reflect "Question" %}sample answer{% endreflect %}
     A question to stop and answer. The box saves nothing. */
  eleventyConfig.addPairedShortcode("reflect", function (content, question) {
    const sample = (content || "").trim();
    const reveal = sample
      ? `<details class="pb-reveal"><summary>Compare with a sample answer</summary><div class="pb-why">${block(sample)}</div></details>`
      : "";
    const id = qid(this.page);
    return oneBlock(`<div class="pb pb-reflect"><p class="pb-label">Pause and answer</p><div class="pb-q" id="${id}">${block(question)}</div>
<textarea class="pb-box" rows="3" aria-labelledby="${id}" placeholder="Type your answer here if it helps you think. It isn't saved or turned in."></textarea>
${reveal}</div>`);
  });

  /* {% choice "Question" %}
     [ ] A wrong option
         What picking it gets you.
     [x] The right option
         Why it is right.
     {% endchoice %} */
  eleventyConfig.addPairedShortcode("choice", function (content, question) {
    const what = `{% choice "${question}" %}`;
    const opts = parseItems(content, what, this.page.inputPath);
    if (opts.length < 2) throw new Error(`${what} in ${this.page.inputPath} needs at least two options, each on a line starting [ ] or [x].`);
    if (opts.some((o) => o.mark !== " " && o.mark !== "x")) throw new Error(`${what} in ${this.page.inputPath}: options start with [ ] or [x].`);
    if (opts.filter((o) => o.mark === "x").length !== 1) throw new Error(`${what} in ${this.page.inputPath} needs exactly one option marked [x].`);
    const html = opts.map((o) =>
      `<details class="pb-opt"${o.mark === "x" ? " data-right" : ""}><summary><span>${inline(o.text)}</span></summary><div class="pb-why">${block(o.why || (o.mark === "x" ? "Correct." : "Look again."))}</div></details>`
    ).join("\n");
    /* The options sit in a group named by the question, so a screen reader
       moving through them hears which question they answer. */
    const id = qid(this.page);
    return oneBlock(`<div class="pb pb-choice"><p class="pb-label">Quick check</p><div class="pb-q" id="${id}">${block(question)}</div>
<div class="pb-opts" role="group" aria-labelledby="${id}">
${html}
</div>
</div>`);
  });

  /* {% answer "Question", "400" %}
     Hint: shown after any other wrong answer.
     If 1840: shown when the student types 1840.
     Everything else is the explanation, shown once they are right.
     {% endanswer %}
     Several right answers: "400 | four hundred". Numbers match whatever the
     formatting ($400, 400.00). The answer is not hidden from anyone who reads
     the page source; these checks are for the student, not for a grade. */
  eleventyConfig.addPairedShortcode("answer", function (content, question, accept) {
    const what = `{% answer "${question}" %}`;
    const accepted = String(accept ?? "").split("|").map((s) => s.trim()).filter(Boolean);
    if (!accepted.length) throw new Error(`${what} in ${this.page.inputPath} needs the right answer as its second argument: {% answer "Question", "400" %}`);
    const nudges = [];
    const rest = [];
    let hint = "";
    for (const raw of String(content || "").split("\n")) {
      const line = raw.trim();
      let m;
      if ((m = /^If\s+(.{1,30}?):\s+(.+)$/.exec(line))) nudges.push({ when: m[1], say: m[2] });
      else if ((m = /^Hint:\s+(.+)$/.exec(line))) hint = m[1];
      else rest.push(line);
    }
    const explanation = rest.join("\n").trim();
    if (!explanation) throw new Error(`${what} in ${this.page.inputPath} needs an explanation that states the answer.`);
    const nudgeHtml = nudges.map((n) => `<div data-when="${attr(n.when)}">${block(n.say)}</div>`).join("") +
      (hint ? `<div data-hint>${block(hint)}</div>` : "");
    /* A div where a <form> would be expected: every form is a landmark to a
       screen reader, and a lesson can hold a dozen of these. The message
       sits in a status region that is on the page from the start, so its
       text is announced when it appears. */
    const id = qid(this.page);
    return oneBlock(`<div class="pb pb-answer" data-accept="${attr(JSON.stringify(accepted))}"><p class="pb-label">Work it out</p><div class="pb-q" id="${id}">${block(question)}</div>
<div class="pb-form" hidden><input class="pb-input" type="text" autocomplete="off" aria-labelledby="${id}"><button class="pb-btn" type="button">Check</button></div>
<div role="status"><div class="pb-msg" hidden></div></div>
<div class="pb-nudges" hidden>${nudgeHtml}</div>
<details class="pb-reveal"><summary>Show the answer</summary><div class="pb-why">${block(explanation)}</div></details>
</div>`);
  });

  /* {% sort "What to do", "First pile", "Second pile" %}
     [1] Something that belongs in the first pile
         Why.
     [2] Something that belongs in the second pile
         Why.
     {% endsort %}
     Two or more piles; the number in brackets is the pile an item belongs in. */
  eleventyConfig.addPairedShortcode("sort", function (content, prompt, ...piles) {
    const what = `{% sort "${prompt}" %}`;
    if (piles.length < 2) throw new Error(`${what} in ${this.page.inputPath} needs at least two pile names after the prompt.`);
    const items = parseItems(content, what, this.page.inputPath);
    if (items.length < 2) throw new Error(`${what} in ${this.page.inputPath} needs at least two items, each on a line starting [1], [2] and so on.`);
    const buttons = piles.map((p, i) => `<button type="button" class="pb-btn" data-v="${i + 1}">${inline(p)}</button>`).join("");
    const html = items.map((it) => {
      const n = Number(it.mark);
      if (!(n >= 1 && n <= piles.length)) throw new Error(`${what} in ${this.page.inputPath}: "${it.text}" needs a pile number from 1 to ${piles.length} in its brackets.`);
      const id = qid(this.page);
      return `<div class="pb-item" data-b="${n}"><p class="pb-text" id="${id}">${inline(it.text)}</p><div class="pb-btns" role="group" aria-labelledby="${id}" hidden>${buttons}</div><details class="pb-reveal"><summary>Show the answer</summary><div class="pb-why">${block(`**${piles[n - 1]}.** ${it.why}`)}</div></details></div>`;
    }).join("\n");
    return oneBlock(`<div class="pb pb-sort"><p class="pb-label">Sort it</p><div class="pb-q">${block(prompt)}</div>
${html}
<div class="pb-msg" hidden></div>
</div>`);
  });
}
