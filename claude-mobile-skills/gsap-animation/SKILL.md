---
name: gsap-animation
description: Design, implement, debug, and optimize web animations using GSAP, timelines, ScrollTrigger, plugins, React, Vue, Svelte, and vanilla JavaScript. Use when the user asks for interactive motion or animation in a website or web app.
---

# GSAP Animation Skill

## Upstream source of truth
- Official skills repository: https://github.com/greensock/gsap-skills
- GSAP documentation: https://gsap.com/docs/v3/
- Install guide: https://github.com/greensock/gsap-skills#readme

Use upstream docs for exact APIs, plugin availability, and current installation details. The official skill set includes focused guidance for core, timelines, ScrollTrigger, plugins, utilities, React, frameworks, and performance.

## Workflow
1. Identify the target framework (vanilla JS, React, Vue, Svelte, or other), target elements, trigger, desired motion, duration, easing, and reduced-motion expectations.
2. Inspect the existing project structure and package setup before proposing code changes. Do not assume a framework or bundler.
3. Prefer GSAP timelines for coordinated sequences. Use labels and the position parameter for maintainable sequencing.
4. For scroll-driven effects, use ScrollTrigger and handle refresh/cleanup correctly.
5. In React, prefer the official useGSAP pattern where appropriate; scope selectors and clean up animations on unmount.
6. Animate transform and opacity where possible instead of repeatedly changing layout properties. Batch work and avoid unnecessary forced layout.
7. Respect reduced-motion preferences and provide a non-motion or reduced-motion path for essential content.
8. Test responsive behavior, resize/refresh behavior, keyboard accessibility, and cleanup.
9. Use only plugins and APIs confirmed by current official documentation. Do not invent APIs or claim premium-only restrictions that no longer apply.

## Installation
The upstream README documents:
`npx skills add https://github.com/greensock/gsap-skills`
For a compatible coding agent, follow the current official instructions and select the intended agent.

## Claude Mobile limitations
This skill can produce GSAP code and explain integration in Claude mobile. Running the animation requires a web page/app environment; Claude mobile itself does not execute a user's website.
