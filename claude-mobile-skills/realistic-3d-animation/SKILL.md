---
name: realistic-3d-animation
description: Production workflow for realistic 3D animated shorts with consistent rigged characters, motion retargeting, facial performance, lighting, rendering, and quality checks.
---

# Realistic 3D Animation Pipeline

## Goal
Produce a sequence of rendered 3D shots with persistent character identity and believable movement. Do not label a 2D Canvas/WebM export as realistic 3D.

## Production stages
1. Story breakdown: create a scene manifest with shot duration, camera, location, cast, action, dialogue, props, and continuity references.
2. Character creation: use a licensed image-to-3D or character generator; create a clean mesh, UVs, PBR materials, clothing, hair, and reusable character identifiers.
3. Rigging: create a humanoid or creature skeleton, skin weights, facial controls, and deformation tests. Preserve the same rig and appearance across all shots.
4. Motion: use text-to-motion or motion capture, retarget to the character rig, blend transitions, ground feet, and remove foot sliding. Use hand/face animation where available.
5. Scene assembly: use Blender or a compatible 3D renderer for environments, props, cameras, physically based lighting, shadows, depth of field, and render layers.
6. Performance: create dialogue audio, time facial/jaw movement to speech, and mix voice, ambience, music, and effects.
7. Render: render shots at a consistent frame rate and resolution on a GPU worker; assemble and encode the final MP4 with FFmpeg.
8. QA: inspect first/middle/last frames, character identity, anatomy, clipping, contact, motion continuity, audio sync, frame pacing, and export integrity.

## Photorealistic video generation option
- Wan2.2 (Apache-2.0 repository): https://github.com/Wan-Video/Wan2.2
- Prefer Wan2.2 image-to-video when a character reference image is supplied; use the reference as the identity anchor for each shot. For character animation, evaluate Wan2.2-Animate-14B and its motion/expression transfer workflow.
- Wan2.2 TI2V-5B supports text/image-to-video at 720p and 24 fps; the project reports it can run on consumer GPUs such as RTX 4090, with generation taking several minutes. The 14B text-to-video path can require around 80 GB VRAM, depending on settings. A cloud GPU worker is therefore required for reliable hosted generation.
- Model weights and dependencies have their own terms and hardware requirements. Verify the exact model licence and deployment terms before offering public or commercial generation.

## Candidate open-source building blocks
- 3d-gen (MIT code; MakeHuman CC0 assets; CMU motion-capture clips have separate terms): https://github.com/olatunde85/3d-gen
- HY-Motion-Pipeline (GPL-3.0 app; model licences and use restrictions are separate): https://github.com/wa-ys/HY-Motion-Pipeline
- anim-studio (headless Blender scene-to-video workflow; check included asset and model licences): https://github.com/DvaitAI-tech/anim-studio
- Blender: https://www.blender.org/

## Integration rules for ULTRA AI STUDIO
- The current browser Canvas renderer is only a stylized 2D fallback. Keep it available as a lightweight preview.
- Target a photorealistic pipeline using Wan2.2 image-to-video / Animate where suitable, then Blender for controlled 3D scene assembly and final rendering. Do not claim this model is deployed until weights, dependencies, worker endpoint, and an end-to-end sample render are verified.
- Do not claim realistic 3D generation, cloud GPU rendering, lip-sync, or audio until the relevant backend is installed, configured, and tested.
- Do not run desktop-only pipelines on a mobile browser. Put Blender, motion generation, and final rendering on a remote worker.
- Store API keys and worker credentials only in server-side secrets, never in browser code or Git.
- Check model, asset, and motion-data licences before commercial use.
- If no GPU worker is configured, explain that the realistic 3D render is not yet available rather than returning a fake MP4.
