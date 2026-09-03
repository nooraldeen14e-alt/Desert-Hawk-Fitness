---
name: Vite build environment
description: Manual production builds require the artifact routing variables used by the project configuration.
---

Manual Vite builds in this workspace need the same routing environment values supplied by the Replit workflow, including a port and base path.

**Why:** Running the package build directly without those values fails before Vite compiles the application, which can look like a code regression.

**How to apply:** When verifying a manual build, provide the workflow's required port and artifact base path rather than changing the application config just for local validation.