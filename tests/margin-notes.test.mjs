import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";
import { marginNotesChapters, marginNotesVideo } from "../app/docs/margin-notes.ts";
import { fetchBuiltWorker } from "./helpers/built-worker.mjs";

const href = "/docs/plugins/margin-notes";
const example = (path) => readFile(new URL(`../examples/${path}`, import.meta.url), "utf8");

test("the tutorial shows the tested plugin and links every chapter", async () => {
  const html = await (await fetchBuiltWorker(href, { headers: { Accept: "text/html" } })).text();
  for (const [index, { title }] of marginNotesChapters.entries()) {
    assert.ok(html.includes(`href="${marginNotesVideo(index + 1)}"`), title);
  }
  // Nothing is downloaded before the reader asks for it.
  assert.match(html, /<video[^>]*preload="none"/);

  const markdown = await (await fetchBuiltWorker(`${href}.md`)).text();
  for (const file of ["anchor.lua", "tests/anchor.lua", "tests/editor.lua"]) {
    assert.ok(markdown.includes((await example(`margin-notes/${file}`)).trimEnd()), file);
  }
  assert.ok(markdown.includes((await example("margin-notes-steps/1-ask.lua")).trimEnd()));

  assert.match(await (await fetchBuiltWorker("/docs")).text(), new RegExp(`href="${href}"`));
  assert.match(await (await fetchBuiltWorker("/docs/plugins/lua")).text(), new RegExp(`href="${href}"`));
  assert.match(await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8"), new RegExp(`${href}<`));
});

test("following the tutorial ends at the finished plugin", async () => {
  const [follow, reload, init] = await Promise.all(["margin-notes-steps/4-follow.lua", "margin-notes-steps/5-reload.lua", "margin-notes/init.lua"].map(example));
  const between = (text, start, end) => text.slice(text.indexOf(start), end ? text.indexOf(end) : undefined);
  assert.equal(between(reload, "", "red.on("), between(follow, "", "red.on("));
  // Chapter 7 only inserts the list between the command and refresh().
  assert.equal(init.replace(between(init, "local function rows", "local function refresh"), ""), reload);
});

test("each chapter has a video under the asset limit and its captions", async () => {
  for (const [index, { title }] of marginNotesChapters.entries()) {
    const { size } = await stat(new URL(`../public/_video/margin-notes/${index + 1}.mp4`, import.meta.url));
    assert.ok(size > 0 && size < 25 * 1024 * 1024, title);
    const captions = await readFile(new URL(`../public/media/tutorials/margin-notes/${index + 1}.en.vtt`, import.meta.url), "utf8");
    assert.match(captions, /^WEBVTT\n\n00:00:/, title);
  }
});

test("videos support the byte ranges players need", async () => {
  const path = marginNotesVideo(4);
  const file = await readFile(new URL("../public/_video/margin-notes/4.mp4", import.meta.url));
  const get = (range, options = {}) => fetchBuiltWorker(path, { ...options, headers: { ...(range ? { Range: range } : {}), ...options.headers } });
  const check = async (range, from, to) => {
    const response = await get(range);
    assert.equal(response.status, 206, range);
    assert.equal(response.headers.get("Content-Range"), `bytes ${from}-${to - 1}/${file.length}`);
    assert.equal(response.headers.get("Content-Length"), String(to - from));
    assert.ok(Buffer.from(await response.arrayBuffer()).equals(file.subarray(from, to)), range);
  };

  const whole = await get();
  assert.equal(whole.status, 200);
  assert.equal(whole.headers.get("Accept-Ranges"), "bytes");
  assert.equal(whole.headers.get("Content-Type"), "video/mp4");
  assert.ok(Buffer.from(await whole.arrayBuffer()).equals(file));

  await check("bytes=0-1", 0, 2); // Safari's first question
  await check("bytes=1000-1999", 1000, 2000);
  await check("bytes=1000-", 1000, file.length);
  await check("bytes=-500", file.length - 500, file.length);
  await check(`bytes=1000-${file.length + 99}`, 1000, file.length);

  const past = await get(`bytes=${file.length}-`);
  assert.equal(past.status, 416);
  assert.equal(past.headers.get("Content-Range"), `bytes */${file.length}`);

  assert.equal((await get("bytes=0-1,5-6")).status, 200);
  assert.equal((await get("bytes=0-1", { headers: { "If-Range": '"old"' } })).status, 200);
  assert.equal((await get("bytes=0-1", { headers: { "If-Range": whole.headers.get("ETag") } })).status, 206);

  const head = await get(null, { method: "HEAD" });
  assert.equal(head.headers.get("Content-Length"), String(file.length));
  assert.equal((await head.arrayBuffer()).byteLength, 0);
  assert.equal((await get(null, { method: "POST" })).status, 405);
  assert.equal((await fetchBuiltWorker("/video/margin-notes/99.mp4")).status, 404);
});
