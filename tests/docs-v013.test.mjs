import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { docManifest, docNavigation } from "../app/docs/manifest.ts";
import { fetchBuiltWorker } from "./helpers/built-worker.mjs";

function decodeHtmlText(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, codePoint) => String.fromCodePoint(Number.parseInt(codePoint, 16)))
    .replace(/&#([0-9]+);/g, (_, codePoint) => String.fromCodePoint(Number(codePoint)))
    .replaceAll("&quot;", "\"")
    .replaceAll("&apos;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

const visibleText = (html) => decodeHtmlText(html.replace(/<[^>]*>/g, ""));

async function page(path) {
  const response = await fetchBuiltWorker(path, { headers: { Accept: "text/html" } });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  return { html, text: visibleText(html) };
}

test("wires the v0.13.0 Helix and Lua guides into every docs index", async () => {
  for (const [id, href] of [["helix", "/docs/editor/helix"], ["lua-plugins", "/docs/plugins/lua"]]) {
    const entry = docManifest.find((item) => item.id === id);
    assert.equal(entry?.href, href);
    assert.equal(entry?.minVersion, "v0.13.0");
    assert.ok(docNavigation.some((group) => group.items.some((item) => item.href === href)), href);
  }

  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.match(sitemap, /https:\/\/getred\.dev\/docs\/editor\/helix</);
  assert.match(sitemap, /https:\/\/getred\.dev\/docs\/plugins\/lua</);

  const index = await (await fetchBuiltWorker("/llms.txt")).text();
  assert.match(index, /https:\/\/getred\.dev\/docs\/editor\/helix\.md/);
  assert.match(index, /https:\/\/getred\.dev\/docs\/plugins\/lua\.md/);

  const markdown = await fetchBuiltWorker("/docs/plugins/lua.md");
  assert.equal(markdown.status, 200);
  assert.match(await markdown.text(), /```lua\n/);

  const { html: landing } = await page("/docs");
  assert.match(landing, /href="\/docs\/editor\/helix"/);
  assert.match(landing, /href="\/docs\/plugins\/lua"/);
});

test("documents Helix editing as opt-in", async () => {
  const { html, text } = await page("/docs/editor/helix");
  assert.match(html, /Requires Red v0\.13\.0\+/);
  assert.match(text, /editing_model = "helix"/);
  assert.match(text, /red -c editing_model=helix/);
  assert.match(text, /Vim stays the default/);
  assert.match(text, /Helix 25\.07\.1/);
});

test("documents Lua plugin authoring with highlighted Lua examples", async () => {
  const { html, text } = await page("/docs/plugins/lua");
  assert.match(html, /data-language="lua" data-grammar="lua"/);
  assert.match(text, /red plugin new say-hello/);
  assert.match(text, /red_api = "\^0\.23\.0"/);
  assert.match(text, /red plugin try say-hello SayHello/);
  assert.match(text, /red plugin skill show author/);

  const plugins = await page("/docs/plugins");
  assert.match(plugins.text, /red --eject plugins\/fidget\.lua/);
  assert.doesNotMatch(plugins.text, /fidget\.hk/);
  assert.doesNotMatch(plugins.text, /process = \["rg"\]/);

  const husk = await page("/docs/husk");
  assert.match(husk.text, /Lua is the default from Red v0\.13\.0/);

  const forAgents = await page("/docs/for-agents");
  assert.match(forAgents.html, /href="\/docs\/plugins\/lua"/);
  assert.match(forAgents.text, /red plugin skill show author/);
});

test("covers the v0.12.0 and v0.13.0 install, agent, and editor changes", async () => {
  const install = (await page("/docs/getting-started/install")).text;
  assert.match(install, /nix run github:codersauce\/red/);
  assert.match(install, /scoop install codersauce\/red-editor/);
  assert.match(install, /red-editor_\*_amd64\.deb/);

  const agent = (await page("/docs/agent")).text;
  assert.match(agent, /backend = "claude"/);
  assert.match(agent, /claude auth login/);
  assert.match(agent, /Claude Code 2\.1\.322/);
  assert.match(agent, /:AgentModel/);
  assert.match(agent, /:AgentSessions/);

  const search = (await page("/docs/editor/search")).text;
  assert.doesNotMatch(search, /install ripgrep/);
  assert.match(search, /FFF/);
  assert.match(search, /\+hidden/);
  assert.match(search, /Reset filters/);

  const markdown = (await page("/docs/editor/markdown")).text;
  assert.match(markdown, /:MarkdownOutline/);
  assert.match(markdown, /:ycb/);
  assert.match(markdown, /markdown_mermaid/);

  assert.match((await page("/docs/git")).text, /:GitDiff main\.\.feature/);
  assert.match((await page("/docs/themes")).text, /"extends": "red\.json"/);
  assert.match((await page("/docs/themes")).text, /light_theme = "red-light\.json"/);
  const configuration = (await page("/docs/configuration")).text;
  assert.match(configuration, /shiftwidth = 4/);
  assert.match(configuration, /editing_model = "helix"/);
  assert.match((await page("/docs/sessions")).text, /scratchpads/);
  const cli = (await page("/docs/reference/cli")).text;
  assert.match(cli, /red completions bash/);
  assert.match(cli, /red plugin api search QUERY/);
});
