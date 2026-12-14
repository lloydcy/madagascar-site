# Madagascar Tourism Website

## About this project
A tourism website for Madagascar, built as a learning project.

## About the owner
- Has a CS background (data structures, algorithms) and can read code that is explained,
  but does not yet write code independently.
- Is learning Claude Code through a step-by-step tutorial.
- When making changes: explain what changed and why, relate concepts to CS fundamentals,
  and keep each step small enough to review.
- The owner sometimes edits files directly (mostly content/text). Re-read files before editing.

## Site vision
- **Destinations by region:** popular destinations grouped by region.
- **Destination pages:** each destination has its own page with:
  - Housing (places to stay)
  - Food (places to eat)
  - Sites (things to see and do)
- **General Madagascar information:** practical and background info for visitors.

## Regions (decided)
Tourist regions, in this order, with their destinations:
- **Northwest:** Mahajanga (Mahajunga, Majunga)
- **North:** Diego, Nosybe
- **Northeast:** Toamasina (Tamatave), St Marie, Masoala
- **Central Highlands:** Tana (Antananarivo), Ambositra, Antsirabe, Fianarantsoa (Fianar)
- **Southeast:** Mananjary, Manakara, Ranomafana
- **South:** Ft. Dauphin, Toliara
- **West:** Morondava

Names in brackets are aliases: alternative names that search also matches.
Destination descriptions are placeholder drafts written by Claude; the owner will rewrite them later.

## Open questions (fill in as decided)
- Audience and language(s): English only, or also French?
- Look and feel: photo-heavy, minimal, magazine-style?
- Extra features: map, contact/booking form?

## Tech setup (current)
- Plain HTML, CSS and JavaScript; no framework, no build step.
- Files:
  - `data.js`: shared data (regions + destinations). Each destination's `region` must exactly match a name in `regions`; `id` is used in URLs and should not change.
  - `index.html` + `app.js`: destinations list grouped by region, with search.
  - `destination.html` + `destination.js`: one template page for every destination, chosen by `?id=` in the URL.
  - `style.css`: styles for both pages.
- Preview: `.claude/serve.ps1` serves the folder at http://localhost:8080 (Python and Node are not installed).
- Git: installed at `C:\Program Files\Git\cmd\git.exe` (may not be on PATH in older sessions).
  This folder is a Git repository on branch `main`. Commit identity is set for this project only:
  name `lloydcy`, placeholder email `lloydcy@example.com` (owner doesn't want a real email in public history;
  switch to a GitHub noreply address if the project is published on GitHub).
- Node.js not yet installed.
