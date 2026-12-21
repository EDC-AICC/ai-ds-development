/* The sidebar, the home page cards and the Back/Next buttons are built from
   each unit's data file ({ module: { key, label, title, url, rank } }) and
   each page's `order`, so nobody writes navigation by hand. The layouts in
   src/_includes/ use these filters. */
export default function (eleventyConfig) {
  /* One unit's pages, in reading order. */
  eleventyConfig.addFilter("unitPages", (coll, key) =>
    coll.filter((p) => p.data.module && p.data.module.key === key)
      .sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99)));

  /* The front page of every unit, in home-page order (module.rank). */
  eleventyConfig.addFilter("units", (coll) =>
    coll.filter((p) => p.data.module && p.data.order === 0)
      .sort((a, b) => (a.data.module.rank ?? 99) - (b.data.module.rank ?? 99)));

  /* The pages before and after one page of a unit. */
  eleventyConfig.addFilter("adjacent", (coll, url) => {
    const i = coll.findIndex((p) => p.url === url);
    return {
      prev: i > 0 ? coll[i - 1] : null,
      next: i >= 0 && i < coll.length - 1 ? coll[i + 1] : null,
    };
  });
}
