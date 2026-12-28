import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";
import { docManifest } from "../app/docs/manifest.ts";

const installerManifest = JSON.parse(await readFile(new URL("../public/installers.json", import.meta.url), "utf8"));
const publishedVersion = `v${installerManifest.version}`;
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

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

function visibleText(html) {
  return decodeHtmlText(html.replace(/<[^>]*>/g, ""));
}

const publicOrigins = [
  "https://getred.dev",
  "https://getrededitor.com",
  "https://red-editor.fcoury.chatgpt.site",
  "https://rededitor.dev",
  "https://rededitor.app",
];

function pngDimensions(bytes) {
  assert.equal(bytes.toString("ascii", 1, 4), "PNG");
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

async function render(path = "/", origin = "https://getred.dev", method = "GET") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${Math.random()}`);
  const { default: worker } = await import(workerUrl.href);
  const url = new URL(path, origin);
  return worker.fetch(
    new Request(url, {
      method,
      headers: {
        accept: "text/html",
        "x-forwarded-host": url.host,
        "x-forwarded-proto": url.protocol.slice(0, -1),
      },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("names the glibc version that the linked Revide for Linux needs", async () => {
  const html = await (await render()).text();
  // Revide 0.18.0 is the last release that needs more than glibc 2.34.
  const glibc = publishedVersion === "v0.18.0" ? "2.43" : "2.34";
  assert.ok(visibleText(html).includes(`x86_64 · glibc ${glibc}+ · tar.gz`));
});

test("offers the same Revide downloads on the homepage and in the install guide", async () => {
  const html = await (await render()).text();
  const guide = await (await render("/docs/getting-started/install")).text();
  assert.doesNotMatch(html, /\{\{\w+\}\}/);
  assert.match(html, /href="\/docs\/getting-started\/install#revide"/);
  assert.match(guide, /id="revide"/);
  assert.match(guide, /install-linux.sh/);
  const updating = await (await render("/docs/getting-started/updating")).text();
  assert.match(updating, /id="update-revide"/);
  assert.match(updating, /Software Update/);
  assert.match(guide, /href="\/#revide"/);
  assert.match(html, /id="revide"/);
  const packages = source => [...source.matchAll(/href="(https:\/\/github\.com\/codersauce\/red\/releases\/download\/[^"]+\/revide-[^"]+)"/g)]
    .map(match => match[1]).sort();
  assert.equal(new Set(packages(html)).size, 4);
  assert.deepEqual(packages(html), packages(guide));
  for (const url of packages(html)) assert.ok(url.includes(`/download/${publishedVersion}/`));

  const head = await render("/", "https://getred.dev", "HEAD");
  assert.equal(head.status, 200);
  assert.match(head.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.equal(await head.text(), "");
});

test("preserves direct links to the recordings, cursor effects and guides", async () => {
  const html = await (await render()).text();
  const names = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const ids = new Set(names);
  assert.equal(ids.size, names.length, "homepage IDs must be unique");
  for (const name of ["editing", "markdown", "agent", "terminals", "flare", "helix", "explore", "git", "sessions", "motion", "install"]) {
    assert.ok(ids.has(name), name);
    assert.ok(html.includes(`href="#${name}"`), name);
  }
  const docs = new Set(docManifest.map(page => page.href));
  for (const [, path] of html.matchAll(/href="(\/docs[^"#]*)/g)) assert.ok(docs.has(path), path);
  for (const [, fragment] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(fragment), fragment);
  const effects = [...html.matchAll(/data-effect="([^"]+)"/g)].map(match => match[1]).sort();
  assert.deepEqual(effects, ["pixiedust", "railgun", "ripple", "sonicboom", "torpedo", "wireframe"]);
});

test("serves the terminal and desktop homepage and keeps docs and releases", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /Vim keys\.<br><em>Agent inside\.<\/em><br>One binary\./);
  assert.match(html, /The agent works <em>through<\/em> your editor/);
  assert.match(html, /href="\/docs"/);
  assert.match(html, /href="\/releases"/);
  assert.match(html, /\/video\/home\/a-agent\.mp4/);
  assert.match(html, /\/media\/a-agent-poster\.jpg/);
  assert.match(html, /id="hero-install"[^>]*data-copy="curl -fsS https:\/\/getred\.dev\/install\.sh \| sh"/);
  assert.match(html, /brew install codersauce\/tap\/red/);
  assert.match(html, /https:\/\/getred\.dev\/install\.sh/);
  assert.match(html, /https:\/\/getred\.dev\/install\.ps1/);

  const docsResponse = await render("/docs");
  assert.equal(docsResponse.status, 200);
  const docs = await docsResponse.text();
  assert.match(docs, /Use Red/);
  assert.match(docs, /\/docs\/getting-started\/install/);
  assert.match(docs, /\/docs\/agent/);

  const agentResponse = await render("/docs/agent");
  assert.equal(agentResponse.status, 200);
  assert.match(await agentResponse.text(), /unsaved, undoable/i);
  const gitResponse = await render("/docs/git");
  assert.equal(gitResponse.status, 200);
  assert.match(await gitResponse.text(), /Git workspace/i);

  const releasesResponse = await render("/releases");
  assert.equal(releasesResponse.status, 200);
  const releases = await releasesResponse.text();
  assert.match(releases, /Latest published/i);
  assert.match(releases, new RegExp(escapeRegExp(publishedVersion)));
  assert.match(releases, /Available now/i);
  const versions = [...releases.matchAll(/<h2>(v\d+\.\d+\.\d+)<\/h2>/g)].map((match) => match[1]);
  assert.deepEqual(versions, ["v0.18.1", "v0.18.0", "v0.17.0", "v0.16.3", "v0.16.2", "v0.16.1", "v0.16.0", "v0.15.1", "v0.15.0", "v0.14.0", "v0.13.1", "v0.13.0", "v0.12.0", "v0.11.1", "v0.11.0", "v0.10.0", "v0.9.1", "v0.9.0", "v0.8.2", "v0.8.1", "v0.8.0"]);
  assert.match(releases, /Talk to your editor\. Watch your agent\./);
  assert.match(releases, /Blood is Red/);
  for (const version of versions) {
    assert.match(releases, new RegExp(`id="release-${version.replaceAll(".", "-")}"`));
    assert.match(releases, new RegExp(`https://github.com/codersauce/red/releases/tag/${escapeRegExp(version)}`));
  }
  assert.match(releases, /Revide keeps itself up to date/);
  assert.match(releases, /Jump to a folder in Neo-tree/);
  assert.match(releases, /Find missing imports with Rust Glancer/);
  assert.match(releases, /Jump to a type from documentation/);
  assert.match(releases, /Find out why navigation failed/);
  assert.match(releases, /Meet Revide/);
  const desktop = await (await render("/docs/getting-started/install")).text();
  for (const asset of ["aarch64-apple-darwin.zip", "x86_64-apple-darwin.zip", "x86_64-pc-windows-msvc-setup.exe", "x86_64-unknown-linux-gnu.tar.gz"]) {
    assert.ok(desktop.includes(`/releases/download/${publishedVersion}/revide-${asset}`));
  }
  assert.match(releases, /Use TypeScript and ESLint together/);
  assert.match(releases, /Write plugins in your language/);
  assert.match(releases, /Query and transform JSON with JSON Workbench/);
  assert.match(releases, /Update from the editor or terminal/);
  assert.match(releases, /Browse a directory in an editor window/);
  assert.doesNotMatch(releases, /releases\/tag\/v0\.7/);
  assert.match(releases, /Make room for long paths in pickers/);
  assert.match(releases, /Save and quit after formatting finishes/);
  assert.doesNotMatch(releases, /not included in the latest published release yet/i);

  const updating = await render("/docs/getting-started/updating");
  assert.equal(updating.status, 200);
  const updateGuide = await updating.text();
  const updateText = visibleText(updateGuide);
  assert.match(updateText, /red update --check/);
  assert.match(updateText, /Migrate an older standalone installation/);
  assert.match(updateText, /mode = "off"/);
  assert.match(updateText, /Choose when updates install/);
  assert.match(updateText, /mode = "notify"/);
  assert.match(updateText, /minisign -Vm SHA256SUMS\.txt/);

  const agentText = visibleText(await (await render("/docs/agent")).text());
  assert.match(agentText, /Continue a previous conversation/);
  assert.match(agentText, /:AgentSessions/);
  assert.match(agentText, /All Codex/);
  const configurationText = visibleText(await (await render("/docs/configuration")).text());
  assert.match(configurationText, /Copy over SSH, Herdr, and tmux/);
  const troubleshootingText = visibleText(await (await render("/docs/troubleshooting")).text());
  assert.match(troubleshootingText, /:jobs/);

  const navigation = await (await render("/docs/editor/navigation")).text();
  assert.match(navigation, /Alt-p/);
  assert.match(navigation, /F4/);
  const languages = await (await render("/docs/languages")).text();
  assert.match(visibleText(languages), /red plugin remove blood-language/);
  assert.match(languages, /format-on-save is pending/);
  assert.match(languages, /\/docs\/languages\/typescript-eslint/);

  const tsEslintResponse = await render("/docs/languages/typescript-eslint");
  assert.equal(tsEslintResponse.status, 200);
  const tsEslint = await tsEslintResponse.text();
  const tsEslintText = visibleText(tsEslint);
  assert.match(tsEslintText, /Available in Red v0\.9\.0 and later/);
  assert.match(tsEslintText, /vscode-eslint-language-server/);
  assert.match(tsEslintText, /typescript-language-server/);
  assert.match(tsEslintText, /Disable @typescript-eslint\/no-unused-vars for this line/);

  const plugins = await (await render("/docs/plugins")).text();
  assert.match(plugins, /\/docs\/plugins\/json-rpc/);

  const jsonRpcResponse = await render("/docs/plugins/json-rpc");
  assert.equal(jsonRpcResponse.status, 200);
  const jsonRpc = await jsonRpcResponse.text();
  const jsonRpcText = visibleText(jsonRpc);
  assert.match(jsonRpcText, /Available in Red v0\.9\.0 and later/);
  assert.match(jsonRpcText, /red\/DocumentSnapshot/);
  assert.match(jsonRpcText, /red\/DocumentApply/);
  assert.match(jsonRpcText, /red\/DocumentUndo/);
  assert.match(jsonRpcText, /Array\.from\(text\)\.length/);
  assert.match(jsonRpcText, /red\/DocumentWatch/);
  assert.match(jsonRpcText, /markdown-outline\/plugin\.ts/);
  assert.match(jsonRpcText, /markdown-outline\/plugin\.py/);

  assert.equal(versions[0], publishedVersion);
});

