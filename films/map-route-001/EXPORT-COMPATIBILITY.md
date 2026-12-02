# MP4 compatibility repair

User reported that MP4 export worked before 0.6 and stopped afterward. Baseline: aa47d5c867ffeebf3ac56a8c072fe0350b8cc83a (0.5). The original project JSON, route geometry, film hooks, renderer and MP4 encoder were unchanged before this repair. The 0.6 MapLibre implementation introduced tile cache limit and new map features. This is a plausible regression source, not a confirmed runtime diagnosis.

This film now imports motion/maplibre-compat.ts, an exact copy of the previous MapLibre implementation. No creative changes, no route changes, no encoder changes. New globe/terrain films retain motion/maplibre.ts. Keep the compatibility renderer until the new map engine passes actual 1080x1920, 30 fps export on the user's device. Build success alone is not playback/export evidence. If export still fails, capture the exact viewer error and progress value; do not silently downgrade map resolution or omit frames.
