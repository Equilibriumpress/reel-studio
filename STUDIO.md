# ReelCraft Studio — browser edition 0.1

Independent web application added to the existing Claude Reel Studio v0.9.0 fork. Upstream files, notices and skills remain unchanged. No RAEA, Python, paid generation, private sound pack or native installation is required. New browser code is an independent implementation of the workflow concepts. Existing third-party source and licenses remain in their original locations; no additional upstream code has been copied.

## Run
Node 22: npm install, npm run dev. Production: npm run build. In GitHub Settings → Pages select GitHub Actions as Source. The sole workflow builds and deploys the browser bundle; no test actions. No secret/API key is needed. GitHub Pages does not run agents.

## Workflow
1. ChatGPT uses the producer and appropriate original skill as read-only production references. Use rights-cleared local assets and an independent browser implementation; do not execute the native RAEA workflow.
2. Select a style, create a project, lock its style version, set a creative brief and shot plan. 
3. Import rights-cleared assets and assign them to shots, voice or music. Review the largest creative risk before the whole film.
4. Save the editable project JSON and Motion.md. Import JSON in Projects. Local edits persist in IndexedDB and do not automatically push to GitHub. Commit exported JSON through GitHub when a version should be shared.
5. Approve visual and audio review manually. Export H.264 MP4, thumbnail, SRT and publication metadata. Browser must support WebCodecs H.264 and, when sound is present, AAC. Unsupported codecs cause an explicit error. No silent audio fallback.
6. Log feedback to project or version a master. Existing locks are not silently changed. Export the master JSON for version control.

## Scope of RCS-01–20
- RCS-01/02: independent React/TypeScript/Vite application, project library, IndexedDB, JSON import/export.
- RCS-03/04: 26 upstream department references, brief and editable action script with Motion.md export (local format, not a fully validated official Motion Package).
- RCS-05/06: style lock, master version increments and learning log. Project-local editing is independent of master.
- RCS-07/08: deterministic Canvas renderer and Three.js object study, shared preview/export, timeline.
- RCS-09: coarse local reference sampling, contact sheet, candidate cuts and mean color. Native-frame, motion curve, transcription and audio analysis are not implemented.
- RCS-10–13: original procedural studies, gradient/grain, layered motion, image push, fade/cut, scene captions, configurable safe zones, color controls. Advanced rigs, SVG animation runtime, word-level captions, full compositor and painted character production remain pending.
- RCS-14/15: imported voice/music with gain, local rights metadata. No private SFX pack, automatic music analysis or speech generation.
- RCS-16: eight editable style studies; these are not approved premium masters. Cozy Cartoon is a simple procedural illustration, not a faithful recreation. Cartography is schematic, not geographic data.
- RCS-17: structural checks and explicit manual approval; no automated visual quality certification.
- RCS-18: browser WebCodecs H.264/AAC muxing, 1080×1920 at 30 fps. Actual output and Safari/iPad codec availability require device validation. Memory-bound export is suited to short reels.
- RCS-19: first-frame thumbnail, metadata, SRT, project JSON and local Motion.md.
- RCS-20: build/deploy workflow; Pages source must be enabled in repository settings.

## Next validation
Build, load on Safari and Chromium, export a silent and a voiced 13-second sample, inspect resolution, frame cadence, playback, audio and first frame. Then refine one editorial and one cartoon style using cleared original artwork before promoting either to a master. No automatic test workflow.

## GitHub catalog
Commit portable, rights-cleared project JSON to `projects/` (unique project id per production). Catalog projects are bundled on build and appear automatically in the browser library. Existing local edits are preserved; restore a published version as a separate copy from Projects. The included editorial study is a preliminary procedural sample, not an approved master.

