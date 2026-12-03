# ACM quality and delivery
The normal Pages workflow is unchanged. The bounded check-acm.mjs samples the actual ReelCraft native portrait host when Chrome is available. It uses the original validate, readingTime and safeZoneHits, original character pose validator and original morph endpoint checks. It is not the full gate, no-motion analysis or final MP4 validation.

For original full quality tools, prepare the pinned submodule with node production-tools/prepare-anidoodle.mjs. Provision the original engine's local esbuild, playwright-core, Chromium and ffmpeg prerequisites per its documentation. No installation or separate GitHub Action is performed here. Then run:

    node production-tools/acm-original-qa.mjs acm01 still --frame 360
    node production-tools/acm-original-qa.mjs acm01 gate
    node production-tools/acm-original-qa.mjs acm01 framecheck
    node production-tools/acm-original-qa.mjs acm01 gate --mp4 /absolute/path/to/reelcraft-export.mp4

Repeat for acm02 through acm08. Full gate streams many frames and takes time. Do not equate its standalone reference rendering with an exact final ReelCraft encode; verify the actual exported MP4 and inspect visual results, audio and iPad/Safari playback separately. The bridge stages original linked project sources and the licensed font/asset, and never modifies a published source or performs an automatic ship. The full gate bridge has not been executed in this session.
