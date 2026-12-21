/* The site's build settings. The work is in _config/, one file per job:

     markdown.js         how markdown becomes HTML (tables, links)
     snippets.js         {% figure %}, {% fold %}, {% callout %} and the rest
     practice-blocks.js  {% reflect %}, {% choice %}, {% answer %}, {% sort %}
     sections.js         {% section %}, and wrapping each section of a lesson
     navigation.js       sidebar, home page cards and Back/Next, from page data
     accessibility.js    heading levels and the "opens in a new tab" note
     paths.js            the URL prefix on GitHub Pages, and Colab links */
import { execSync } from "node:child_process";
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";
import "prismjs/components/prism-python.js"; /* loaded before init() below extends it */

import { md } from "./_config/markdown.js";
import { PATH_PREFIX } from "./_config/paths.js";
import snippets from "./_config/snippets.js";
import practiceBlocks from "./_config/practice-blocks.js";
import sections from "./_config/sections.js";
import navigation from "./_config/navigation.js";
import accessibility from "./_config/accessibility.js";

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

  snippets(eleventyConfig);
  practiceBlocks(eleventyConfig);
  sections(eleventyConfig);
  navigation(eleventyConfig);
  accessibility(eleventyConfig);

  /* Activities are copied verbatim: the ignore keeps their inline JS away
     from Nunjucks, and the html-only copy keeps AUTHORING.md out of the site. */
  eleventyConfig.ignores.add("src/activities/**");
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/activities/*.html": "activities" });
  eleventyConfig.addPassthroughCopy("src/**/*.csv");

  eleventyConfig.addWatchTarget("src/assets/");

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
