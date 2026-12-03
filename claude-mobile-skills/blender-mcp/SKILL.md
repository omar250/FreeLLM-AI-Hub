---
name: blender-mcp
description: Set up and use Blender through the Blender MCP integration to create or edit 3D scenes, objects, materials, cameras, lights, and renders from natural-language instructions. Use when the user asks Claude to control Blender or automate 3D work.
---

# Blender MCP Skill

## Upstream source of truth
- Website and docs: https://mcp-for-blender.com/
- Follow the site's current installation instructions and supported client list.

Blender MCP is an MCP integration, not a standalone Claude Skill. This folder provides a Claude Skill guide for the workflow; it does not bundle or run the MCP server.

## Workflow
1. Confirm the Blender version, operating system, and whether Blender is installed on a reachable host.
2. Confirm the MCP server is installed and connected to the Claude client that will perform tool calls. A skill alone does not create an MCP connection.
3. If no server connection is available, provide setup instructions from the official site and clearly say that Blender cannot be controlled from this chat yet.
4. Before editing, inspect the current scene and summarize the planned changes. Preserve existing objects unless the user asks to replace them.
5. Make changes incrementally: scene setup, geometry, modifiers, materials, lights, camera, then render settings.
6. Use non-destructive modifiers where practical. Name objects clearly and organize collections.
7. Preview the scene and verify camera framing, materials, lighting, scale, and render settings before final rendering.
8. Never report a render or scene modification as completed unless the connected Blender tools confirm it.

## Example requests
- Create a low-poly product mockup with a studio camera and soft lighting.
- Add materials and a three-point lighting setup to the selected object.
- Create a turntable animation and prepare it for rendering.

## Claude Mobile limitations
Claude mobile can use text instructions and uploaded skill knowledge, but it cannot by itself launch Blender or a local MCP server on your Android phone. Blender and the MCP server need to run on a supported computer or remote host, and the Claude client must support the relevant MCP connection.
