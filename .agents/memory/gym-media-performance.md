---
name: Gym media performance
description: Performance cleanup for this template should preserve the requested autoplay video experience.
---

Keep the gym’s full MP4 videos and their autoplay behavior intact when optimizing. Prefer removing dead generated UI, duplicate legacy images, unused imports/dependencies, duplicate font requests, and adding metadata-only preload hints before introducing viewport-gated playback.

**Why:** The owner explicitly wanted the original videos and normal autoplay behavior restored after an earlier bandwidth experiment.

**How to apply:** Treat video lazy-loading or poster substitution as a product behavior change that needs explicit approval; use bundle and asset cleanup for safe performance gains.