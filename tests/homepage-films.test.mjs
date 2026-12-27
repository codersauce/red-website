import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { fetchBuiltWorker } from "./helpers/built-worker.mjs";

const asset = (path) => new URL(`../public${path}`, import.meta.url);

test("every film on the homepage answers the byte ranges Safari needs", async () => {
  const html = await (await fetchBuiltWorker("/")).text();
  const tags = html.match(/<(?:video|source)\b[^>]*>|<a [^>]*\bdata-film\b[^>]*>/g);
  const films = new Set(tags.flatMap((tag) => [...tag.matchAll(/\s(?:src|data-src|data-sound|href)="([^"]+)"/g)].map(([, path]) => path)));
  // Seven recordings, the Flare film with and without sound, and the launch film.
  assert.equal(films.size, 10);

  for (const film of films) {
    const file = await readFile(asset(film.replace(/^\/video\//, "/_video/")));
    for (const [from, to] of [[0, 2], [100_000, 200_000]]) {
      const response = await fetchBuiltWorker(film, { headers: { Range: `bytes=${from}-${to - 1}` } });
      assert.equal(response.status, 206, film);
      assert.equal(response.headers.get("Accept-Ranges"), "bytes", film);
      assert.equal(response.headers.get("Content-Type"), "video/mp4", film);
      assert.equal(response.headers.get("Content-Range"), `bytes ${from}-${to - 1}/${file.length}`, film);
      assert.ok(Buffer.from(await response.arrayBuffer()).equals(file.subarray(from, to)), film);
    }
  }
});

test("films keep their old addresses under /media/", async () => {
  // The host would serve a film left here without byte ranges.
  assert.deepEqual((await readdir(asset("/media/"), { recursive: true })).filter((name) => name.endsWith(".mp4")), []);

  const moved = [
    ...(await readdir(asset("/_video/home/"))).map((name) => [`/media/${name}`, `/video/home/${name}`]),
    ["/media/launch/revide.mp4", "/video/launch/revide.mp4"],
  ];
  for (const [before, after] of moved) {
    const response = await fetchBuiltWorker(before);
    assert.equal(response.status, 301, before);
    assert.equal(response.headers.get("Location"), after);
    assert.equal((await fetchBuiltWorker(after, { method: "HEAD" })).status, 200, after);
  }
});
