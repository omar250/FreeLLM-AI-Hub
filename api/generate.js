import { randomUUID, timingSafeEqual } from "node:crypto";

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
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed" });
  if (!authorized(req)) return json(res, 401, { error: "مفتاح الوصول غير صحيح أو لم يتم ضبطه." });

  const base = process.env.COMFYUI_URL;
  const rawWorkflow = process.env.COMFYUI_WORKFLOW_JSON;
  const promptNodeId = process.env.COMFYUI_PROMPT_NODE_ID;
  const promptInput = process.env.COMFYUI_PROMPT_INPUT || "text";
  if (!base || !rawWorkflow || !promptNodeId) {
    return json(res, 503, {
      error: "محرك Wan غير مهيأ. أضف COMFYUI_URL وCOMFYUI_WORKFLOW_JSON وCOMFYUI_PROMPT_NODE_ID في إعدادات Vercel."
    });
  }

  try {
    const { prompt, negativePrompt = "" } = req.body || {};
    if (typeof prompt !== "string" || prompt.trim().length < 8 || prompt.length > 12000) {
      return json(res, 400, { error: "اكتب وصفاً واضحاً للفيديو (8 إلى 12000 حرف)." });
    }

    const workflow = JSON.parse(rawWorkflow);
    if (!workflow || typeof workflow !== "object" || !workflow[promptNodeId]?.inputs) {
      return json(res, 500, { error: "معرّف عقدة النص غير موجود في Workflow API JSON." });
    }
    workflow[promptNodeId].inputs[promptInput] = prompt.trim();

    const negativeNodeId = process.env.COMFYUI_NEGATIVE_NODE_ID;
    const negativeInput = process.env.COMFYUI_NEGATIVE_INPUT || "text";
    if (negativeNodeId && workflow[negativeNodeId]?.inputs) {
      workflow[negativeNodeId].inputs[negativeInput] = String(negativePrompt).slice(0, 4000);
    }

    const response = await fetch(new URL("/prompt", base), {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.COMFYUI_PROXY_KEY ? { "x-ultra-proxy-key": process.env.COMFYUI_PROXY_KEY } : {}) },
      body: JSON.stringify({ prompt: workflow, client_id: randomUUID() }),
      signal: AbortSignal.timeout(25000)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.prompt_id) {
      return json(res, 502, { error: data.error?.message || data.error || "رفض ComfyUI طلب التوليد.", details: data });
    }
    return json(res, 202, { promptId: data.prompt_id, status: "queued" });
  } catch (error) {
    return json(res, 502, { error: error.name === "TimeoutError" ? "انتهت مهلة الاتصال بخادم ComfyUI." : (error.message || "تعذر إرسال طلب التوليد.") });
  }
}
