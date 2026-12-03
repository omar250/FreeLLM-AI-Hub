---
name: animation-director
description: Turn a short idea into a coherent animated short with distinct storyboard beats, character actions, camera changes, visual continuity, and frame-by-frame quality checks.
---

# Animation Director Skill

## Purpose
Create a real sequence of animated scenes, not a static slide deck. Use the app's Canvas renderer for lightweight 2D animation, GSAP for web motion, and HyperFrames/Remotion when a cloud render worker is available.

## Workflow
1. Extract the subject, setting, action, mood, language, duration, and aspect ratio from the user's prompt.
2. Write 4–8 scenes. Each scene must have a different narrative purpose, visual composition, and visible action.
3. Keep character identity, colors, proportions, and key props consistent across scenes.
4. Specify continuous movement: walk cycles, gestures, jumps, moving props, parallax backgrounds, camera push-ins, pans, and transitions.
5. Avoid repeating the same background and pose for every scene. Use establishing, interaction, close-up/action, and ending shots.
6. Keep title cards brief and readable; do not let text replace the animated subject.
7. Preview the beginning, middle, and end of every scene. Check clipping, frame pacing, contrast, and aspect-ratio safe areas.
8. Respect reduced-motion preferences in interactive UI previews; exported video should retain its requested animation.

## ULTRA AI STUDIO implementation notes
- The local Canvas renderer creates stylized 2D animation and WebM; it is not a text-to-video diffusion model and does not create photorealistic footage.
- Use prompt keywords to select subject and environment, but never claim a requested object is rendered unless it is visibly drawn.
- HyperFrames and Remotion cloud MP4 export require a configured render worker. Keep browser export as the fallback.
- Do not add fake progress, pretend audio, or label silent exports as sound-synced.

## Quality gate
A successful render must contain multiple visibly different animated scenes, subject movement in each scene, scene transitions or camera changes, and a playable downloaded file.
