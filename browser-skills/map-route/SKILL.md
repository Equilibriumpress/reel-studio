---
name: map-route
description: Browser MapLibre route animation from verified geographical geometry.
---
# Route Cinema
Read original [MODE](../../skills/animator/modes/map-route/MODE.md) and template. Use the original route.py as agent-side geocoder/routing tool when network and provider terms allow it; no queries from viewer. Resolve locations, confirm correct coordinates, mode and provider; never silently convert failed land route to flight. Original script's auto flight fallback must be explicitly reviewed. Nominatim/Photon and OSRM community limits apply: few requests, cache, no bulk or autocomplete. If unavailable, use rights-cleared verified GPX/GeoJSON, otherwise stop. Record provenance, date, permission, actual provider and geometry, route distance/time if supplied. For flights use greatCircle and label illustrative, not actual flight plan.
Use motion/maplibre.ts createMapRoute, source style light/dark/color, async beforeFrame and release. Original route fixture is demonstration only; don't treat it as current routing. MapLibre is bundled locally, tiles need network and permitted use. Attribution is burned into frames. Wait for loaded/areTilesLoaded and idle; fail on timeout or tile error, never encode a blank map. Verify endpoint pins, whole route, building geometry and label contrast in actual first/middle/end frames. No invented distance or time.
GPX/GeoJSON: import single continuous line, no joining separated segments. Multi-stop data is supported as labeled points; verify their position against route. Antimeridian splitting and terrain DEM integration are not implemented. Use original Python script for geography only; final export browser-side.

## 0.6
Use production-tools/route_checked.py for explicit-mode route preparation, provenance and cache (actual provider must be identified). Do not publish geometry if source requests fail or rights are unconfirmed. Optional terrain uses attributed Terrarium DEM. Flight coordinates may be calculated as great circle, never as observed track. Route labels use collision avoidance; inspect actual frames for omitted labels.
