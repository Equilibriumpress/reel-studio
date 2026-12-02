# Agent-side production tools
Use the original retained scripts when the current execution environment supports their dependencies. Inspect source and --help before execution. Python, ffmpeg, numpy, Pillow, OpenCV, librosa are agent-side, never required in the viewer or Pages. Record passed, failed or not_run per actual check.
## Reference
python skills/production/scripts/measure.py probe reference.mp4
python skills/production/scripts/measure.py cuts reference.mp4
python skills/production/scripts/measure.py frames reference.mp4 --range 0:5 --out frames.jpg
Use curve, ink, look, events and extract with the documented arguments. Use original recreate measurement/register/observe helpers and motion/reconstruction.ts for editable reconstruction.
## Typography
Use original prepare_font.py, font_specimen.py, stack_layout.py, caption_check.py. Match input schemas in script headers. Convert optical stack results to motion/typography.ts InkLine positions. Record licensed fonts and actual speech timing.
## Audio and color
Use original analyze_track.py, plan_music.py, score_mix.py and refgrade.py with actual media when dependencies are available. Measure actual loudness via ffmpeg/available tools. motion/audio.ts schedules cues, ducking and measures sample peak/RMS only; motion/effects.ts applies precomputed LUTs. No private audio pack.
## Delivery
python skills/production/scripts/verify_export.py final.mp4 --width 1080 --height 1920 --fps 30 --duration <expected> --audio required
python skills/qa-delivery/scripts/zone_check.py final.mp4 --platform reels --out-dir qa
Use check_assets.py only with its expected schema. Verify rendered frames, real-time playback, listening, loudness, technical decoding and seek independently. No extra Actions; build success is not QA.
## Package
python production-tools/package_film.py <project-id> <output.zip> --license-id <SPDX-or-LicenseRef> --license-file <explicit-terms-file>
Source-portable context for this runtime, not a universal executable timeline. Official schema/checker validation still required.

## Advanced media
python production-tools/prepare_clip.py input.mp4 public/media/<film>/<revision> --source <source> --license <terms>
Normalizes to 30fps numbered JPEG frames, extracts PCM audio, verifies inventory and writes source/frame hashes. Agent-side only; final browser MP4 remains unchanged. Inspect actual frame continuity, public asset rights, memory and sound. No AI provider is called by this script.

## 0.6
- `python production-tools/route_checked.py <origin> <destination> --mode walk --out <new.json> --provider-attribution <actual provider>`: invokes original route.py with explicit mode and caches source/provenance; optional --terrain. No fake geometry.
- `python production-tools/qa_film.py projects/<id>.json <actual-export.mp4> --audio required --out <new-evidence-dir>`: original verifier and measure.py probe/cuts/frames. Optional observed ROI curve, --zones for original zone check. No extra Actions; manual review remains required.
- `package_film.py` now invokes unchanged official upstream checker on a temporary directory before writing ZIP. Requires Node and explicit redistribution rights; not a universal executable timeline.
