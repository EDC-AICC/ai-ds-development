/* A lesson is written as one flow with {% section "Title", "id" %} markers.
   The build wraps what follows each marker in a <section>, and the lesson
   layout (src/_includes/shell.njk) lists the sections in the sidebar. The
   page script then shows one section at a time (src/assets/js/sections.js). */
import { inline } from "./markdown.js";

/* Ids the lesson layout uses itself; a section with one of these would give
   the page two elements with the same id. */
const TAKEN = ["main", "sidebar", "sec-back", "sec-fwd", "theme-toggle", "new-tab-note"];

const MARKER = /^<div class="sectionbar" data-sec="([^"]+)"><h2 class="sectiontitle">([\s\S]*?)<\/h2><\/div>/;
const count = (html, re) => (html.match(re) || []).length;

export default function (eleventyConfig) {
  /* The id names the section in the sidebar link, the URL hash and any
     embed URL, so it must not change when the title is edited. */
  eleventyConfig.addShortcode("section", function (title, id) {
    if (!id || !/^[a-z0-9][a-z0-9-]*$/.test(id)) {
      throw new Error(`{% section "${title}" %} in ${this.page.inputPath} needs an id: {% section "${title}", "short-id" %} (lowercase letters, digits, hyphens)`);
    }
    if (TAKEN.includes(id)) {
      throw new Error(`{% section "${title}", "${id}" %} in ${this.page.inputPath}: the id "${id}" is used by the page layout. Pick another.`);
    }
    /* The title is a real heading for when scripts are off and every
       section shows. With scripts on the bar is hidden and the page's h1
       carries the section title. */
    return `<div class="sectionbar" data-sec="${id}"><h2 class="sectiontitle">${inline(title)}</h2></div>`;
  });

  /* Lesson HTML in, { html, list } out: the same HTML with each section
     wrapped, and the sections' ids and titles for the sidebar. Anything
     written before the first marker becomes a section called Introduction. */
  eleventyConfig.addFilter("splitSections", function (html) {
    const where = this.page.inputPath;
    const list = [];
    const out = String(html || "").split(/(?=<div class="sectionbar" data-sec=")/).map((part) => {
      if (!part.trim()) return part;
      const m = MARKER.exec(part);
      const id = m ? m[1] : "introduction";
      /* the title as plain text, for an attribute and for the sidebar link */
      const title = m ? m[2].replace(/<[^>]+>/g, "").trim() : "Introduction";
      if (list.some((s) => s.id === id)) {
        throw new Error(`${where} has two sections with the id "${id}". Each section on a page needs its own.`);
      }
      /* A marker inside a fold or a callout would end the section halfway
         through that block and break the page. */
      if (count(part, /<(div|details)\b/g) !== count(part, /<\/(div|details)>/g)) {
        throw new Error(`${where}: the section "${title}" starts or ends inside another block. A {% section %} marker goes between blocks, on a line of its own.`);
      }
      list.push({ id, title });
      return `<section data-sec="${id}" data-title="${title}">\n${part.trimEnd()}\n</section>\n`;
    }).join("");
    return { html: out, list };
  });
}
