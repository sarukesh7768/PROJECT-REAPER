# Fieldline

Fieldline is a local-first exercise workspace for reviewing fictional scenarios, analysing civilian imagery, and keeping an administrative and audit record. It uses an original dark, map-first interface inspired by the density and workspace layout of Maven-style dashboards. The seven-day MVP targets ₹0 additional software spend on a Windows laptop with an RTX 3050 and 6 GB of VRAM.

## Run on Windows

From this repository, with Node.js 22 and npm available:

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the localhost address printed by Vite. Run `npm.cmd run build` to type-check and build, then `npm.cmd run preview` to serve the production build locally. Initial dependency acquisition requires internet access. The Day 1 app uses bundled fixtures and system fonts and makes no runtime data requests. The UI requires no GPU inference.

## Current dashboard

- The Breakwater exercise uses a fictional schematic in flat 2D and tilted 3D views. Both views share playback time and asset selection. Drag the map or focus it and use the arrow keys to pan. Use the map controls to zoom, recenter, and toggle the grid or asset layer.
- Playback supports play, pause, replay, reset, scrubbing, and milestone jumps.
- Logistics shows read-only administrative fixture records. Audit shows playback and export actions for the current browser session and clears on refresh.
- Export snapshot downloads a JSON report with the exercise time, elapsed milestones, administrative fixtures, and an explicit `SIMULATED` provenance field.

## MVP requirements

| Module | Intended demonstration |
| --- | --- |
| Command Centre | Original charcoal workspace, compact navigation, map-first layout, timeline, sortable records and task-specific panels. Collapsible or resizable panels as space permits. |
| Geospatial workspace | Interactive 2D and 3D views of fictional exercises, with separately attributed public terrain, environmental and civilian imagery context. |
| Exercise assets and replay | Deterministic historical playback of fictional aircraft, drones, ground vehicles and vessels, with selectable details and timestamped events. |
| Imagery | Upload approved civilian imagery, select a rectangle or polygon, view boxed detections with counts and filters, and compare image dates. Model inference includes confidence and class coverage. Fictional exercise boxes come from annotations and carry a simulated label. |
| Data fusion and graph | Link scenario, asset, event, administrative record and public environmental observation. Show relationship sources and timestamps. |
| Local document summaries | Import text and approved documents locally, return summaries with page or section references, and mark model-generated output for review. |
| Administrative logistics | Equipment inventory, inspection and maintenance history using demo records. |
| Reports and audit | Export provenance-tagged exercise and imagery reports. Persist and export an audit trail of imports, model actions, changes and exports. |

### Data and scope

- **Simulated** applies to fictional exercise geography, movements, records and any fictional equipment detections, including tank-shaped fixtures. Fixture detections are annotations.
- **Public environmental** applies to attributed weather or environmental observations with source and observation date. Cache status and observation age belong in the UI and exports.
- **Civilian imagery** uses user-approved, licensed public or benchmark inputs. Candidate classes include civilian aircraft, cars, trucks, vessels and people in consented or benchmark imagery. Buildings and helicopters depend on verified model and imagery coverage. Show unavailable classes and insufficient resolution explicitly.
- Local AI processing uses user-approved files. Keep private input files, generated output containing private material and model weights out of Git.
- The scope is non-operational. Live military tracking, targeting and weapons engagement are excluded.

See [PROJECT_PLAN.md](PROJECT_PLAN.md) for delivery order and acceptance checks. GitHub setup is pending user selection and push authorization.
