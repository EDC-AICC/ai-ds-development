/* Two fixes applied to finished HTML, so authors need not think about them
   and raw HTML in a lesson is covered too. */
export default function (eleventyConfig) {
  /* Heading levels. Authors pick ### or #### for how big a heading looks,
     so a section can open on an h3 straight after the page's h1. Screen
     reader users move around by heading level, and a skipped level fails
     an accessibility check. So within each section the first heading
     becomes an h2 and deeper ones follow without gaps. Each keeps a class
     naming the level it was written as (hl-3 for ###), which is what
     style.css styles, so the page looks exactly as written. */
  eleventyConfig.addFilter("levelHeadings", (html) =>
    String(html || "").split(/(?=<div class="sectionbar")/).map((part) => {
      const stack = []; /* open outline: [{ was, now }] */
      let closing = 2;
      /* Code samples and comments can hold heading tags as text; leave them be. */
      return part.split(/(<pre\b[\s\S]*?<\/pre>|<!--[\s\S]*?-->)/i).map((chunk, n) => n % 2 ? chunk :
        chunk.replace(/<(\/?)h([1-6])\b([^>]*)>/gi, (m, slash, lvl, attrs) => {
          if (slash) return `</h${closing}>`;
          const was = Number(lvl);
          /* The section's own title is left as written. The page's h1 shows
             it once the page script runs; with scripts off, or in an embed
             of a whole page, it shows as an h2 with the section's content
             starting at h2 too, which is flat but skips no level. */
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

  /* Every link that opens a new tab says so to a screen reader. It points
     at the words "opens in a new tab", which each layout holds once
     (#new-tab-note), so nothing is added to the lesson text. */
  eleventyConfig.addTransform("new-tab-note", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/<a\b[^>]*\btarget="_blank"[^>]*>/g, (a) =>
      /\baria-describedby=/.test(a) ? a : a.replace(/>$/, ' aria-describedby="new-tab-note">'));
  });
}
