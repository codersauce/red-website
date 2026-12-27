/** Cloudflare Worker entry point for the RED website. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { handleMarkdownRequest } from "./docs-markdown";
import { handleVideoRequest } from "./video";
import { handleDocumentationNegotiation } from "./docs-negotiation";
import { releaseVersion } from "../app/installers.generated";
import { installMethods, revideDownloads } from "../app/install-methods";
import { canonicalOrigin } from "../app/public-origin";
import { releases } from "../app/release-content";
import { themeScript } from "../app/theme";
import homepageTemplate from "./design-a.html?raw";

// The same packages and commands appear in the install guide. Only interpolate
// build-time values here, never the host or any other part of the request.
const commands = installMethods(canonicalOrigin);
const homepageValues: Record<string, string> = {
  release: releaseVersion,
  releaseId: releases[0].id,
  headline: releases[0].headline,
  theme: themeScript,
  unix: commands.unix.command,
  homebrew: commands.homebrew.command,
  windows: commands.windows.command,
  ...revideDownloads(releaseVersion),
};
const homepageHtml = homepageTemplate.replace(/\{\{(\w+)\}\}/g, (placeholder, key) => homepageValues[key] ?? placeholder);

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    const markdown = await handleMarkdownRequest(request, env.ASSETS);
    if (markdown) return markdown;

    const video = await handleVideoRequest(request, env.ASSETS);
    if (video) return video;

    const documentation = await handleDocumentationNegotiation(request, env.ASSETS, () => handler.fetch(request, env, ctx));
    if (documentation) return documentation;

    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      return new Response(request.method === "HEAD" ? null : homepageHtml, {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