test("syntax-highlights every documentation example without changing its text", async () => {
  const docsSource = (await Promise.all(["../app/docs/content.tsx", "../app/docs/_components/ForAgents.tsx", "../app/docs/_components/AgentDocs.tsx", "../app/docs/_components/JsonRpcGuide.tsx", "../app/docs/_components/LanguageGuides.tsx", "../app/docs/_components/MarginNotesTutorial.tsx", "../app/docs/page.tsx"].map((path) => readFile(new URL(path, import.meta.url), "utf8")))).join("\n");
  const guidePaths = docManifest.map((page) => page.href);
  const expectedBlocks = [...docsSource.matchAll(/<CodeBlock language="([^"]+)"/g)];
  const expectedInline = [...docsSource.matchAll(/<InlineCode language="([^"]+)"/g)];
  let renderedBlocks = 0;
  let renderedInline = 0;
  let darkBlocks = 0;
  let commandFrames = 0;

  for (const path of guidePaths) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.doesNotMatch(html, /<pre(?! class="syntax-block")/, path);

    for (const match of html.matchAll(/<pre class="syntax-block" data-language="([^"]+)" data-grammar="([^"]+)"><code>([\s\S]*?)<\/code><\/pre>/g)) {
      const [, language, grammar, code] = match;
      assert.ok(visibleText(code).length > 0, `${path}: empty ${language} block`);
      if (language === "text") {
        assert.equal(grammar, "plaintext");
        assert.doesNotMatch(code, /syntax-token/);
      } else {
        // Command bars are black in both themes, so only they use the dark palette.
        assert.match(code, /class="syntax-token syntax-token-(?:theme|dark)"/);
        if (code.includes("syntax-token-dark")) darkBlocks += 1;
        assert.match(code, /--syntax-dark:/);
        assert.match(code, /--syntax-light:/);
      }
      renderedBlocks += 1;
    }
    commandFrames += html.split('class="code-frame code-frame-command"').length - 1;

    for (const match of html.matchAll(/<code class="syntax-inline" data-language="([^"]+)" data-grammar="([^"]+)">([\s\S]*?)<\/code>/g)) {
      const [, language, , code] = match;
      assert.ok(visibleText(code).length > 0, `${path}: empty ${language} inline expression`);
      assert.match(code, /class="syntax-token syntax-token-theme"/);
      assert.match(code, /--syntax-dark:/);
      assert.match(code, /--syntax-light:/);
      renderedInline += 1;
    }
  }

  assert.equal(renderedBlocks, expectedBlocks.length);
  assert.equal(darkBlocks, commandFrames);
  assert.ok(commandFrames > 0);

  const pluginGuide = await (await render("/docs/plugins/json-rpc")).text();
  assert.match(pluginGuide, /<div class="code-frame" data-title="markdown-outline\/plugin\.py"><div class="code-frame-header" data-doc-ignore="true">/);
  assert.match(pluginGuide, /<span class="code-frame-language">Python<\/span>/);
  assert.match(pluginGuide, /class="code-frame-copy"[^>]*aria-label="Copy markdown-outline\/plugin\.py"/);
  assert.equal(renderedInline, expectedInline.length);

  const installGuide = await (await render("/docs/getting-started/install")).text();
  assert.equal([...installGuide.matchAll(/<code data-language="(?:shell|powershell)">/g)].length, 3);
  assert.match(installGuide, /<code>~\/.local\/bin\/red<\/code>/);

  const huskGuide = await (await render("/docs/husk")).text();
  assert.match(huskGuide, /data-language="husk" data-grammar="rust"/);
  assert.match(huskGuide, /<code>hello\.hk<\/code>/);

  const firstSession = await (await render("/docs/getting-started/first-session")).text();
  assert.match(firstSession, /data-language="red-command" data-grammar="vimscript"/);
});

