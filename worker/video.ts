import type { DocumentationAssets } from "./docs-markdown";

/**
 * Serve /video/FOLDER/NAME.mp4 from the asset /_video/FOLDER/NAME.mp4 with byte
 * ranges. The host sends whole assets only, but Safari needs ranges to play a
 * video and every browser needs them to seek. Each file must fit in memory, and
 * under the 25 MiB limit for one asset.
 */
export async function handleVideoRequest(request: Request, assets: DocumentationAssets): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  // The homepage films used to be plain assets under /media/.
  const moved = /^\/media\/(launch\/)?([\w-]+\.mp4)$/.exec(pathname);
  if (moved) {
    return new Response(null, { status: 301, headers: { Location: `/video/${moved[1] ?? "home/"}${moved[2]}` } });
  }

  const file = /^\/video\/([\w-]+\/[\w-]+\.mp4)$/.exec(pathname)?.[1];
  if (!file) return null;
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }

  const asset = await assets.fetch(new Request(new URL(`/_video/${file}`, request.url)));
  if (!asset.ok || /text\/html\b/i.test(asset.headers.get("Content-Type") ?? "")) {
    await asset.body?.cancel();
    return new Response("Video not found", { status: 404 });
  }

  const etag = asset.headers.get("ETag");
  const headers = new Headers({
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=3600",
    "Content-Type": "video/mp4",
    ...(etag ? { ETag: etag } : {}),
  });
  const bytes = await asset.arrayBuffer();
  const size = bytes.byteLength;
  const respond = (status: number, from = 0, to = size) => {
    headers.set("Content-Length", String(to - from));
    return new Response(request.method === "HEAD" ? null : bytes.slice(from, to), { status, headers });
  };

  // One range is all a player asks for. Anything else gets the whole file, as HTTP allows.
  const ifRange = request.headers.get("If-Range");
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range")?.trim() ?? "");
  if (!range || (!range[1] && !range[2]) || (ifRange && ifRange !== etag)) return respond(200);

  const from = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const to = range[1] && range[2] ? Math.min(size, Number(range[2]) + 1) : size;
  if (from >= size || from >= to) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  headers.set("Content-Range", `bytes ${from}-${to - 1}/${size}`);
  return respond(206, from, to);
}
