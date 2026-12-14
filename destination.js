// DESTINATION PAGE (destination.html)
// One template for every destination. Which one to show comes from the URL:
//   destination.html?id=morondava  →  shows Morondava

// 1. READ THE ID FROM THE URL.
//    location.search is the "?id=morondava" part; URLSearchParams parses it.
const id = new URLSearchParams(location.search).get("id");

// 2. FIND THE MATCHING ITEM.
//    .find() is a linear search: it checks items one by one and returns the first match.
//    O(n), fine for 16 items. For thousands you would build a Map (id → item) once,
//    giving O(1) lookups.
const item = items.find(it => it.id === id);

const pageEl = document.getElementById("destination");

// 3. BUILD ONE SECTION (Where to stay / Where to eat / What to see).
//    If the list is empty, show a placeholder instead of an empty heading.
function renderSection(heading, places) {
  const content = places.length > 0
    ? `<ul class="place-list">
         ${places.map(p => `<li><strong>${p.name}</strong><span>${p.description}</span></li>`).join("")}
       </ul>`
    : `<p class="empty-section">No listings yet.</p>`;

  return `
    <section class="detail-section">
      <h2>${heading}</h2>
      ${content}
    </section>
  `;
}

// 4. RENDER THE PAGE, or a "not found" message for a bad or missing id.
if (!item) {
  pageEl.innerHTML = `
    <h1>Destination not found</h1>
    <p>We couldn't find that destination. <a href="destinations.html">See all destinations</a>.</p>
  `;
} else {
  document.title = `${item.title} – Madagascar`; // browser tab title

  const aliasLine = item.aliases
    ? `<p class="aliases">also: ${item.aliases.join(", ")}</p>`
    : "";

  pageEl.innerHTML = `
    <p class="region-label">${item.region}</p>
    <h1>${item.title}</h1>
    ${aliasLine}
    <p class="lead">${item.description}</p>
    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}

    ${renderSection("What to see", item.see)}
    ${renderSection("Where to stay", item.stay)}
    ${renderSection("Where to eat", item.eat)}
  `;
}
