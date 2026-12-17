import assert from "node:assert/strict";
import test from "node:test";
import { unified } from "unified";
import rehypeParse from "rehype-parse";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import { docManifest, docNavigation } from "../app/docs/manifest.ts";
import { fetchBuiltWorker } from "./helpers/built-worker.mjs";

function collect(node, predicate, found = []) {
  if (predicate(node)) found.push(node);
  for (const child of node.children ?? []) collect(child, predicate, found);
  return found;
}

test("every documentation page advertises its export and discovery index", async () => {
  for (const page of docManifest) {
    const response = await fetchBuiltWorker(page.href, { headers: { Accept: "text/html" } });
    assert.equal(response.status, 200, page.href);
    const tree = unified().use(rehypeParse).parse(await response.text());
    const nodes = collect(tree, (node) => node.type === "element");
    assert.ok(nodes.some((node) => node.tagName === "link" && node.properties.rel?.includes("alternate")
      && node.properties.type === "text/markdown"
      && new URL(node.properties.href, "https://getred.dev").pathname === `${page.href}.md`), page.href);
    assert.ok(nodes.some((node) => node.tagName === "a" && node.properties.href === `${page.href}.md`), page.href);
    assert.ok(nodes.some((node) => node.tagName === "a" && node.properties.href === "/llms.txt"), page.href);
    assert.equal(nodes.filter((node) => node.properties.className?.includes("docs-markdown-controls")).length, 1, page.href);
  }
});

test("every discovery link resolves and each guide appears exactly once", async () => {
  const index = await fetchBuiltWorker("/llms.txt");
  const tree = unified().use(remarkParse).parse(await index.text());
  const links = collect(tree, (node) => node.type === "link");
  for (const page of docManifest) {
    assert.equal(links.filter((node) => node.url === `https://getred.dev${page.href}.md`).length, 1, page.href);
  }
  for (const link of links) {
    const url = new URL(link.url);
    assert.equal(url.origin, "https://getred.dev");
    const response = await fetchBuiltWorker(url.pathname, { headers: { Accept: "text/html" } });
    assert.equal(response.status, 200, link.url);
  }
});

test("the docs sidebar lists every docs page", () => {
  const listed = new Set(docNavigation.flatMap((group) => group.items.map((item) => item.href)));
  const missing = docManifest.filter((page) => page.slug !== "" && !listed.has(page.href)).map((page) => page.href);
  assert.deepEqual(missing, []);
});

test("published language IDs match their source links and exclude local examples", async () => {
  const response = await fetchBuiltWorker("/docs/languages/supported.md");
  assert.equal(response.status, 200);
  const tree = unified().use(remarkParse).use(remarkGfm).parse(await response.text());
  const rows = collect(tree, (node) => node.type === "tableRow");
  const ids = new Set();
  for (const row of rows) {
    const [id] = collect(row, (node) => node.type === "inlineCode" && node.value.endsWith("-language"));
    if (!id) continue;
    const [link] = collect(row, (node) => node.type === "link");
    const slug = id.value.slice(0, -"-language".length);
    assert.equal(link?.url, `https://github.com/codersauce/red-language-packs/tree/main/packs/${slug}`);
    assert.ok(!ids.has(id.value), id.value);
    ids.add(id.value);
  }
  assert.ok(ids.has("go-language"));
  assert.ok(!ids.has("python-language"));
  assert.ok(!ids.has("elm-language"));
});

test("the Elm walkthrough keeps installation and native approval in separate copy blocks", async () => {
  const response = await fetchBuiltWorker("/docs/languages/add.md");
  assert.equal(response.status, 200);
  const tree = unified().use(remarkParse).parse(await response.text());
  assert.ok(collect(tree, (node) => node.type === "link").some((link) =>
    link.url === "https://github.com/codersauce/red-language-packs/blob/main/.agents/skills/add-red-language/SKILL.md"));
  assert.ok(collect(tree, (node) => node.type === "code").some((block) => block.value.includes("Use $add-red-language")));
  const blocks = collect(tree, (node) => node.type === "code" && node.lang === "shell").map((node) => node.value);
  const install = blocks.indexOf("red plugin install --path packs/elm");
  const approval = blocks.findIndex((block) => block.startsWith("red language trust elm\n"));
  assert.ok(install >= 0 && approval > install);
  assert.ok(blocks.slice(0, install).some((block) => block.includes("scripts/build_grammar.py elm")));
  assert.ok(blocks.slice(approval).some((block) => block.includes("red plugin remove elm-language")));
});
