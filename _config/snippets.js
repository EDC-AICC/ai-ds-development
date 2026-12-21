/* The snippets authors write in a lesson: {% figure %}, {% fold %},
   {% callout %} and the rest. The README lists them with examples. Each one
   returns the HTML for its block; style.css has a matching rule for each. */
import fs from "node:fs";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import { md, inline, block, attr, oneBlock } from "./markdown.js";
import { withPrefix, colabUrl } from "./paths.js";

export default function (eleventyConfig) {
  /* {% activity "file.html", "Title", "600px" %}: an activity from
     src/activities/ in a frame, with a title bar and a fullscreen button. */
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
    /* oneBlock() would remove the code's own blank lines, so each one gets
       an empty span instead (see oneBlock in markdown.js). */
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
    /* A real heading, for when scripts are off and the bars show. With
       shell.js running the bar is hidden and the page's h1 carries the
       section title. */
    return `<div class="sectionbar" data-sec="${id}"><h2 class="sectiontitle">${inline(title)}</h2></div>`;
  });

  /* {% check "hint" %} groups several {% q "Question?" %}…{% endq %}
     click-to-reveal answers under a "Check yourself" label. */
  eleventyConfig.addPairedShortcode("check", function (content, hint) {
    const h = hint
      ? `<p class="think-hint">${inline(hint)}</p>`
      : "";
    return `<div class="check"><p class="check-label">Check yourself</p>${h}\n${content}\n</div>`;
  });

  eleventyConfig.addPairedShortcode("q", function (content, question) {
    return `<details class="q"><summary>${inline(question)}</summary><div class="answer">\n${block(content)}\n</div></details>`;
  });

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

  /* {% callout %}, {% callout "warn" %}, {% callout "highlight" %} for a
     filled accent box, or {% callout "checkpoint", "Human Judgment Checkpoint" %}
     for a titled box (kinds: checkpoint, takeaways). */
  eleventyConfig.addPairedShortcode("callout", function (content, kind = "", title = "") {
    const t = title ? `<p class="callout-title">${inline(title)}</p>\n` : "";
    return `<div class="callout ${kind}">\n${t}${block(content)}\n</div>`;
  });

  /* Click-to-open blocks. {% fold "Title" %}…{% endfold %} is one item; wrap
     several in {% accordion %}…{% endaccordion %} to number them. An optional
     second argument is said to a screen reader only, after the title, for a
     fold whose title means little on its own:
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

  /* {% assignment "Title" %} and {% discussion "Title" %}: work that gets
     set up as an Assignment or Discussion in the course management system,
     shown on the page so every delivery looks the same. */
  const cmsBlock = (kind, label) =>
    function (content, title = "") {
      const h = title ? `<h4>${inline(title)}</h4>\n` : "";
      return `<div class="cms cms-${kind}"><p class="cms-label">${label}</p>\n${h}${block(content)}\n</div>`;
    };
  eleventyConfig.addPairedShortcode("assignment", cmsBlock("assignment", "Assignment"));
  eleventyConfig.addPairedShortcode("discussion", cmsBlock("discussion", "Discussion"));
  /* {% tryit %}: a hands-on exercise, as the same kind of card. */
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

  /* {% notebook "Title", "file.ipynb" %}…{% endnotebook %}: a card with an
     "Open in Colab" link for a notebook in notebooks/. */
  eleventyConfig.addPairedShortcode("notebook", function (content, title, notebook = "") {
    const link = notebook
      ? `<a class="btn-colab" href="${colabUrl(notebook)}" target="_blank" rel="noopener">Open in Colab →</a>`
      : `<a class="btn-colab is-placeholder" role="link" aria-disabled="true">Open in Colab →</a>`;
    /* The link sits in its own <p> with no blank line before it. Otherwise
       markdown wraps the link and the closing </div> in one <p>, which is
       invalid HTML. */
    return `<div class="notebook"><h4>${inline(title)}</h4>\n${block(content).trim()}\n<p>${link}</p></div>`;
  });
}
