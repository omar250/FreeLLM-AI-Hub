# Claude Mobile Skills Pack

This folder contains four Claude Agent Skills adapters based on the public projects shown in the reference screenshots.

## Skills
- `hyperframes-video` — plan and author HTML-to-MP4 videos using HyperFrames.
- `video-shotcraft` — create cinematic, editable product-promo videos using Video Shotcraft / Remotion.
- `gsap-animation` — author robust GSAP animations and timelines.
- `blender-mcp` — guide setup and use of Blender through the Blender MCP server.

## Important compatibility note
These are instruction skills, not Android apps and not bundled copies of the upstream tools. A skill teaches Claude how to plan, configure, and use a workflow. It does not install Node.js, FFmpeg, Remotion, Blender, or an MCP server, and it cannot make those programs run inside the Claude Android app.

Claude's mobile app can use account-level skills after they are uploaded to Claude through the web interface (if Skills and code execution are available on the account). For workflows requiring a local computer process or MCP server, use a connected host / desktop environment.

## Build ZIPs
A GitHub Actions workflow packages each skill as a separate ZIP artifact whenever this folder changes. Open **Actions → Package Claude Mobile Skills → latest run → Artifacts** and download the four ZIPs. Upload each ZIP in Claude web at **Customize → Skills → + → Create skill → Upload a skill**.

## Upstream projects
- HyperFrames: https://github.com/heygen-com/hyperframes
- Video Shotcraft: https://github.com/Vincentwei1021/video-shotcraft
- GSAP Skills: https://github.com/greensock/gsap-skills
- Blender MCP: https://mcp-for-blender.com/

The skill files in this pack are original integration guides that link to and defer to upstream documentation. They do not redistribute upstream source code.
