import fs from "node:fs";
import { execSync } from "node:child_process";
import markdownIt from "markdown-it";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import "prismjs/components/prism-python.js"; /* loaded before init() below extends it */

/* Also used to render markdown inside paired shortcodes, which CommonMark
   would otherwise leave alone once it is wrapped in a <div>. */
const md = markdownIt({ html: true, breaks: false, linkify: true });
/* Every table is wrapped so wide ones scroll sideways on small screens
   instead of widening the page. */
md.renderer.rules.table_open = () => '<div class="tablescroll"><table>';
md.renderer.rules.table_close = () => "</table></div>";
/* The first cell of each body row is that row's header: moving down a column,
   a screen reader then says whose value it is ("Dana Whitfield, $1,840")
   instead of the bare number. An empty first cell (a fill-in row) is left a
   plain cell. style.css keeps it looking like every other cell. */
md.renderer.rules.th_open = (tokens, idx, options, env, self) => {
  tokens[idx].attrSet("scope", "col"); /* the header row: each names its column */
  return self.renderToken(tokens, idx, options);
};
md.renderer.rules.td_open = (tokens, idx, options, env, self) => {
  const cell = tokens[idx], text = tokens[idx + 1], close = tokens[idx + 2];
  if (tokens[idx - 1].type === "tr_open" && text && text.type === "inline" && text.content.trim() && close && close.type === "td_close") {
    cell.tag = "th";
    cell.attrSet("scope", "row");
    close.tag = "th";
  }
  return self.renderToken(tokens, idx, options);
};
/* Links that leave the course site (Colab, references, partner sites) open in
   a new tab so the lesson stays where the student left it. Links between
   course pages and #anchors stay in the same tab. */
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  if (/^https?:\/\//i.test(token.attrGet("href") || "")) {
    token.attrSet("target", "_blank");
    token.attrSet("rel", "noopener");
  }
  return self.renderToken(tokens, idx, options);
};

const inline = (s) => md.renderInline((s || "").trim());
const block  = (s) => md.render((s || "").trim());
/* For shortcode arguments that land inside an HTML attribute. */
const attr = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* GitHub Pages serves a project site at /<repo>/, so the workflow passes
   ELEVENTY_PATH_PREFIX. Hand-built URLs must go through withPrefix(); the
   `| url` filter covers the rest. */
const PATH_PREFIX = process.env.ELEVENTY_PATH_PREFIX || "/";
const withPrefix = (p) =>
  ("/" + PATH_PREFIX + "/" + p).replace(/\/{2,}/g, "/");

/* Colab opens notebooks straight out of the repo. The notebooks hold this
   same value in the raw-CSV URL of their setup cell. */
const GITHUB_REPO = "EDC-AICC/ai-ds-development";
const colabUrl = (notebook) =>
  `https://colab.research.google.com/github/${GITHUB_REPO}/blob/main/notebooks/${notebook}`;

/* The commit a build came from, stamped into every page so a reviewer's
   comment records which version of the text they were reading. "-dirty"
   means the working tree had changes, so no commit matches exactly. */
