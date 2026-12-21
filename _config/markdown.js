/* How markdown becomes HTML. One renderer serves the pages and the text
   written inside snippets. */
import markdownIt from "markdown-it";

export const md = markdownIt({ html: true, breaks: false, linkify: true });

/* Tables are wrapped so a wide one scrolls sideways on a small screen
   instead of widening the page. */
md.renderer.rules.table_open = () => '<div class="tablescroll"><table>';
md.renderer.rules.table_close = () => "</table></div>";

/* Header cells name their column for a screen reader. */
md.renderer.rules.th_open = (tokens, idx, options, env, self) => {
  tokens[idx].attrSet("scope", "col");
  return self.renderToken(tokens, idx, options);
};

/* The first cell of each body row is that row's header, so a screen reader
   moving down a column says whose value it is ("Dana Whitfield, $1,840").
   An empty first cell (a fill-in row) stays a plain cell. style.css keeps
   the header cell looking like every other cell. */
md.renderer.rules.td_open = (tokens, idx, options, env, self) => {
  const cell = tokens[idx], text = tokens[idx + 1], close = tokens[idx + 2];
  if (tokens[idx - 1].type === "tr_open" && text && text.type === "inline" && text.content.trim() && close && close.type === "td_close") {
    cell.tag = "th";
    cell.attrSet("scope", "row");
    close.tag = "th";
  }
  return self.renderToken(tokens, idx, options);
};

/* Links that leave the course site open in a new tab, so the lesson stays
   where the student left it. Links between course pages stay in the tab. */
md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  if (/^https?:\/\//i.test(token.attrGet("href") || "")) {
    token.attrSet("target", "_blank");
    token.attrSet("rel", "noopener");
  }
  return self.renderToken(tokens, idx, options);
};

/* Markdown inside a snippet: CommonMark leaves text alone once it is wrapped
   in a <div>, so snippets render their own. inline() is for one line (a
   title), block() for paragraphs. */
export const inline = (s) => md.renderInline((s || "").trim());
export const block = (s) => md.render((s || "").trim());

/* For a snippet argument that lands inside an HTML attribute. */
export const attr = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* A snippet's HTML goes through markdown once more with the rest of the
   page, and a blank line would end the HTML block there. Removing blank
   lines keeps the snippet in one piece. */
export const oneBlock = (html) => html.replace(/\n\s*\n/g, "\n");