test("gives every guide section a unique id and shows version badges from the manifest", async () => {
  for (const page of docManifest.filter((entry) => entry.href !== "/docs")) {
    const html = await (await render(page.href)).text();
    const article = html.slice(html.indexOf('<div class="docs-body">'), html.indexOf('<nav class="docs-pagination"'));
    const headings = [...article.matchAll(/<h2([^>]*)>/g)].map(([, attributes]) => /id="([^"]+)"/.exec(attributes)?.[1]);
    assert.ok(headings.length > 0, page.href);
    assert.ok(headings.every(Boolean), `${page.href}: section without an id`);
    assert.equal(new Set(headings).size, headings.length, `${page.href}: duplicate section id`);
    assert.match(html, /<aside class="docs-toc-column">/, page.href);
    const badge = /<span class="docs-version" data-doc-ignore="true">Requires Red (v[\d.]+)\+<\/span>/.exec(html)?.[1];
    assert.equal(badge, page.minVersion, page.href);
  }
});

test("keeps the syntax highlighter out of browser chunks", async () => {
  const assets = new URL("../dist/client/assets/", import.meta.url);
  const chunks = (await readdir(assets)).filter((name) => name.endsWith(".js"));
  const clientJavaScript = (await Promise.all(chunks.map((name) => readFile(new URL(name, assets), "utf8")))).join("\n");
  assert.doesNotMatch(clientJavaScript, /github-dark-default|oniguruma-to-es|source\.shell/);
});

