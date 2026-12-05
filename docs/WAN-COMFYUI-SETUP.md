# ULTRA AI STUDIO — Wan 2.2 / ComfyUI setup

The app keeps its browser-based storyboard preview, and adds a separate real video-generation path through a private ComfyUI server. The browser must never connect directly to ComfyUI or receive its URL/credentials.

## Recommended model

Start with the official **Wan2.2-TI2V-5B** workflow. ComfyUI's official guide says the hybrid 5B workflow supports text-to-video and image-to-video and can run with native offloading on an 8 GB VRAM GPU (actual speed and memory depend on resolution, frame count, precision, and system RAM). It is a practical starting point, not a promise of fast rendering.

Official guide: https://docs.comfy.org/tutorials/video/wan/wan2_2

In ComfyUI, update to a current version and load **Workflow → Browse Templates → Video → Wan2.2 5B video generation**. Download the model files specified by the official guide and verify the workflow runs locally before connecting this app.

## Vercel environment variables

Set these in the Vercel project settings, then redeploy:

- `COMFYUI_URL`: private/reachable base URL for your ComfyUI server, e.g. `https://your-private-comfy-host.example` (no trailing path).
- `COMFYUI_WORKFLOW_JSON`: the **API-format prompt JSON** exported by ComfyUI (not the visual workflow JSON).
- `COMFYUI_PROMPT_NODE_ID`: node ID of the positive text encoder in that API JSON.
- `COMFYUI_PROMPT_INPUT`: usually `text`; optional, defaults to `text`.
- `COMFYUI_NEGATIVE_NODE_ID`: optional negative text encoder node ID.
- `COMFYUI_NEGATIVE_INPUT`: optional, usually `text`.
- `ULTRA_ACCESS_KEY`: a long random secret shared only with the app operator. Enter the same value in the studio's generation settings.
- `COMFYUI_PROXY_KEY`: a separate long random secret used only between Vercel and the authenticated Colab gateway. Set the same value in the Colab notebook and Vercel; never expose it to the browser.

Do not put secrets in Vite variables (anything prefixed with `VITE_` is exposed to the browser). Do not commit model files, API keys, or workflow JSON containing private credentials.

## How generation works

1. The browser posts a prompt to `/api/generate`.
2. The serverless function injects the prompt into the configured ComfyUI API workflow and queues it.
3. The browser polls `/api/status` and downloads the result through the authenticated `/api/video` proxy.
4. The original Canvas/WebM preview remains available separately and is clearly labeled as a preview, not AI-generated footage.

## Important deployment notes

- **Deploy this version to Vercel for AI generation.** GitHub Pages only serves static files and cannot run the new `/api/*` serverless endpoints. The visual studio may still load on GitHub Pages, but the AI generation button requires the Vercel deployment with the environment variables above.

- The Colab starter notebook runs ComfyUI on localhost and exposes only the required API routes through an authenticated gateway. Set `COMFYUI_URL` to its temporary HTTPS tunnel URL and `COMFYUI_PROXY_KEY` to the matching gateway secret. The tunnel URL changes when the Colab session restarts.

The ComfyUI server must be reachable from Vercel over HTTPS. A ComfyUI process running only on a phone or a private Kaggle notebook URL will not automatically be reachable by Vercel.
- Do not expose an unauthenticated ComfyUI port to the public internet. Put it behind HTTPS and network access controls.
- Vercel serverless functions have execution and response-size limits. The API is asynchronous for generation, but the final video proxy still needs to fit your deployment's response limits. For longer/larger videos, use authenticated object storage and return a signed download URL instead.
- The model is not bundled with this repository. A successful GitHub build does not prove that the GPU model is installed or that video generation works.
