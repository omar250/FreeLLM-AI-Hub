---
name: video-shotcraft
description: Create cinematic, editable product-promo videos with shot planning, motion recipes, beat sync, sound design, and frame-by-frame review using the Video Shotcraft project. Use when the user asks for a polished product promo, app showcase, landing-page video, or Remotion-based motion design.
---

# Video Shotcraft Skill

## Upstream source of truth
- Repository: https://github.com/Vincentwei1021/video-shotcraft
- Read the current README and installation guide before using project-specific commands.

Video Shotcraft is a code-driven video workflow, not a text-to-video diffusion generator. It uses supplied pages, screenshots, copy, shot recipes, and motion design to produce editable video output. Never describe it as generating arbitrary footage from a text prompt.

## Workflow
1. Ask for the product/site/app URL or screenshots, target audience, video purpose, aspect ratio, duration, language, brand assets, and exact CTA.
2. Inspect the source material only when browsing or file tools are available. Do not claim to have captured a website if no browser tool was used.
3. Propose a concise storyboard and select shot types that support the message. Use the upstream shot gallery and recipe library rather than inventing undocumented recipe identifiers.
4. Check whether the Video Shotcraft repository, its skills, and required runtime are installed in the execution environment. If not, explain the host requirement and provide the official install route from the README: `npx skills add Vincentwei1021/video-shotcraft`.
5. Follow the repository's current setup and use its Remotion-based workflow. Preserve editability and keep each shot modular.
6. Synchronize cuts and motion to the beat when audio is provided. Design sound effects and background music as separate tracks where supported.
7. Review the rendered result frame by frame for clipping, layout shifts, typography, timing, and brand consistency.
8. State clearly whether the deliverable is a storyboard, code project, preview, or final MP4. Never claim a render/export completed without confirmation.

## Output checklist
- Storyboard with timestamps and shot purpose.
- Asset list and missing-input list.
- Editable scene/shot structure.
- Sound and beat-sync notes.
- Render and frame-review status.

## Claude Mobile limitations
Claude mobile can help plan the video, write scripts, and prepare assets/prompts. The actual Shotcraft/Remotion build and export require a compatible computer or cloud runtime; the skill ZIP does not include that runtime.