test("installation snippets use the canonical origin on every supported host", async () => {
  for (const origin of publicOrigins) {
    const html = await (await render("/", origin)).text();
    assert.match(html, /https:\/\/getred\.dev\/install\.sh/);
    assert.match(html, /https:\/\/getred\.dev\/install\.ps1/);
    assert.match(html, /brew install codersauce\/tap\/red/);
    assert.match(html, /<link rel="canonical" href="https:\/\/getred\.dev\/"/);
    assert.match(html, /https:\/\/getred\.dev\/og\.png/);
  }

  const untrusted = await (await render("/", "https://attacker.example")).text();
  assert.match(untrusted, /https:\/\/getred\.dev\/install\.sh/);
  assert.doesNotMatch(untrusted, /attacker\.example\/install\.(sh|ps1)/);
});

test("leads from the hero to Flare and names all cursor effects", async () => {
  const html = await (await render()).text();
  assert.match(html, /<a class="news" href="#flare"><b>New!<\/b>/);
  const text = visibleText(html);
  assert.match(text, /Twelve cursor effects/);
});

test("introduces Flare before the feature tabs, with a film that never autoplays from markup", async () => {
  const html = await (await render()).text();
  const flare = html.match(/<section class="flare"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.ok(html.indexOf(flare) < html.indexOf('id="editor"'));
  assert.match(flare, /<video class="flare-film"[^>]*poster="\/media\/a-flare-terminal-poster\.jpg"[^>]*muted loop playsinline controls preload="none"/);
  assert.doesNotMatch(flare, /autoplay/);
  assert.match(flare, /class="film-toggle"/);
  assert.match(flare, /class="film-sound"/);
  assert.match(flare, / data-sound="\/video\/home\/a-flare-terminal-sound\.mp4"/);
  assert.match(visibleText(flare), /Say it\. Watch it run\./);
  for (const guide of ["/docs/agent#ask-flare", "/docs/editor/windows#open-a-terminal"]) assert.ok(flare.includes(`href="${guide}"`));
});

test("offers Homebrew and direct installers", async () => {
  const html = await (await render()).text();
  assert.match(html, /<span>Homebrew<\/span>/);
  assert.match(html, /<span>macOS · Linux<\/span>/);
  assert.match(html, /<span>Windows<\/span>/);
});

test("inactive installation commands stay hidden", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.install-command\[hidden\]\s*\{[^}]*display:\s*none;/s);
});

