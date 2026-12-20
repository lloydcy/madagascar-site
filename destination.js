// DESTINATION PAGE (destination.html)
// One template for every destination. Which one to show comes from the URL:
//   destination.html?id=morondava  →  shows Morondava
//
// RULE: anything without data is not shown. A missing field, card or section
// simply doesn't appear (and neither does its link at the top).

// ---------- 1. FIND THE DESTINATION ----------
// location.search is the "?id=morondava" part of the URL; URLSearchParams parses it.
const id = new URLSearchParams(location.search).get("id");
// Linear search, O(n): fine for a few dozen items.
const item = items.find(it => it.id === id);

const coverEl = document.getElementById("destination-cover");
const pageEl = document.getElementById("destination");

// ---------- 2. SMALL HELPERS (used by every component) ----------

// Is there anything to show? Empty strings, empty lists, null and undefined all count as "nothing".
function hasContent(value) {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return value.trim() !== "";
  return true;
}

// A labelled field, e.g. "Why see it?" + its text. Returns "" (nothing) if there's no value.
// format turns the raw value into HTML (default: a paragraph).
// This one function enforces the "don't show what's missing" rule for every field.
function field(label, value, format = paragraph) {
  if (!hasContent(value)) return "";
  return `
    <div class="field">
      <span class="field-label">${label}</span>
      ${format(value)}
    </div>
  `;
}

function paragraph(text) {
  return hasContent(text) ? `<p>${text}</p>` : "";
}

function bulletList(lines) {
  return `<ul>${lines.map(line => `<li>${line}</li>`).join("")}</ul>`;
}

// A list becomes bullets, a single sentence stays a paragraph. Lets a field hold either.
function listOrParagraph(value) {
  return Array.isArray(value) ? bulletList(value) : paragraph(value);
}

// External link that opens in a new tab. Returns "" if there's no URL.
function websiteLink(url, text = "Website") {
  if (!hasContent(url)) return "";
  return `<a class="website-link" href="${url}" target="_blank" rel="noopener">${text} ↗</a>`;
}

// Render every item of a list with a component; "" if the list is empty.
function renderList(list, component, className) {
  if (!hasContent(list)) return "";
  return `<div class="${className}">${list.map(component).join("")}</div>`;
}

// Neighbourhood line under a card's name, e.g. "📍 Village Touristique". "" if no area.
function areaLine(area) {
  return hasContent(area) ? `<p class="area">📍 ${area}</p>` : "";
}

// ---------- 3. COMPONENTS: one reusable function per type ----------

// TOUR OPERATOR (shown inside an attraction card)
function renderOperator(operator) {
  const contact = hasContent(operator.contact) ? ` · ${operator.contact}` : "";
  return `<li><strong>${operator.name}</strong>${contact} ${websiteLink(operator.website)}</li>`;
}

// TAGS. "Guide Required" is a practical warning, so it always goes first and gets its own colour.
const GUIDE_TAG = "Guide Required";

// Put "Guide Required" first; keep every other tag in its original order.
// This is a stable partition, O(n): one pass picks out the guide tag, one pass the rest.
function sortTags(tags) {
  return [
    ...tags.filter(tag => tag === GUIDE_TAG),
    ...tags.filter(tag => tag !== GUIDE_TAG),
  ];
}

function renderTags(tags) {
  if (!hasContent(tags)) return "";
  return `<div class="tags">${tags.map(tag =>
    `<span class="tag${tag === GUIDE_TAG ? " tag-guide" : ""}">${tag}</span>`
  ).join("")}</div>`;
}

// PHOTO CREDIT for photos that aren't the owner's. Creative Commons licences ask for
// author, source, licence (with a link) and a note if the photo was changed (we resize it).
// No credit object → "" (the owner's own photos have none).
function photoCredit(credit) {
  if (!hasContent(credit)) return "";
  const author = hasContent(credit.source)
    ? `<a href="${credit.source}" target="_blank" rel="noopener">${credit.author}</a>`
    : credit.author;
  const licence = hasContent(credit.licenceUrl)
    ? `<a href="${credit.licenceUrl}" target="_blank" rel="noopener">${credit.licence}</a>`
    : credit.licence;
  return `<figcaption class="photo-credit">Photo: ${author}, ${licence}, resized</figcaption>`;
}

// ATTRACTION ("What to see")
function renderAttractionCard(attraction) {
  // Look up each operator id in the shared operators list (data.js).
  // .filter(Boolean) drops any id that wasn't found (e.g. a typo), instead of breaking the page.
  const attractionOperators = (attraction.operatorIds || [])
    .map(opId => operators.find(op => op.id === opId))
    .filter(Boolean);

  const tags = sortTags(attraction.tags || []);
  // Photo on the left, text on the right. No photo → no image, and the text takes the full width.
  // loading="lazy": the browser only downloads a photo when it's about to scroll into view.
  // <figure> groups the photo with its caption (the credit), so they move together.
  const photo = hasContent(attraction.photo)
    ? `<figure class="card-figure">
         <img class="card-photo" src="${attraction.photo}" alt="${attraction.name}" loading="lazy"
              ${hasContent(attraction.photoFocus) ? `style="object-position: ${attraction.photoFocus}"` : ""}>
         ${photoCredit(attraction.photoCredit)}
       </figure>`
    : "";

  // data-tags also stores the tags on the element, ready for the future search.
  return `
    <article class="info-card attraction-card${photo ? " has-photo" : ""}" data-tags="${tags.join(", ")}">
      ${photo}
      <div class="card-body">
        <h3>${attraction.name}</h3>
        ${areaLine(attraction.area)}
        ${renderTags(tags)}
        ${field("What is it?", attraction.description)}
        ${field("Why see it?", attraction.why)}
        ${field("Cost", attraction.cost, bulletList)}
        ${field("Getting there", attraction.gettingThere, listOrParagraph)}
        ${field("Tour operators", attractionOperators,
                list => `<ul class="operator-list">${list.map(renderOperator).join("")}</ul>`)}
        ${websiteLink(attraction.website)}
        ${websiteLink(attraction.map, "Map")}
      </div>
    </article>
  `;
}

