const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function api(path, accessKey, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: { ...(options.headers || {}), "x-ultra-access-key": accessKey }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "تعذر الاتصال بمحرك الفيديو.");
  return data;
}

export async function generateWithComfy({ prompt, negativePrompt = "", accessKey, onProgress, onStatus }) {
  if (!accessKey?.trim()) throw new Error("أدخل مفتاح الوصول الذي ضبطته في Vercel أولاً.");
  const { promptId } = await api("/api/generate", accessKey, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, negativePrompt })
  });
  if (!promptId) throw new Error("لم يرجع محرك ComfyUI معرّف المهمة.");

  const started = Date.now();
  const timeoutMs = 25 * 60 * 1000;
  while (Date.now() - started < timeoutMs) {
    await wait(4000);
    const state = await api("/api/status?id=" + encodeURIComponent(promptId), accessKey);
    onStatus?.(state.status);
    onProgress?.(Math.min(95, Math.round((Date.now() - started) / timeoutMs * 100)));
    if (state.status === "error") throw new Error(state.error || "فشل توليد الفيديو.");
    if (state.status === "completed" && state.outputs?.length) {
      const file = state.outputs[0];
      const query = new URLSearchParams({ filename: file.filename, subfolder: file.subfolder || "", type: file.type || "output" });
      const response = await fetch("/api/video?" + query.toString(), { headers: { "x-ultra-access-key": accessKey } });
      if (!response.ok) throw new Error("اكتمل التوليد لكن تعذر تنزيل الفيديو من الخادم.");
      onProgress?.(100);
      return await response.blob();
    }
  }
  throw new Error("ما زال التوليد جارياً بعد 25 دقيقة. تحقق من ComfyUI ثم أعد المحاولة.");
}
