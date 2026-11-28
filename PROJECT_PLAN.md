# Fieldline seven-day MVP plan

Start date 28 November 2026, local time in India. The demonstration target is 4 December 2026. Day 1 ships the foundation. The first Day 2 increment adds offline panning, zoom, layer controls, and a 3D tilt of the fictional schematic with shared playback. The geographic renderer and public basemap remain planned.

| Day | Deliverable | Acceptance check |
| --- | --- | --- |
| 1 · 28 Nov | Repository, requirements, original React/TypeScript command centre, fictional schematic and basic replay | Open the dashboard, select an asset, seek a milestone, view logistics, and export a labeled snapshot. |
| 2 · 29 Nov | Pan and zoom, layer controls, 2D geographic view and lightweight 3D scenario view | Switch representations at the same exercise time. Replay from local data and keep synthetic geography distinct from public basemap context. |
| 3 · 30 Nov | Validated scenario ingestion, cached public environmental context, linked entity graph | Select an entity and see related events and records with sources. Distinguish cached public observations from simulated data and show age and availability. |
| 4 · 1 Dec | Editable administrative equipment and maintenance records, persistent local audit, versioned report export | Edit a fixture record, reload, and verify the record and audit entry. Export a report containing the exercise time and provenance. |
| 5 · 2 Dec | Civilian imagery ROI and lightweight local detection, plus labeled annotation fixtures | Upload a licensed benchmark image, select a rectangle and polygon, and show classes, boxes, counts and confidence. Compare two dates. Confirm exercise equipment boxes show annotation provenance. |
| 6 · 3 Dec | Local document summaries and combined exercise and imagery reports | Summarize an approved sample document with traceable excerpts or page references. Run offline with provisioned assets. |
| 7 · 4 Dec | Integrated demo, Windows setup guide, fixture provenance inventory, offline and performance checks | On the RTX 3050 laptop, run the complete demo without internet after setup. Record actual memory and latency for imagery and document workflows and verify exported data labels. |

## Implementation priorities

- Keep browser fixtures and UI independent of model runtimes. Use a local service where inference, persistence, or document parsing warrants it. Run one inference model at a time, measure VRAM on the target laptop, and check CPU fallback before claiming support. Lightweight detection and quantized document models are candidates pending license and benchmark checks.
- Evaluate MapLibre for 2D and a lightweight CesiumJS or equivalent view for 3D. Use bundled synthetic terrain first. Optional public imagery and environmental downloads need attribution and offline behavior.
- Prefer one working path through an exercise, one approved civilian imagery sample, one document and one export. If time is tight, defer floating panels, expanded class coverage and extra report formats. Preserve visible provenance and the offline demo.
- Store source, installation instructions, plan, and redistributable sample fixtures in the selected GitHub repository after approval. Record dataset and model licenses before committing assets. Use a private repository if the owner chooses one.