// HOTEL: one line in a neighbourhood's hotel list.
function renderHotel(hotel) {
  const cost = hasContent(hotel.cost) ? ` · ${hotel.cost}` : "";
  return `
    <li>
      <strong>${hotel.name}</strong>${cost}
      ${websiteLink(hotel.website)}
      ${websiteLink(hotel.map, "Map")}
      ${paragraph(hotel.description)}
    </li>
  `;
}

// STAY AREA ("Where to stay"): a neighbourhood, what it's like, and hotels in it.
// Same pattern as attraction → operators: a component that uses a smaller component for its list.
function renderStayArea(area) {
  return `
    <article class="info-card stay-area-card">
      <h3>${area.name}</h3>
      ${paragraph(area.description)}
      ${field("Hotels in this area", area.hotels,
              list => `<ul class="hotel-list">${list.map(renderHotel).join("")}</ul>`)}
    </article>
  `;
}

// RESTAURANT or BAR ("What to eat", "Where to drink"). price is stored as a number (1–3) and displayed as $, $$ or $$$.
function renderRestaurantCard(restaurant) {
  const price = [1, 2, 3].includes(restaurant.price)
    ? `<span class="price" title="Price level ${restaurant.price} of 3">${"$".repeat(restaurant.price)}</span>`
    : "";
  return `
    <article class="info-card restaurant-card">
      <h3>${restaurant.name} ${price}</h3>
      ${areaLine(restaurant.area)}
      ${paragraph(restaurant.description)}
      ${websiteLink(restaurant.website)}
      ${websiteLink(restaurant.map, "Map")}
    </article>
  `;
}

// MAP: an OpenStreetMap embed centred on coords. No coords → no map.
function renderMap(coords, title) {
  if (!hasContent(coords)) return "";
  const [lat, lon] = coords;
  const d = 0.25; // how far (in degrees) the map shows around the point
  const bbox = [lon - d, lat - d, lon + d, lat + d].join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`;
  const larger = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=11/${lat}/${lon}`;
  return `
    <aside class="dest-map">
      <iframe title="Map of ${title}" src="${src}" loading="lazy"></iframe>
      <a href="${larger}" target="_blank" rel="noopener">View larger map ↗</a>
    </aside>
  `;
}

// A page section with its subheading. The id lets the links at the top jump to it.
function renderSection(section) {
  return `
    <section id="${section.id}" class="detail-section">
      <h2>${section.heading}</h2>
      ${section.html}
    </section>
  `;
}

// ---------- 4. BUILD THE PAGE ----------
if (!item) {
  coverEl.remove(); // no cover banner for a bad link
  pageEl.innerHTML = `
    <h1>Destination not found</h1>
    <p>We couldn't find that destination. <a href="destinations.html">See all destinations</a>.</p>
  `;
} else {
  document.title = `${item.title} – Madagascar`; // browser tab text

  // Cover banner: photo if there is one, otherwise the fallback colours from style.css.
  if (hasContent(item.image)) {
    coverEl.classList.add("has-photo");
    coverEl.style.backgroundImage =
      `linear-gradient(rgba(29, 31, 42, 0.2), rgba(29, 31, 42, 0.55)), url("${item.image}")`;
  }
  const aliasLine = hasContent(item.aliases) ? `<p class="aliases">also: ${item.aliases.join(", ")}</p>` : "";
  coverEl.innerHTML = `
    <div class="dest-cover-inner">
      <p class="region-label">${item.region}</p>
      <h1>${item.title}</h1>
      ${aliasLine}
    </div>
  `;

  // All possible sections, in page order. Each one's html is "" when it has no content...
  const sections = [
    { id: "see", heading: "What to see",
      html: renderList(item.see, renderAttractionCard, "card-stack") },
    { id: "getting-there", heading: "How to get there",
      html: hasContent(item.gettingThere)
        ? `<ol class="steps">${item.gettingThere.map(step => `<li>${step}</li>`).join("")}</ol>`
        : "" },
    { id: "stay", heading: "Where to stay",
      html: renderList(item.stay, renderStayArea, "card-stack") },
    { id: "eat", heading: "What to eat",
      html: renderList(item.eat, renderRestaurantCard, "card-stack") },
    // Bars use the same component as restaurants: same fields, same card.
    { id: "drink", heading: "Where to drink",
      html: renderList(item.drink, renderRestaurantCard, "card-stack") },
    { id: "history", heading: "History & Culture",
      html: paragraph(item.history) },
  ].filter(section => section.html !== ""); // ...and empty ones are dropped here.

  // Links at the top: only for the sections that survived the filter.
  const sectionLinks = sections.length > 0
    ? `<nav class="section-links dest-section-links">
         ${sections.map(s => `<a href="#${s.id}">${s.heading}</a>`).join("")}
       </nav>`
    : "";

  const tags = hasContent(item.tags)
    ? `<div class="tags">${item.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}</div>`
    : "";

  // Order matters for the layout: the map comes right after the links, so it floats
  // at the top right and the description and sections flow down beside it.
  pageEl.innerHTML = `
    ${sectionLinks}
    ${renderMap(item.coords, item.title)}
    ${paragraph(item.description).replace("<p>", '<p class="lead">')}
    ${tags}
    ${sections.map(renderSection).join("")}
  `;
}
