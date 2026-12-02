# ReelCraft Studio — ChatGPT production protocol (0.3)

ChatGPT is the producer, director, researcher, animator, editor and sound designer. ReelCraft Studio is only a library, deterministic preview player and browser-side exporter. Do not make the user operate production tools inside the viewer. GitHub is the authoritative source of every film, style, master and feedback decision. Preserve all existing projects and upstream files.

## Required workflow for a new film
1. Read [Producer](browser-skills/producer/SKILL.md), its upstream original and the user's confirmed brief. Determine original/template/recreate/edit intent and rights. Ask only essential missing questions. Use [skill index](browser-skills/README.md) to choose departments and read both actual upstream SKILL.md and the browser adaptation plus relevant references. Record which were applied.
2. Read [Director](browser-skills/director/SKILL.md), design the story, shot intent, motion, audio and risk-first sample. Use unique art and animation for each project unless the user explicitly requests a master template.
3. Read [runtime contract](browser-skills/RUNTIME.md). Create projects/<id>.json and films/<id>/film.ts, MOTION.md, PRODUCTION.md, sources.json. Write actual scene functions and audio as needed. Do not shoehorn production into the eight legacy presets. Use original programmatic illustration and cleared real media; no AI images unless explicitly requested, no paid services or native RAEA dependency.
4. Review the highest-risk moment, full rough cut and final output using actual available evidence. Mark unverified checks explicitly. Use [QA](browser-skills/qa-delivery/SKILL.md). Keep old films intact and store style locks, master versions and feedback in library/. Only the user approves masters.
5. Commit through GitHub. The existing Pages workflow builds and deploys. No extra test Actions. The viewer renders and exports the committed film. Check deployment and communicate any blocker. Do not claim playback or MP4 verification without running it.

For scoped feedback, read existing film source and feedback, adjust only requested shots and preserve approved masters unless the user explicitly approves a master change. All upstream native paths, RAEA commands and paid/AI media calls are subordinate to the browser adapters and user constraints. The studio never executes agents itself.

## Native skill integration (0.4)
Before creating film-specific code, read browser-skills/NATIVE-INTEGRATION.md, motion/README.md and the selected original MODE.md/component source. Reuse shared components where appropriate; bespoke scenes remain unrestricted. Read production-tools/README.md for agent-side measurement, font, caption, audio and export tools; execute only when accessible and report evidence. Full style locks use library/styles/SCHEMA.md. No extra viewer screens or test workflows.

## Advanced engines (0.5)
Read browser-skills/map-route/SKILL.md, real-app/SKILL.md or photorealistic-cinema/SKILL.md when relevant. Route research and external generation are agent-side only. AI generation is strictly opt-in for named project and approved cost; no keys, calls or billing in viewer. Use asynchronous beforeFrame for maps and prepared media; source MP4 seeking is preview-only. For strict export, prepare a numbered CFR sequence and separate audio; no silent substitutions. No new editor, no additional test Actions.