test("ships SEO metadata and structured application data", async () => {
  const home = await (await render()).text();
  assert.match(home, /<meta name="theme-color" content="#D7182A">/);
  assert.match(home, /<meta property="og:image" content="https:\/\/getred\.dev\/og\.png">/);
  assert.match(home, /<meta name="twitter:card" content="summary_large_image">/);
  const html = await (await render("/docs")).text();
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /"@type":"SoftwareApplication"/);
  assert.match(html, new RegExp(`"softwareVersion":"${escapeRegExp(installerManifest.version)}"`));
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.match(robots, /Sitemap: https:\/\/getred\.dev\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/getred\.dev\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/getred\.dev\/docs<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/getred\.dev\/docs\/agent<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/getred\.dev\/releases<\/loc>/);
});

test("renders a branded 404 page with a real 404 status", async () => {
  const response = await render("/does-not-exist");
  assert.equal(response.status, 404);
  const html = await response.text();
  assert.match(html, /Nothing at this path/);
  assert.match(html, /github\.com\/codersauce\/red/);
});

test("ships the favicon and social card", async () => {
  const [favicon, og] = await Promise.all([
    readFile(new URL("../public/favicon.svg", import.meta.url), "utf8"),
    readFile(new URL("../public/og.png", import.meta.url)),
  ]);
  assert.match(favicon, /#e5484d/i);
  assert.deepEqual(pngDimensions(og), { width: 1200, height: 630 });
  assert.ok(og.byteLength > 100_000);
  assert.ok(og.byteLength < 2_000_000);
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
});

test("ships every homepage recording and poster in the built assets", async () => {
  const names = ["a-flare-terminal", "a-hero", "a-images", "a-agent", "a-helix", "a-explore", "a-gitdiff", "a-detach"];
  for (const name of names) {
    const [video, poster] = await Promise.all([
      readFile(new URL(`../dist/client/_video/home/${name}.mp4`, import.meta.url)),
      readFile(new URL(`../dist/client/media/${name}-poster.jpg`, import.meta.url)),
    ]);
    assert.equal(video.toString("ascii", 4, 8), "ftyp");
    assert.ok(video.byteLength > 100_000, name);
    assert.ok(poster.byteLength > 5_000, name);
  }
});

test("offers the code from the Flare film as a ZIP of three files", async () => {
  const html = await (await render()).text();
  assert.match(html, /<a class="film-code" href="\/downloads\/fireworks\.zip" download>/);
  const zip = await readFile(new URL("../dist/client/downloads/fireworks.zip", import.meta.url));
  // Every entry of a ZIP's central directory starts with this signature.
  const names = [];
  for (let at = zip.indexOf("PK\x01\x02", 0, "latin1"); at >= 0; at = zip.indexOf("PK\x01\x02", at + 4, "latin1")) {
    names.push(zip.toString("utf8", at + 46, at + 46 + zip.readUInt16LE(at + 28)));
  }
  assert.deepEqual(names, ["fireworks/README.txt", "fireworks/show.py", "fireworks/sky.py"]);
});

test("offers the launch film once, in the Revide section", async () => {
  const html = await (await render()).text();
  const revide = html.match(/<section class="revide"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.equal(html.match(/<a [^>]*data-film/g)?.length, 1);
  assert.match(revide, /<a [^>]*data-film/);
  assert.match(visibleText(revide), /Meet Revide 0:42/);
});

test("ships the launch film with on-demand playback, captions and local artwork", async () => {
  const html = await (await render()).text();
  const film = html.match(/<dialog id="film"[\s\S]*?<\/dialog>/)?.[0] ?? "";
  assert.match(film, /<video [^>]*preload="none"[^>]*controls/);
  assert.doesNotMatch(film, /autoplay/);
  assert.match(film, /data-src="\/video\/launch\/revide\.mp4"/);
  assert.match(film, /<track kind="captions" src="\/media\/launch\/revide\.en\.vtt"/);
  const root = new URL("../dist/client/", import.meta.url);
  const video = await readFile(new URL("_video/launch/revide.mp4", root));
  assert.equal(video.toString("ascii", 4, 8), "ftyp");
  const captions = await readFile(new URL("media/launch/revide.en.vtt", root), "utf8");
  assert.match(captions, /^WEBVTT/);
  assert.match(captions, /Fight back with Revide!/);
  assert.match(captions, /six cursor effects/);
  for (const [, path] of html.matchAll(/(?:src|href|poster)="\/(media\/launch\/[^"]+|fonts\/[^"]+)"/g)) {
    await access(new URL(path, root));
  }
  for (const file of ["home.css", "home.js", "cursor-preview.js"]) await access(new URL(file, root));
});

test("ships checksum-verifying installers at stable public paths", async () => {
  const [shell, powershell, manifest] = await Promise.all([
    readFile(new URL("../public/install.sh", import.meta.url), "utf8"),
    readFile(new URL("../public/install.ps1", import.meta.url), "utf8"),
    readFile(new URL("../public/installers.json", import.meta.url), "utf8"),
  ]);
  assert.match(shell, /SHA256SUMS\.txt/);
  assert.match(shell, /--self-check/);
  assert.match(powershell, /Get-FileHash -Algorithm SHA256/);
  assert.match(powershell, /--self-check/);
  const generated = await readFile(new URL("../app/installers.generated.ts", import.meta.url), "utf8");
  assert.equal(JSON.parse(manifest).version, installerManifest.version);
  assert.match(generated, new RegExp(`releaseVersion = "${escapeRegExp(publishedVersion)}"`));
});

test("refreshes the visible release version from GitHub with a static fallback", async () => {
  const component = await readFile(new URL("../app/components/ReleaseVersion.tsx", import.meta.url), "utf8");
  assert.match(component, /api\.github\.com\/repos\/codersauce\/red\/releases\/latest/);
  assert.match(component, /aria-live="polite"/);
  assert.match(component, /useState\(fallback\)/);
});
