import { timingSafeEqual } from "node:crypto";

function authorized(req) {
  const expected = process.env.ULTRA_ACCESS_KEY;
  const supplied = req.headers["x-ultra-access-key"] || "";
  if (!expected || !supplied) return false;
  const a = Buffer.from(String(expected));
  const b = Buffer.from(String(supplied));
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end("Method not allowed");
  if (!authorized(req)) return res.status(401).end("Unauthorized");
  const base = process.env.COMFYUI_URL;
  const filename = String(req.query?.filename || "");
  const subfolder = String(req.query?.subfolder || "");
  const type = String(req.query?.type || "output");
  if (!base || !/^[\w .()\-]+\.(mp4|webm|mov|mkv|gif)$/i.test(filename) ||
      !/^[\w .\-/]*$/.test(subfolder) || subfolder.includes("..") ||
      !["output", "temp"].includes(type)) return res.status(400).end("Invalid video reference");

  try {
    const url = new URL("/view", base);
    url.searchParams.set("filename", filename);
    url.searchParams.set("subfolder", subfolder);
    url.searchParams.set("type", type);
    const upstream = await fetch(url, { headers: process.env.COMFYUI_PROXY_KEY ? { "x-ultra-proxy-key": process.env.COMFYUI_PROXY_KEY } : {}, signal: AbortSignal.timeout(25000) });
    if (!upstream.ok) return res.status(502).end("ComfyUI could not return the generated video");
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "video/mp4");
    res.setHeader("Cache-Control", "private, max-age=300");
    res.setHeader("Content-Disposition", 'inline; filename="' + filename.replace(/["\\]/g, "") + '"');
    const bytes = Buffer.from(await upstream.arrayBuffer());
    return res.status(200).send(bytes);
  } catch {
    return res.status(502).end("Video proxy failed");
  }
}
