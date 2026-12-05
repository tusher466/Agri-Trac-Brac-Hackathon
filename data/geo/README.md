# Geo Data — FosolGhori

## Phase 1: Synthetic only

- `apps/web/src/mocks/index.ts` contains 8 `UPAZILA_MOCK` points with lat/lng, district, division, acreage, demand, supplyIndex, status (glut/balanced/shortage), predictedPriceChange, crop.
- `apps/web/public/geo/` is empty placeholder for Phase 2 real boundaries.
- UI uses these mock lat/lng markers for Observatory demo — **not real boundaries**. Chips say "Synthetic Data — clearly labelled".

## Phase 2 Plan: Real boundaries

- **Source:** Humdata COD-AB-BGD — Common Operational Dataset Administrative Boundaries for Bangladesh.
  - URL: https://data.humdata.org/dataset/cod-ab-bgd
  - Levels: Country (0), Division (1), District (2), Upazila (3), Union (4) GeoJSON + Shapefile.
  - License: **CC BY-SA 3.0 IGO** — requires attribution "Source: OCHA / Bangladesh Bureau of Statistics? via Humanitarian Data Exchange" and ShareAlike if derived.
  - Attribution plan: In app footer `© OCHA/BBS via HDX CC BY-SA 3.0 IGO` + in About page + in this README.
- **Processing:**
  - Use upazila level (BGD ADM3) GeoJSON filtered to 8 focus upazilas initially: Faridpur Sadar, Rajbari Sadar, Pabna Sadar, Bogura Sadar, Munshiganj Sadar, Rangpur Sadar, Jashore Sadar, Mymensingh Sadar.
  - Convert to TopoJSON for smaller bundle, store in `data/geo/bgd_adm3.json` + `apps/web/public/geo/bgd_adm3.topo.json`.
  - PostGIS import: `shp2pgsql` → table `geo_upazila` with geometry + id matching DAE codes.
  - Map libs: client-side Leaflet (dynamic import) + OSM tiles, not Google, ODbL compliance.
- **Privacy:** Boundaries are public administrative — no personal data. Farmer holdings not geocoded to household precise GPS in MVP; only upazila centroid + village name text.
- **Data hygiene:** Keep synthetic mock in `src/mocks/` but add toggle `VITE_USE_REAL_GEO=true` for Phase2 build; fallback to synthetic if fetch fails.
- **Other geo:** Cold storage lat/lng currently synthetic approximate from Wikipedia district centroids ±0.02 jitter; Phase2 replace with real surveyed GPS via field collection with consent.

## License note

- This folder currently contains no third-party geo files (synthetic). Upon adding COD-AB-BGD in Phase 2, we will include LICENSE file with CC BY-SA 3.0 IGO text and attribution JSON.
- OSM tiles © OpenStreetMap contributors ODbL.

## Synthetic disclosure checklist

- UI Chip "Synthetic"
- README.md root notes synthetic
- Docs note synthetic baseline
- Video script notes synthetic maps

