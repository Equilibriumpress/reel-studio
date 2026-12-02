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
