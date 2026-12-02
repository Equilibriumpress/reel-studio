# Shared browser runtime

The agent (ChatGPT) creates videos. ReelCraft is a read-only viewer/exporter. Read upstream creative instructions and the corresponding browser adapter. Never execute upstream native RAEA scripts as the standard workflow.

## Authoring contract
- projects/<id>.json is the catalog entry. Use a unique stable ID, renderer: custom, series, revision, thumbnailTime, existing Project fields, style lock and scenes with duration and caption. Use 1080×1920 at 30 fps; current shared exporter is fixed to this format.
- films/<id>/film.ts exports draw(frame), optional async prepare(project), optional audio(context,project). Vite discovers modules at build time. The module owns all pixels and all creative timing. The viewer adds no text, transition or visual style except optional preview-only safe-zone guides. No dynamic eval, network-required media or user-uploaded code execution. Canvas transforms are in logical 1080×1920 coordinates. Use time and local from the frame, never Date.now, live RAF, random unseeded animation or CSS playback clocks. draw is deterministic and synchronous. prepare must be idempotent and reject failed required assets; decoded media must be ready before preview/export.
- Canvas and SVG Path2D, original drawing, prepared raster assets and Three.js offscreen rendering are supported by the frame contract. If a new capability is needed, extend shared runtime generically, not a style-specific switch. Keep all project-specific scenes in the film module.
- audio is a synchronous OfflineAudioContext scheduling hook, mixed with optional imported voice/music. No silent fallback when AAC fails. Include actual sound requirements and sources. Reuse shared MP4 export and metadata verifier.
- projects are bundled read-only from GitHub; old JSON-only studies use the preserved legacy renderer. Local prior work remains in IndexedDB and is available as read-only archive.
- Provide MOTION.md, sources.json and PRODUCTION.md beside the film; style and feedback live in library/. On user approval record actual commit and style version. No AI images, paid media, extra test Actions, or changes to unrelated films.

## Review
Use actual representative frames and normal-speed playback if available; state exactly which were inspected. Verify MP4 container plus actual playback and sound, particularly Safari/iPad. Do not equate Vite build with visual or audio verification.

## Shared native techniques
Read NATIVE-INTEGRATION.md. Import motion/core, vox, animator, breakdown, reconstruction, ui, effects, typography and audio as relevant. They do not impose an outer template. Prepare external media before frame draw. Use agent-side original Python tools, not in viewer. Original reconstruction is imported unchanged. Full style schema lives in library/styles/SCHEMA.md.

### Async frame contract
Optional beforeFrame({project,scene,index,time,local,mode,signal}) awaits required decoded media/tiles. It runs in a per-film queue before synchronous draw, including export and thumbnail. release() frees WebGL or video resources when leaving a project. Async posters deliberately show a text cover to avoid allocating all map/video engines at once. Preview coalesces requests and may skip frames if a map is slow; export waits for every frame. mediaLayer supports numbered CFR assets for strict export, HTMLVideoElement seeking for preview only. Audio companion must be extracted if source has required audio. Agent-side preparation is not final rendering.

### Native media 0.6 (supersedes preview-only limitation for explicit native clips)
Use nativeVideo or mediaLayer({native:true,url,...}) with Mediabunny 1.66.5. InputVideoTrack presentation timestamps select the frame at source time; bounded one-frame cache, close prior samples, dispose input on release. Trim/rate map source timestamp and audio scheduling; playback-rate changes also change audio pitch. VFR uses source durations, not inferred fps. Native audio uses decoded primary track; require audio explicitly when needed. For unsupported codecs use separate prepared frame-sequence/PCM source, not a silent fallback. Browser performance, VFR/AAC and Safari export must be tested on actual device. Original exporter stays WebCodecs/mp4-muxer. No new editor. Live MapLibre optional DEM, geographic provenance and explicit failed tile handling.
