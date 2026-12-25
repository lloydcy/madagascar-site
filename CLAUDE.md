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
- **Landing page sections (in order):** Why Madagascar?, Top Destinations, History, Culture, Wildlife, Language.
  Text is lorem ipsum placeholder; the owner will write it. Exception: Why Madagascar? has real text,
  written by Claude and the owner from facts on tour operator sites (own wording). Tone: inviting, "sell it",
  but every claim factual. No weather advice here: that gets its own section later.
- **Why Madagascar? topics:** Beaches and the sea, Ecotourism and biodiversity, History and culture. Each ends with
  a `data-destinations=""` slot in `index.html` where the owner writes destination ids; `home.js` turns them into
  links. The owner chooses the destinations; an empty slot shows nothing.
- Language will later get useful phrases
  and links to language-learning tools.
- **Region menu (on every page):** the regions across the top; hover/click a region to see a dropdown
  of its destinations. Regions are NOT clickable/pages yet; only destinations are links.
  On phones it collapses behind a ☰ button and regions expand as an accordion.

## Content rule
- **Placeholder content only** (lorem ipsum, clearly fake "Example ..." names, example.com links)
  until the owner provides real information. Do not add real hotels, restaurants, operators, prices,
  coordinates or directions on your own.
- Morondava holds placeholder example content that exercises every component; it is marked in data.js.

## Destination page (decided)
- Order: cover photo with name → section links → map (top right) → sections.
- Sections: What to see, How to get there, Where to stay, What to eat, Where to drink, History & Culture.
  Each link jumps to its section.
- What to eat (`eat`) holds restaurants and cafés; Where to drink (`drink`) holds bars, using the same
  fields and card as restaurants. Listings are the owner's personal favourites
  (e.g. Mahajanga, from when the owner lived there).
- Map floats top right; content flows beside it, then full width below it (CSS float). Full width on phones.
- **Hide-if-missing rule:** any field, card or section without data is not shown, and neither is its link.
- Data model per type is documented at the top of `data.js`:
  - Attraction: name, photo (square "postcard" on the left of the card; on top on phones), description (What is it?), why,
    cost (list of lines), website,
    tags (shown on the card; "Guide Required" always first, highlighted; also for future search),
    gettingThere (list of options), operatorIds.
    Card order (owner tried a table-style order and preferred this one): name, tags, What is it?,
    Why see it?, Cost, Getting there, Tour operators, then Website ↗ and Map ↗ links at the bottom.
  - Where to stay: a list of neighbourhoods (stay areas: name, description), each with
    "Hotels in this area" (name, cost, description, website, map). The owner isn't a hotel expert,
    so the value is the neighbourhood advice; hotels are a few the owner knows, not a full guide.
  - Restaurant / bar: name, price (1–3 shown as $–$$$), area, description, website.
  - Tour operators: stored once in the `operators` list, referenced by id (may get their own pages later).
  - History & Culture is per destination.
  - Attractions, hotels and restaurants have an optional `map` field: a Google Maps link to the
    place, shown as a "Map ↗" link. (Pins for every place on the destination map: planned later.)
- Each type has its own render function (component) in `destination.js`.
- Cover photos go in `images/destinations/<id>.jpg`; attraction photos in `images/attractions/<name>.jpg`.
- Photos from others (e.g. Wikimedia Commons, CC0 / CC BY / CC BY-SA only, never NC/ND) get a
  `photoCredit` { author, licence, licenceUrl, source }, shown as a caption under the postcard,
  **only when the licence requires attribution** (CC BY / CC BY-SA). Owner's decision: for CC0
  photos and the owner's own photos, store no credit data at all.
- `photoFocus` (optional, e.g. "22% center") picks which part of a photo the square crop keeps;
  useful for panoramas.
- Photos: the owner's originals are large; save web-sized copies (800 px on the long side, JPEG ~80%
  quality, about 100–150 KB) into `images/`, never the originals.
- Planned: operator pages; a search over attractions using `tags`.

## Planned: itineraries (not built yet)
Build after a few destinations have real content (itineraries are made out of destinations).
- **Pages:** `itineraries.html` (list of itinerary cards, filterable by duration, e.g. 1 week /
  2 weeks / 3+ weeks) and `itinerary.html?id=...` (one template for every itinerary: overview,
  day-by-day plan, recommendations, blog links).
- **Data:** a new `itineraries` list in `data.js`. Stops reference destinations **by id** (store once,
  refer by id, like operators), so they link to destination pages and can show name/region/photo.
  ```js
  { id, title, durationDays /* number, for filtering/sorting */, summary,
    stops: [{ days: "1–2", destinationId, notes }],
    blogs: [{ title, author, url }] }
  ```
- Possible extra: destination pages show "Featured in these itineraries" (search itineraries for the id).
- Placeholder content only until the owner provides real itineraries and blog links.

## Other planned features (not built yet)
- Language section: useful phrases and links to language-learning tools.
- Clickable regions / region pages.
- Going live (publishing to a real web address).
- Possibly a data check that warns about typos in data.js (mismatched region, unknown operator id,
  duplicate id, price outside 1–3).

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

## Visual design (decided)
- Palette taken from a Tsingy Rouge reference photo: burnt red header, orange accents, sand/cream
  backgrounds, dusk blue labels, night-sky footer. Defined once as CSS variables at the top of `style.css`.
- Headings serif (Georgia), body sans-serif.
- Cover photo: `images/hero-baobabs.jpg` (baobabs at night), owned by the site owner.
- The Tsingy reference photo is NOT licensed: never add it to the site. Only use photos the owner
  has the rights to.

## Open questions (fill in as decided)
- Audience and language(s): English only, or also French?
- Extra features: map, contact/booking form?

## Tech setup (current)
- Plain HTML, CSS and JavaScript; no framework, no build step.
- Files:
  - `data.js`: shared data (regions, destinations, `featured` ids for the landing page). Each destination's `region` must exactly match a name in `regions`; `id` is used in URLs and should not change.
  - `shared.js`: loaded by every page. Builds the header (region menu) and footer from the data, and provides `createCard(item)`.
  - `index.html` + `home.js`: landing page.
  - `destinations.html` + `app.js`: destinations list grouped by region, with search.
  - `destination.html` + `destination.js`: one template page for every destination, chosen by `?id=` in the URL.
  - `style.css`: styles for all pages; phone layout is in the `@media (max-width: 700px)` block at the end.
  - Every page loads scripts in this order: `data.js`, `shared.js`, then its own script.
- Preview: `.claude/serve.ps1` serves the folder at http://localhost:8080 (Python and Node are not installed).
- Git: installed at `C:\Program Files\Git\cmd\git.exe` (may not be on PATH in older sessions).
  This folder is a Git repository on branch `main`. Commit identity is set for this project only:
  name `lloydcy`, email `101066711+lloydcy@users.noreply.github.com` (GitHub's private noreply address;
  the owner doesn't want a real email in history). Earlier commits used the placeholder
  `lloydcy@example.com`; they are left as they are.
- GitHub: the code is on GitHub as the private repo `lloydcy/madagascar-site` (remote `origin`, branch `main`).
- Node.js not yet installed.
