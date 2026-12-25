import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const load = async (name) => {
  const source = await readFile(new URL(`../app/content/${name}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
};
const [{ guidePages }, { documentationPages }, { featurePages }, { trustPages }, { sectionLinks }] = await Promise.all(
  ["guides", "docs", "features", "trust", "section-links"].map(load),
);
const path = (link) => (Array.isArray(link) ? link[0] : link);
const pages = new Map([
  ...Object.entries(guidePages).map(([slug, page]) => [`/guides/${slug}`, page]),
  ...Object.entries(documentationPages).map(([slug, page]) => [`/docs/${slug}`, page]),
  ...Object.entries(featurePages).map(([slug, page]) => [`/features/${slug}`, page]),
]);
const trust = new Set(Object.keys(trustPages).map((slug) => `/${slug}`));
const component = await readFile(new URL("../app/PublicContentPage.tsx", import.meta.url), "utf8");
const isReachable = (href) => pages.has(href) || trust.has(href) || existsSync(new URL(`../app${href}/page.tsx`, import.meta.url));

test("every guide and documentation page has section links", () => {
  const expected = [...pages.keys()].filter((href) => !href.startsWith("/features/")).sort();
  assert.deepEqual(Object.keys(sectionLinks).sort(), expected);
});

test("section links name real sections and real pages", () => {
  for (const [href, sections] of Object.entries(sectionLinks)) {
    const titles = pages.get(href).sections.map((section) => section.title);
    for (const [title, entries] of Object.entries(sections)) {
      const links = entries.map(path);
      assert.ok(titles.includes(title), `${href} has no section called "${title}"`);
      assert.ok(links.length > 0 && links.length <= 4, `${href} "${title}" should have one to four links`);
      assert.equal(new Set(links).size, links.length, `${href} "${title}" repeats a link`);
      for (const link of links) {
        assert.notEqual(link, href, `${href} links to itself`);
        assert.ok(isReachable(link), `${href} "${title}" links to an unknown page: ${link}`);
      }
      // Without a label the page needs a title of its own, or the link would silently not appear.
      for (const entry of entries) {
        assert.ok(Array.isArray(entry) || pages.has(entry) || trust.has(entry) || component.includes(`"${entry}": "`), `${href} "${title}": ${entry} needs a label`);
      }
    }
  }
});

test("every guide, doc and feature is linked from at least three other pages", () => {
  const sources = new Map([...pages.keys()].map((href) => [href, new Set()]));
  for (const [href, page] of pages) for (const link of page.related) sources.get(link)?.add(href);
  for (const [href, sections] of Object.entries(sectionLinks)) for (const link of Object.values(sections).flat().map(path)) sources.get(link)?.add(href);
  const weak = [...sources].filter(([, from]) => from.size < 3).map(([href, from]) => `${href} (${from.size})`);
  assert.deepEqual(weak, []);
});

test("the Explore more strip points at real pages", async () => {
  const source = await readFile(new URL("../app/ExploreMore.tsx", import.meta.url), "utf8");
  const links = [...source.matchAll(/href: "([^"]+)"/g)].map((match) => match[1]);
  assert.ok(links.length >= 5, "one is hidden on its own page, leaving four");
  for (const link of links) assert.ok(isReachable(link), `unknown page: ${link}`);
});
