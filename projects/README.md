# GitHub project catalog

Commit project JSON here. For new productions, use renderer: custom and a matching films/<id>/film.ts. JSON-only legacy studies are retained, but do not use them to constrain original new films. Read AGENTS.md and browser-skills/RUNTIME.md. Public media must be cleared for redistribution. The viewer is read-only and the build publishes the catalog. Existing IndexedDB copies are preserved in Local archive.

## Production catalog
Historic placement is explicitly recorded in `library/production-catalog.json`. ChatGPT authors new series and their profiles in this registry, and new films in `projects/` and `films/`. For new films use `library: {group, section, episode, techniques, status}` in project JSON. Use a new unique ID and the existing episode with `revisionOf` for revisions. Only set archived or approved on explicit user instruction. The library reads committed metadata automatically; no local series or production editor.

Use group kind `series`, `standalone`, or `collection`. Series require an episode number. Revisions retain their original episode and link to the previous version. `library.publication` holds separate draft TikTok and Instagram texts and hook. Validate with `npm run check:catalog`. Legacy catalog metadata is retained without modifying film JSON.