function buildVersion() {
  try {
    const sha = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    const dirty = execSync("git status --porcelain", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    return dirty ? `${sha}-dirty` : sha;
  } catch (e) {
    return "unknown";
  }
}

export default function (eleventyConfig) {
  eleventyConfig.setLibrary("md", md);
  eleventyConfig.addGlobalData("build", { version: buildVersion() });

  /* Fenced code (```python) is highlighted at build time; the colors live in
     style.css so they follow the site's light/dark tokens. */
  eleventyConfig.addPlugin(syntaxHighlight, {
    init({ Prism }) {
      /* Prism's Python grammar only colors names after "def"; treat any
         name followed by "(" as a call so df.fillna(0) reads the same way. */
      Prism.languages.insertBefore("python", "punctuation", {
        "function": /\b[a-zA-Z_]\w*(?=\s*\()/,
      });
    },
  });

  /* A unit's pages in reading order. Each unit folder declares itself in its
     directory data file ({ module: { key, label, title, url } }); the shell
     layout builds the sidebar and prev/next from this, so authors never
     write navigation by hand. */
  eleventyConfig.addFilter("unitPages", (coll, key) =>
    coll.filter((p) => p.data.module && p.data.module.key === key)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99)));

  /* The front page of every unit, in home-page order (module.rank). */
  eleventyConfig.addFilter("units", (coll) =>
    coll.filter((p) => p.data.module && p.data.order === 0)
      .sort((a, b) => (a.data.module.rank ?? 99) - (b.data.module.rank ?? 99)));

  eleventyConfig.addFilter("adjacent", (coll, url) => {
    const i = coll.findIndex((p) => p.url === url);
    return {
      prev: i > 0 ? coll[i - 1] : null,
      next: i >= 0 && i < coll.length - 1 ? coll[i + 1] : null,
    };
  });

  /* Heading levels. Authors pick ### or #### under a section title for how
     big it looks, so a section can open on an h3 or h4 straight after the
     page's h1. Screen reader users move around by heading level and
     accessibility checkers fail a skipped level, so the layout runs lesson
     content through this: within each section the first heading becomes an
     h2 and deeper ones follow without gaps. Each keeps a class naming the
     level it was written as (hl-3 for ###), which is what style.css styles,
     so the page looks exactly as written. */
  eleventyConfig.addFilter("levelHeadings", (html) =>
    String(html || "").split(/(?=<div class="sectionbar")/).map((part) => {
      const stack = []; /* open outline: [{ was, now }] */
      let closing = 2;
      /* Code samples and comments can hold heading tags as text; leave them be. */
      return part.split(/(<pre\b[\s\S]*?<\/pre>|<!--[\s\S]*?-->)/i).map((chunk, n) => n % 2 ? chunk :
        chunk.replace(/<(\/?)h([1-6])\b([^>]*)>/gi, (m, slash, lvl, attrs) => {
          if (slash) return `</h${closing}>`;
          const was = Number(lvl);
          /* The section's own title is hidden once shell.js runs (the page's
             h1 shows it instead), so the section's content starts at h2. With
             scripts off, or in an LMS embed of a whole page, the title shows
             as an h2 and the content under it starts at h2 as well: flatter
             than ideal, but no level is skipped. */
          if (/\bsectiontitle\b/.test(attrs)) { closing = was; return m; }
          while (stack.length && stack[stack.length - 1].was >= was) stack.pop();
          const now = Math.min(stack.length ? stack[stack.length - 1].now + 1 : 2, 6);
          stack.push({ was, now });
          closing = now;
          const cls = /(^|\s)class=(["'])/.test(attrs)
            ? attrs.replace(/(^|\s)class=(["'])/, `$1class=$2hl-${was} `)
            : ` class="hl-${was}"${attrs}`;
          return `<h${now}${cls}>`;
        })).join("");
    }).join(""));

  /* Every link that opens a new tab says so to a screen reader: it points at
     the words "opens in a new tab", which the layouts hold once per page
     (#new-tab-note), so nothing is added to the lesson text. Done here on the
     finished page, so links written as raw HTML in a lesson are covered too. */
  eleventyConfig.addTransform("new-tab-note", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/<a\b[^>]*\btarget="_blank"[^>]*>/g, (a) =>
      /\baria-describedby=/.test(a) ? a : a.replace(/>$/, ' aria-describedby="new-tab-note">'));
  });

  /* Activities are copied verbatim: the ignore keeps their inline JS away
     from Nunjucks, and the html-only copy keeps AUTHORING.md out of the site. */
  eleventyConfig.ignores.add("src/activities/**");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/activities/*.html": "activities" });
  eleventyConfig.addPassthroughCopy("src/**/*.csv");

  eleventyConfig.addWatchTarget("src/assets/");

  eleventyConfig.addShortcode("activity", function (filename, title, height = "620px") {
    const src = withPrefix(`activities/${filename}`);
    const label = title || filename.replace(/\.html$/, "").replace(/-/g, " ");
    return `<div class="activity-embed">
  <div class="activity-header">
    <a class="activity-title" href="${src}" target="_blank" rel="noopener">${inline(label)}</a>
    <button class="activity-fullscreen-btn" type="button" title="Open fullscreen" data-fullscreen>
      <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
      Fullscreen
    </button>
  </div>
  <iframe src="${src}" title="${attr(label)}" style="height:${attr(height)}" loading="lazy" allowfullscreen></iframe>
</div>`;
  });

  /* {% video "1227479005", "Title", "m3-understand.txt" %}: a Vimeo video by
     its numeric id, kept at 16:9 at any width. The optional third argument is
     a plain-text transcript in src/assets/transcripts/ (blank line between
     paragraphs), shown in a collapsed block under the video with buttons to
     copy it or open the file. Captions are burned into these recordings, so
     site.js turns Vimeo's own caption track off. */
  eleventyConfig.addShortcode("video", function (vimeoId, title = "Video", transcript = "") {
    if (!/^\d+$/.test(String(vimeoId))) {
      throw new Error(`{% video "${vimeoId}" %} in ${this.page.inputPath} needs a numeric Vimeo id`);
    }
    const src = `https://player.vimeo.com/video/${vimeoId}?dnt=1&title=0&byline=0&portrait=0`;
    const player = `<figure class="video" role="none"><div class="video-frame"><iframe src="${src}" title="${attr(title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen data-vimeo></iframe></div></figure>`;
    if (!transcript) return player;
    const text = fs.readFileSync(`src/assets/transcripts/${transcript}`, "utf8");
    const paras = text.trim().split(/\n\s*\n/)
      .map((p) => `<p>${attr(p.replace(/\s+/g, " ").trim())}</p>`).join("\n");
    const href = withPrefix(`assets/transcripts/${transcript}`);
    return `${player}
<details class="transcript"><summary>Transcript</summary>
<div class="transcript-actions"><button type="button" class="transcript-btn" data-copy-transcript>Copy text</button><a class="transcript-btn" href="${href}" target="_blank" rel="noopener">Open as a text file</a></div>
<div class="transcript-body">
${paras}
</div></details>`;
  });

  /* {% examplecode "module-4/app.py", "Python (Streamlit)" %}: a complete code
     file from src/assets/code/, highlighted, in a block that starts closed,
     with buttons to copy the code or download the file. The code lives in its
     own file so it is copied exactly and students can download it whole. */
  eleventyConfig.addShortcode("examplecode", function (file, label = "") {
    const code = fs.readFileSync(`src/assets/code/${file}`, "utf8").replace(/\s+$/, "");
    const lang = file.endsWith(".py") ? "python" : "text";
    /* A blank line would end the HTML block for the markdown pass that runs
       after this, so each one gets an empty span. */
    const pre = syntaxHighlight.pairedShortcode(code, lang, "", { lineSeparator: "\n" }).replace(/\n(?=\n)/g, "\n<span></span>");
    const href = withPrefix(`assets/code/${file}`);
    const name = file.split("/").pop();
    const tag = label ? ` <span class="excode-lang">${attr(label)}</span>` : "";
    return `<details class="excode"><summary>See Example Code${tag}</summary>
<div class="excode-actions"><button type="button" class="transcript-btn" data-copy-code>Copy code</button><a class="transcript-btn" href="${href}" download="${attr(name)}">Download ${attr(name)}</a></div>
${pre}</details>`;
  });

  /* {% section "Title", "id" %}. The id names the section in the sidebar
     link, the URL hash, and any embed URL, so it must not change when the
     title is edited. */
  eleventyConfig.addShortcode("section", function (title, id) {
    if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) {
      throw new Error(`{% section "${title}" %} in ${this.page.inputPath} needs an id: {% section "${title}", "short-id" %} (lowercase letters, digits, hyphens)`);
    }
    /* The title is a real heading for when scripts are off and the bars
       show; with shell.js running the bar is hidden and the page's h1
       carries the section title instead. */
    return `<div class="sectionbar" data-sec="${id}"><h2 class="sectiontitle">${inline(title)}</h2></div>`;
  });

  eleventyConfig.addPairedShortcode("todo", function (content, label = "To write") {
    return `<div class="todo"><p class="todolabel">${inline(label)}</p>\n${block(content)}\n</div>`;
  });

  eleventyConfig.addShortcode("slot", function (kind, note = "", height = "220px") {
    const kinds = {
      activity: { label: "Activity", icon: "▦" },
      video:    { label: "Video",    icon: "▶" },
      notebook: { label: "Notebook", icon: "⌘" },
      figure:   { label: "Figure",   icon: "◫" },
      lesson:   { label: "Lesson",   icon: "▤" },
    };
    const k = kinds[kind] || kinds.activity;
    return `<div class="slot" style="min-height:${attr(height)}">
  <div class="slothead"><span class="sloticon" aria-hidden="true">${k.icon}</span><span class="slotlabel">${k.label}</span></div>
  <div class="slotbody">${note ? inline(note) : "Not built yet."}</div>
</div>`;
  });

  eleventyConfig.addPairedShortcode("check", function (content, hint) {
    const h = hint
      ? `<p class="think-hint">${inline(hint)}</p>`
      : "";
    return `<div class="check"><p class="check-label">Check yourself</p>${h}\n${content}\n</div>`;
  });

  eleventyConfig.addPairedShortcode("q", function (content, question) {
    return `<details class="q"><summary>${inline(question)}</summary><div class="answer">\n${block(content)}\n</div></details>`;
  });

  /* ---------- practice blocks ----------
     Four blocks an author writes as plain text in a lesson: reflect, choice,
     answer and sort. Each one renders as ordinary HTML that can be read and
     opened with no script at all (the feedback sits in <details>);
     assets/js/blocks.js adds the checking. Deleting a block from a lesson
     removes it cleanly. The README shows how to write each one. */

  /* Each block's question gets an id, so its text box is named by the
     question itself (aria-labelledby) instead of a generic "Your answer". */
  let blockCount = 0;
  const qid = () => `pbq-${++blockCount}`;
  eleventyConfig.on("eleventy.before", () => { blockCount = 0; });

  /* No blank lines, so markdown keeps the whole block as one piece of HTML. */
  const oneBlock = (html) => html.replace(/\n\s*\n/g, "\n");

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

  /* {% smalltable "Title" %} a markdown table {% endsmalltable %}
     Tables are given a minimum width so wide ones scroll sideways on a phone.
     A short table of data that a question depends on should fit the screen
     instead, with no column out of sight. The title is optional; it becomes
     the table's <caption>, which is also what a screen reader announces as
     the table's name. */
  eleventyConfig.addPairedShortcode("smalltable", function (content, title = "") {
    let html = md.render(String(content || "").trim());
    if (!html.includes("<table>")) throw new Error(`{% smalltable %} in ${this.page.inputPath} needs a markdown table inside it.`);
    if (title) html = html.replace("<table>", `<table><caption>${inline(title)}</caption>`);
    return oneBlock(`<div class="smalltable">${html}</div>`);
  });

  /* {% tablename "Name" %} a markdown table {% endtablename %}
     A table with no visible title still needs a name for a screen reader,
     which announces it on entering the table ("Data Practitioner Review
     Protocol, table, 5 rows"). The name becomes a <caption> that only a
     screen reader sees. Use the heading the table already sits under, so
     nothing new is written. A table with a visible title uses smalltable. */
  eleventyConfig.addPairedShortcode("tablename", function (content, name) {
    let html = md.render(String(content || "").trim());
    if (!html.includes("<table>")) throw new Error(`{% tablename %} in ${this.page.inputPath} needs a markdown table inside it.`);
    if (!name) throw new Error(`{% tablename %} in ${this.page.inputPath} needs a name: {% tablename "Name" %}.`);
    return oneBlock(html.replace("<table>", `<table><caption class="vh">${inline(name)}</caption>`));
  });

  /* {% reflect "Question" %}sample answer{% endreflect %}
     A question to stop and answer. The box saves nothing. */
  eleventyConfig.addPairedShortcode("reflect", function (content, question) {
    const sample = (content || "").trim();
    const reveal = sample
      ? `<details class="pb-reveal"><summary>Compare with a sample answer</summary><div class="pb-why">${block(sample)}</div></details>`
      : "";
    const id = qid();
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
    const id = qid();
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
    /* A div, not a <form>: every form on a page is a landmark to a screen
       reader, and a lesson can hold a dozen of these. blocks.js checks the
       answer on Enter or the button. The message sits in a status region
       that is on the page from the start, so its text is announced when it
       appears. */
    const id = qid();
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
      const id = qid();
      return `<div class="pb-item" data-b="${n}"><p class="pb-text" id="${id}">${inline(it.text)}</p><div class="pb-btns" role="group" aria-labelledby="${id}" hidden>${buttons}</div><details class="pb-reveal"><summary>Show the answer</summary><div class="pb-why">${block(`**${piles[n - 1]}.** ${it.why}`)}</div></details></div>`;
    }).join("\n");
    return oneBlock(`<div class="pb pb-sort"><p class="pb-label">Sort it</p><div class="pb-q">${block(prompt)}</div>
${html}
<div class="pb-msg" hidden></div>
</div>`);
  });

  /* {% callout %}, {% callout "warn" %}, {% callout "highlight" %} for a
     filled accent box, or {% callout "checkpoint", "Human Judgment Checkpoint" %}
     for a titled box (kinds: checkpoint, takeaways). */
  eleventyConfig.addPairedShortcode("callout", function (content, kind = "", title = "") {
    const t = title ? `<p class="callout-title">${inline(title)}</p>\n` : "";
    return `<div class="callout ${kind}">\n${t}${block(content)}\n</div>`;
  });

  /* Click-to-open blocks. {% fold "Title" %}…{% endfold %} is one item; wrap
     several in {% accordion %}…{% endaccordion %} to number them. */
  /* An optional third argument is said to a screen reader only, after the
     title, for a fold whose title means little on its own ("Step 1"):
     {% fold "Step 1", "of the stakeholder activity" %}. */
  eleventyConfig.addPairedShortcode("fold", function (content, title, context = "") {
    const more = context ? `<span class="vh"> ${inline(context)}</span>` : "";
    return `<details class="fold"><summary>${inline(title)}${more}</summary><div class="fold-body">\n${block(content)}\n</div></details>`;
  });
  eleventyConfig.addPairedShortcode("accordion", function (content) {
    return `<div class="accordion">\n${content}\n</div>`;
  });

  /* Optional material stays collapsed until the student opens it. */
  eleventyConfig.addPairedShortcode("optional", function (content, title) {
    return `<details class="optional"><summary><span class="pill pill-optional">Optional</span> ${inline(title)}</summary><div class="optional-body">\n${block(content)}\n</div></details>`;
  });

  /* Work that gets set up as an Assignment or Discussion in the course
     management system, presented on the page so every delivery looks the same. */
  const cmsBlock = (kind, label) =>
    function (content, title = "") {
      const h = title ? `<h4>${inline(title)}</h4>\n` : "";
      return `<div class="cms cms-${kind}"><p class="cms-label">${label}</p>\n${h}${block(content)}\n</div>`;
    };
  eleventyConfig.addPairedShortcode("assignment", cmsBlock("assignment", "Assignment"));
  eleventyConfig.addPairedShortcode("discussion", cmsBlock("discussion", "Discussion"));
  /* A hands-on exercise, presented as a card so every one looks the same. */
  eleventyConfig.addPairedShortcode("tryit", cmsBlock("tryit", "Try It"));

  /* {% tip %}…{% endtip %}: a short aside, set off with a label. */
  eleventyConfig.addPairedShortcode("tip", function (content) {
    return `<div class="tip"><p class="tip-label">Tip</p>\n${block(content)}\n</div>`;
  });

  /* {% iconbox "file.png" %}…{% endiconbox %}: a shaded box with a small
     image from src/assets/img/ on the left, for a definition or key term. */
  eleventyConfig.addPairedShortcode("iconbox", function (content, file) {
    const src = withPrefix(`assets/img/${file}`);
    return `<div class="iconbox"><img src="${src}" alt="" loading="lazy"><div class="iconbox-body">\n${block(content)}\n</div></div>`;
  });

  /* Images live in src/assets/img/. {% figure "file.png", "alt text", "caption" %} */
  eleventyConfig.addShortcode("figure", function (file, alt = "", caption = "") {
    const src = withPrefix(`assets/img/${file}`);
    const cap = caption ? `<figcaption>${inline(caption)}</figcaption>` : "";
    /* A <figure> with no caption tells a screen reader "figure" and nothing
       more, so it is announced only when it has a caption to be named by. */
    return `<figure class="figure"${cap ? "" : ' role="none"'}><img src="${src}" alt="${attr(alt)}" loading="lazy">${cap}</figure>`;
  });

  /* Lesson summary boxes, one per recurring beat of the theory segments:
     {% concept %}…{% endconcept %}, {% aihelps %}, {% aiprompt %}, {% aieval %}. */
  const lessonBox = (kind, label) =>
    function (content) {
      return `<div class="lbox lbox-${kind}"><p><strong class="lbox-label">${label}:</strong> ${inline(content)}</p></div>`;
    };
  eleventyConfig.addPairedShortcode("concept", lessonBox("concept", "Concept"));
  eleventyConfig.addPairedShortcode("aihelps", lessonBox("helps", "How AI Helps"));
  eleventyConfig.addPairedShortcode("aiprompt", lessonBox("prompt", "Example AI Prompt"));
  eleventyConfig.addPairedShortcode("aieval", lessonBox("eval", "Evaluating AI Output"));

  eleventyConfig.addPairedShortcode("notebook", function (content, title, notebook = "") {
    const link = notebook
      ? `<a class="btn-colab" href="${colabUrl(notebook)}" target="_blank" rel="noopener">Open in Colab →</a>`
      : `<a class="btn-colab is-placeholder" role="link" aria-disabled="true">Open in Colab →</a>`;
    /* The link gets its own <p>, and no blank line sits before it. Left bare
       after a blank line, markdown wrapped the link and the closing </div>
       in a <p> together, which is invalid HTML and left an empty <p> behind
       the card. */
    return `<div class="notebook"><h4>${inline(title)}</h4>\n${block(content).trim()}\n<p>${link}</p></div>`;
  });

  return {
    pathPrefix: PATH_PREFIX,
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}