## Browser edition 0.2 — RCS-21–35
- RCS-21/22: browser-specific procedures for all 26 departments and intent/style routing, editable action script. ChatGPT/GitHub remains the executor; no autonomous browser agents.
- RCS-23: overview and bounded 30-sample/s seeking, pixel-change curve and centroid, not native-frame tracking or speech recognition. Audio RMS/peak on imported/mixed audio, not source-video speech or LUFS.
- RCS-24–28: original path-based artwork, separate layered scene designs, material gradients, shadows, grain, camera push/pull/pan, wipe, manually timed word/viseme/speaker controls. 3D uses existing renderer. No mesh-deformation or painted reference-match claim.
- RCS-29: editable word timing and caption overlay; scene SRT remains scene-level. RCS-30: original synthesized score/cues, energy control, fixed attenuation and peak/RMS measurement. No licensed music catalog or automatic beat/key analysis.
- RCS-31: structural/creative review checklist, reading-rate flags and MP4 container metadata check. Manual visual playback/listening not performed by the build.
- RCS-32: portable v0.2 ZIP, manifest, hashes, design, motion and editable preset. Requires explicit full licence terms; imported assets excluded pending rights review. Official checker not run. No generic cross-engine importer.
- RCS-33/35: eight new edition-2 production candidates, separate IDs; eight original studies unchanged. Candidates require visual approval before becoming masters. Original documentary illustration, schematic cartography, manually timed silent cartoon; no archival footage or real route implied.
- RCS-34: explicit container metadata verification added after MP4 encoding. Real H.264/AAC export/playback on Safari and Chromium remains unverified until run on a supported device. No extra test Actions.

Edition 0.2 follow-up: edition filters and new-project duplication from v2 candidates; three-stage 3D assembly; timed SRT for explicit word tracks; nominal palette contrast review; upstream preset role and bounded ZIP import. These remain review candidates, not approved masters.

## Edition 0.3 — architecture correction RCS-36–41

This section supersedes the older in-browser editor workflow above. ChatGPT produces videos by reading the actual upstream skills and 26 browser adapters. The viewer now only lists projects, previews, plays, exports MP4/PNG/SRT/JSON and displays publication material. Prior local IndexedDB projects remain accessible read-only. Original sixteen catalog studies remain unchanged. The new custom-film contract loads statically compiled project-specific modules from films/<id>/film.ts. Custom films own the complete frame and optional audio. Style candidates, approved master records and feedback live in library/. No approved master has been invented. The Last Train is the first custom-coded original production candidate with four separate scene functions and synthesized original audio. Build/deploy, normal-speed playback and AAC export are separate checks. No extra test workflows. See AGENTS.md and browser-skills/RUNTIME.md.

## 0.4 Native skills integration
RCS-42–55: shared motion modules, direct original reconstruction.js, technical routing for all 26 departments, original analysis tools documented for agent-side execution, full draft style schema and source packaging. Viewer remains unchanged. Partial technical port: full real-app catalog, MapLibre/OSRM map renderer, native photoreal generative mode, all Vox effects, full optical layout runtime and automated original QA parity are not claimed. Examples exercise selected modules; actual visual/MP4 validation is distinct from build. No paid media or extra test Actions.

## 0.5 Advanced engines — RCS-56–114
Adds asynchronous queued frame preparation and cancellation, MapLibre/real route fixture, browser Real App component studies, twelve showcase concept studies, frame-sequence media compositor and opt-in Photorealistic production instructions. Original route.py and external geocoding remain agent-side. Native MP4 seeking is preview-only; strict export uses prepared frames and companion PCM. No Higgsfield account connected or generation performed; no external model/price verified. No paid calls, no AI asset or approved new master. New UI is approximate not a complete exact upstream port. Map imagery depends on live tiles; no new verified Scotland/Amsterdam geometry obtained. Technical sample includes upstream New York route and a synthetic frame-sequence test; not a new factual trip. All prior projects preserved. Build, actual browser rendering, audio playback and MP4 checks are separate. See ADVANCED-STATUS.md.

## 0.6 Production Completion
Native Mediabunny decoder added without replacing the existing exporter or indexed sequence fallback. MapLibre supports optional DEM, globe plane marker, route-label collision avoidance and explicit route prep; transatlantic study added. Real App v2 action camera and three source-based app promotion candidates. Three ungenerated photorealistic briefs, actual upstream technical verifier used on local source fixtures, official Motion Package checker vendored. See COMPLETION-STATUS.md for each remaining task and evidence. No paid calls, no AI footage, no new editor or extra test Actions. Actual final exports and device validation remain open.
