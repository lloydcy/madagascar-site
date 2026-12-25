// LANDING PAGE (index.html)
// 1. Fills "Top Destinations" with a card for each id in the featured list (data.js).
// 2. Fills the destination links under each "Why Madagascar?" topic (ids are written in index.html).

const featuredEl = document.getElementById("featured-cards");

for (const id of featured) {
  const item = items.find(it => it.id === id); // linear search, as on the destination page
  if (item) {
    featuredEl.appendChild(createCard(item)); // createCard comes from shared.js
  }
  // An id with no matching destination (e.g. a typo) is skipped rather than breaking the page.
}

// "WHY MADAGASCAR?" LINKS: each topic ends with <div class="topic-destinations" data-destinations="id, id">.
// Read the ids, look each one up, and show it as a link to that destination's page.
for (const slot of document.querySelectorAll(".topic-destinations")) {
  // "mahajanga, st-marie" → ["mahajanga", "st-marie"]; an empty string → [].
  const ids = slot.dataset.destinations.split(",").map(id => id.trim()).filter(id => id !== "");
  const destinations = ids.map(id => items.find(it => it.id === id)).filter(Boolean); // drops unknown ids
  if (destinations.length === 0) continue; // nothing chosen yet: leave the slot empty (style.css hides it)

  slot.innerHTML = `
    <span class="field-label">Where to go</span>
    ${destinations.map(item => `<a href="destination.html?id=${item.id}">${item.title}</a>`).join("")}
  `;
}
