# ULTRA AI STUDIO

Arabic-first web workspace for planning video storyboards, motion graphics, and 3D production workflows.

## Current MVP
- Responsive Arabic RTL dashboard for mobile and desktop.
- Prompt-based storyboard outline generator with style, aspect-ratio, and duration controls.
- Browser-local project save/load.
- Storyboard JSON export.
- Workflow status cards for HyperFrames, Video Shotcraft, GSAP Skills, and Blender MCP.
- GSAP-powered interface entrance animation.

## Integration boundaries
This initial release prepares and organizes production workflows; it does not yet render final MP4 files or control Blender.
- HyperFrames needs Node.js 22+ and FFmpeg on a render worker.
- Video Shotcraft needs a Remotion-compatible render environment.
- Blender MCP needs Blender and an authenticated remote MCP server.
- GSAP is used for browser-side interface motion and can be expanded into project-specific animation exports.

Projects currently persist in the current browser only. Cloud accounts, cross-device database sync, media storage, and remote render workers are planned follow-up work.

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
