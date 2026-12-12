# Browser motion library
Production tools for ChatGPT, not viewer presets. Import only relevant components in films/<id>/film.ts. Seconds except shapeGlitch frame index.
- core: time, camera, trace, surfaces, fitted labels.
- vox: Canvas adaptation of original VoxKit paper, cutouts, marks, bars, spotlight, captions, camera. Partial adaptation.
- animator: data graph, five minimal patterns, coordinate route projection, basic stick poses. Use verified coordinates; no MapLibre/OSRM integrated. Sixth mode zachdfilms requires paid generative video upstream; use original custom 3D as an alternative, not a photoreal equivalent.
- breakdown: parameterized Three.js parts/materials, explode, labels.
- reconstruction: direct unchanged upstream reconstruction.js via adapter.
- ui: conceptual state-driven phone and camera, not the full original app catalog.
- effects: source-block ShapeGlitch adaptation without high-contrast flashes, matte, filters, .cube LUTs.
- typography: measured text fit, precomputed optical stack placement, timed word drawing. Use original stack_layout.py for optical collision calculations.
- audio: scheduling and sample peak/RMS, not LUFS.
Source: original claude-reel-studio at 91b7ce4f7d5f6c1f3fca32409f7483bf9318e676. Original notices and licences retained. Ports are new code based on original concepts; reconstruction imports original code.

## Advanced engines 0.5
- maplibre.ts: live OpenFreeMap route layer, actual coordinates, camera, extrusion, globe, attribution, strict tile wait, GeoJSON/GPX parser. No antimeridian split or DEM; actual device performance pending.
- video.ts: prepared CFR frames and companion audio; native video seek preview only. No universal in-browser MP4 demux/decoder yet.
- real-app.ts: independently authored approximations of the original component families; not pixel-equivalent. showcase.ts: twelve concept studies, not original private assets.
- photoreal.ts: source-clip compositor and outlined title; requires external, explicitly approved media. No generator bundled.

## 0.6 completion
Native timestamp decoder (Mediabunny 1.66.5, MPL-2.0, https://github.com/Vanilagy/mediabunny) with explicit opt-in, trim/rate and primary audio scheduling. Original package notices remain intact; dependency licence/source links recorded. Real App v2 action-linked components and split compositing; source-based app promotion candidates. MapLibre optional DEM and globe icon. Actual device and visual verification remains separate. No generative media bundled.

## Premium product cinema
`premium-breakdown.js` adapts the retained upstream breakdown HTML at source level, including its material and texture system, complete shape library, copy/grid geometry, bounding-box camera fit and part-anchored labels. Use an original or verified part specification. The smartphone and keyboard films are direct examples; new instances use detached canvases, no global autoplay and explicit disposal. Actual rendered frames and browser export remain separate acceptance checks.

## Advanced examples — second production round
- `minimal-story.js`, `character-story.js`: direct retained MIT original template adapters, detached canvases and deterministic render time.
- `editorial-plates.ts`, `advanced-compositing.ts`: original animated illustration layers, masks, grid and pixel stretch, tessellated quadrilateral mapping. Not live-action segmentation.
- `cinematic-grades.ts`: original 17³ LUT curves, trilinear interpolation and cube text export helper. Not measured reference matching or relighting.
- `crystal-replay.ts`: original game logic and reference routes, seeded offline replay, no multiplayer backend.
- `cinema-score.ts`: original synthesized sound.
Actual frames and export remain separate acceptance checks.

## Advanced Animation Lab
- `aal-common.ts`: reusable offscreen Three.js stage, explicit resource cleanup, material and orbit helpers.
- `aal-physical.ts`: seeded fixed-step cloth, angular domino approximation, midpoint flow tracers with replay snapshots.
- `aal-morph.ts`: same-topology morph, stepped stop-motion time and staggered growth.
- `aal-volume.ts`: half-resolution ray-integrated fog and procedural height field.
- `films/aal-*`: twelve independent review candidates. AAL02 uses real pinned CC0 video prepared in the existing build; no synthetic fallback. Other studies use original programmatic art and music. Scientific, geographic and physical simplifications are recorded in each production record. No extra Actions or exporter changes.

## Anidoodle
Original pinned upstream Git submodule, unchanged source. prepare-anidoodle.mjs stages the engine and mechanical example in .anidoodle-generated; anidoodle-adapter.ts hosts the original frame runtime, anidoodle-gallery.ts maps all 32 original drawing films, and anidoodle-score.ts composes an original score with original DSP/SFX. Original portrait-safe inset keeps the original art aspect ratio. No replacement drawing engine.

## Cinema Technique Bridge 1.0
See cinema-bridge/README.md. Four pinned portable source modules; the Neural Signals lab demonstrates opt-in native portrait composition. Do not copy entire Cinema renderers or infer export approval from source identity.
