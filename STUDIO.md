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
