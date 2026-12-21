/* Where things live once the site is published. */

/* GitHub Pages serves the site at /<repo>/, so the deploy workflow sets
   ELEVENTY_PATH_PREFIX. A URL built by hand in a snippet goes through
   withPrefix(); in a template the `| url` filter does the same. */
export const PATH_PREFIX = process.env.ELEVENTY_PATH_PREFIX || "/";
export const withPrefix = (p) =>
  ("/" + PATH_PREFIX + "/" + p).replace(/\/{2,}/g, "/");

/* Colab opens notebooks straight out of the repo. Each notebook holds this
   same repo name in the raw-CSV URL of its setup cell. */
const GITHUB_REPO = "EDC-AICC/ai-ds-development";
export const colabUrl = (notebook) =>
  `https://colab.research.google.com/github/${GITHUB_REPO}/blob/main/notebooks/${notebook}`;
