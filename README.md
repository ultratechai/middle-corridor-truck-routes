# Middle Corridor & Caucasus truck freight estimates (open data)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25509735.svg)](https://doi.org/10.5281/zenodo.25509735)

Machine-readable road freight estimates for 25 truck routes across **China (Xinjiang, via Khorgos)**, the **South Caucasus, Türkiye, Central Asia (incl. the Caspian ferry Aktau/Kuryk – Alat) and Eastern Europe**: road distance, border crossings with names, transit days and an indicative EUR price range for a full tent truck.

Open freight datasets exist for the Balkans and East Africa, but we could not find one for the Middle Corridor road legs, so we publish ours.

| File | Contents |
|---|---|
| `routes.csv` | one row per route |
| `routes.json` | same rows + sources, update date, method note |

Example: Baku → Tbilisi, 547 km, 1 border (Red Bridge), 2–3 days, €650–1,500.

## Method
Distances are great-circle distances × road factor between real waypoints; prices = market rate per km × vehicle factor + base, border and ferry fees, using the public sources listed in `routes.json`. These are **planning estimates, not quotes** — real prices come from carriers' offers on [LoadExport](https://loadexport.com/routes). Russia, Belarus, Iran and occupied territories are not covered.

## Licence
Data: **CC BY 4.0** — attribute "LoadExport (loadexport.com), UltraTechAI OÜ". Code (`gen.mjs`): MIT.

Interactive version with documents per route: <https://loadexport.com/routes> · Price calculator: <https://loadexport.com/calculator>
