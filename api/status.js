import { timingSafeEqual } from "node:crypto";

function authorized(req) {
  const expected = process.env.ULTRA_ACCESS_KEY;
  const supplied = req.headers["x-ultra-access-key"] || "";
  if (!expected || !supplied) return false;
  const a = Buffer.from(String(expected));
  const b = Buffer.from(String(supplied));
  return a.length === b.length && timingSafeEqual(a, b);
}
function json(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== "GET") return json(res, 405, { error: "Method not allowed" });
  if (!authorized(req)) return json(res, 401, { error: "مفتاح الوصول غير صحيح." });
  const base = process.env.COMFYUI_URL;
  const id = String(req.query?.id || "");
  if (!base || !/^[a-zA-Z0-9-]{8,100}$/.test(id)) return json(res, 400, { error: "معرّف المهمة غير صالح." });

  try {
    const response = await fetch(new URL("/history/" + encodeURIComponent(id), base), { headers: process.env.COMFYUI_PROXY_KEY ? { "x-ultra-proxy-key": process.env.COMFYUI_PROXY_KEY } : {}, signal: AbortSignal.timeout(15000) });
    if (!response.ok) return json(res, 502, { error: "تعذر قراءة حالة المهمة من ComfyUI." });
    const history = await response.json();
    const item = history[id];
    if (!item) return json(res, 200, { status: "running" });

    const state = item.status?.status_str;
    if (state === "error") return json(res, 200, { status: "error", error: "فشل ComfyUI في تنفيذ Workflow. راجع سجل الخادم والعقد." });

    const outputs = [];
    for (const node of Object.values(item.outputs || {})) {
      for (const key of ["videos", "gifs"]) {
        for (const file of node[key] || []) {
          if (file.filename && /\.(mp4|webm|mov|mkv|gif)$/i.test(file.filename)) {
            outputs.push({ filename: file.filename, subfolder: file.subfolder || "", type: file.type || "output" });
          }
        }
      }
    }
    if (outputs.length) return json(res, 200, { status: "completed", outputs });
    return json(res, 200, { status: "running" });
  } catch (error) {
    return json(res, 502, { error: error.message || "تعذر الاتصال بخادم ComfyUI." });
  }
}
