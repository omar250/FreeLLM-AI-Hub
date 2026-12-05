# ULTRA AI STUDIO

Arabic-first web workspace for planning video storyboards, motion graphics, and 3D production workflows.

## Current MVP
- Responsive Arabic RTL dashboard for mobile and desktop.
- Prompt-based storyboard outline generator with style, aspect-ratio, and duration controls.
- Browser-local project save/load.
- Browser-based animated video export to WebM using Canvas and MediaRecorder, with progress, playback preview, and download.
- Storyboard JSON export.
- Workflow status cards for HyperFrames, Video Shotcraft, GSAP Skills, and Blender MCP.
- GSAP-powered interface entrance animation.
- Prompt-aware 2D animation scenes with character actions, moving props, environment variants, and an Animation Director skill.
- Documented realistic 3D production workflow for rigged characters, motion retargeting, Blender scenes, GPU rendering, and quality checks.
- Added Wan2.2 as a researched photorealistic video-generation target, with explicit GPU and deployment requirements.

## Integration boundaries
The browser renderer can now create silent WebM videos from the generated storyboard. It does not yet create MP4 files, use cloud GPU rendering, or control Blender.
- HyperFrames can be connected later to a Node.js 22+ and FFmpeg render worker for cloud MP4 rendering.
- Video Shotcraft needs a Remotion-compatible render environment.
- Blender MCP needs Blender and an authenticated remote MCP server.
- GSAP is used for browser-side interface motion and can be expanded into project-specific animation exports.

Projects currently persist in the current browser only. WebM rendering happens in the browser/device; cloud accounts, cross-device database sync, media storage, and remote render workers are planned follow-up work.

## Google Colab video worker (experimental)

A starter notebook is available to run ComfyUI behind an authenticated temporary tunnel from Google Colab. GPU availability is not guaranteed, sessions are temporary, and Wan 2.2 model files plus a compatible ComfyUI API workflow must be installed separately.

- [Open ULTRA AI STUDIO in Google Colab](https://colab.research.google.com/github/omar250/FreeLLM-AI-Hub/blob/main/colab/ULTRA_AI_STUDIO_Colab.ipynb)
- [Colab setup and Vercel environment instructions](docs/google-colab-setup.md)

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

Output directory: `dist`.
