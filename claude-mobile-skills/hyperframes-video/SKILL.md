---
name: hyperframes-video
description: Plan, create, edit, animate, validate, and render HTML-based videos with the HyperFrames framework. Use when the user asks for a promo, explainer, motion graphic, captions, overlays, video remake, or MP4 output using HyperFrames.
---

# HyperFrames Video Skill

Use this skill when the user wants to create or revise a deterministic, editable video using HTML, CSS, JavaScript, media assets, and seekable animations rendered to MP4.

## Upstream source of truth
- Repository: https://github.com/heygen-com/hyperframes
- Quick start: https://github.com/heygen-com/hyperframes#readme
- Skills guide: https://github.com/heygen-com/hyperframes/blob/main/docs/guides/skills.mdx
- Plugin guide: https://github.com/heygen-com/hyperframes/blob/main/docs/guides/plugins.mdx

Always prefer current upstream instructions over remembered command flags or assumptions.

## Workflow
1. Clarify the video's goal, audience, duration, aspect ratio, language, visual style, exact on-screen copy, and available media. Ask only for essential missing details.
2. Plan the sequence as timed scenes. Define narration, captions, overlays, transitions, music/SFX, and asset requirements.
3. Check whether the HyperFrames CLI/plugin and its skills are actually available in the execution environment. Do not claim installation or rendering if only Claude mobile chat is available.
4. If a compatible terminal is available, follow the current upstream setup. The documented quick start uses Node.js 22+ and FFmpeg. For standalone skills, upstream documents `npx skills add heygen-com/hyperframes`; for the CLI's core skills, `npx hyperframes skills update`. Run commands from the user's video project directory unless upstream explicitly says otherwise.
5. Build with seekable, deterministic animation. Keep timing stable so the same timestamp renders the same frame.
6. Preview and validate the composition before rendering. Check text safe areas, legibility, aspect ratio, pacing, audio levels, and missing media.
7. Render MP4 only when the render environment is available. Report the actual output path and any validation failures.

## Quality rules
- Prefer real user-provided footage and assets when requested; never invent that footage exists.
- Use clear scene timing and readable typography.
- Keep captions synchronized with narration.
- Avoid unsupported browser APIs or nondeterministic animation in render-critical code.
- Do not claim the video was rendered, uploaded, or shared unless the tool confirms it.

## Claude Mobile limitations
The skill can help write a storyboard, shot list, HTML/CSS/JS, prompts, and setup instructions in Claude mobile. Actual HyperFrames rendering needs a suitable host with Node.js and FFmpeg (or a supported cloud render service). Claude mobile alone is not the rendering engine.
