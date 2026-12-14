// LANDING PAGE (index.html)
// Fills "Top Destinations" with a card for each id in the featured list (data.js).

const featuredEl = document.getElementById("featured-cards");

for (const id of featured) {
  const item = items.find(it => it.id === id); // linear search, as on the destination page
  if (item) {
    featuredEl.appendChild(createCard(item)); // createCard comes from shared.js
  }
  // An id with no matching destination (e.g. a typo) is skipped rather than breaking the page.
}
