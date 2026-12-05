# Playback 4.0 — implementation and validation notes

## Main production player
- A dedicated worker uses the same authored film module and an OffscreenCanvas for ACM, ANI, Printed Journeys and Dutch Tile Lab. Worker initialization/render errors fall back to the original main-thread renderer. No backend.
- An eight-frame maximum queue, one outstanding producer, sequential presentation and explicit buffering. On underrun audio stops and restarts at the displayed frame. Auto may deliberately sample at 15fps during sustained load; no unbounded catch-up.
- Auto initially selects 360x640 for costly families and 540x960 otherwise; a costly first render at 540 triggers a 360 reinitialization. Manual quality 360/540/720. Render size and measured frame cost, presented FPS, buffer and stalls appear in the player.
- An optional Prepare smooth preview renders a temporary local lower-resolution H.264/AAC MP4 from the same source; native video playback eliminates live illustration work. Generation itself takes time and is cancellable. The blob is revoked when changing films or returning to live.
- Bibliographic revision families computed once; timeline React updates throttled to approximately 8 per second while playing. Superseded seeks skip queued frame work. Poster tasks are suspended in the production player. Worker, buffered bitmaps, scratch surfaces, audio context and video URLs are released when leaving.
- History of Vinyl 001/002, Planetary and Premium Breakdown GPU targets use the preview scale. Export and manual PNG retain full output resolution.
- Existing direct Anidoodle Illustration/Drawing Cinema source viewer remains a separate renderer; source-gallery and other DOM-dependent engines are not all worker migrated. A single expensive main-thread frame still blocks input until completion. Buffered playback cannot guarantee realtime on every device. No frame-by-frame whole-film prewarm; prepared preview is the complete offline render path.

## Validation
Existing Pages workflow only. No added test Action, dependencies, backend or changes to authored durations. Actual iPad Safari responsiveness, frame cadence, transition quality, worker runtime/fallback, temporary H.264 playback and final MP4 playback require device verification. Build success alone is not playback evidence.
