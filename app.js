// DESTINATIONS LIST PAGE (index.html)
// The data (regions and items) lives in data.js, which index.html loads first.

// 1. GRAB PAGE ELEMENTS from index.html by their id.
const listEl = document.getElementById("card-list");
const searchEl = document.getElementById("search");

// 2. RENDER: show items grouped under region headings, in region order.
//    Nested loop: for each region (outer), filter its items (inner).
//    Cost is O(regions × items): 7 × 16, which is tiny. For thousands of items you
//    would group them in a single pass into a Map (region → items) instead.
function render(itemsToShow) {
  listEl.innerHTML = ""; // clear old content

  if (itemsToShow.length === 0) {
    listEl.innerHTML = `<p class="no-results">No destinations match your search.</p>`;
    return;
  }

  for (const region of regions) {
    const regionItems = itemsToShow.filter(item => item.region === region);
    if (regionItems.length === 0) continue; // skip empty regions

    // Region heading
    const heading = document.createElement("h2");
    heading.className = "region-heading";
    heading.textContent = region;
    listEl.appendChild(heading);

    // One grid of cards per region
    const grid = document.createElement("div");
    grid.className = "card-grid";

    for (const item of regionItems) {
      // Each card is a link (<a>) to the destination page, with the item's id in the URL.
      const card = document.createElement("a");
      card.className = "card";
      card.href = `destination.html?id=${item.id}`;
      // Only show aliases if this item has them (avoids printing "undefined").
      const aliasLine = item.aliases
        ? `<p class="aliases">also: ${item.aliases.join(", ")}</p>`
        : "";
      card.innerHTML = `
        <h3>${item.title}</h3>
        ${aliasLine}
        <p>${item.description}</p>
        ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join("")}
      `;
      grid.appendChild(card);
    }

    listEl.appendChild(grid);
  }
}

// 3. FILTER: keep items where the query appears in the title, region,
//    description, an alias or a tag. Everything is lowercased so case doesn't matter.
function filterItems(query) {
  const q = query.toLowerCase();
  return items.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.region.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    (item.aliases || []).some(alias => alias.toLowerCase().includes(q)) ||
    item.tags.some(tag => tag.toLowerCase().includes(q))
  );
}

// 4. EVENT LISTENER: every keystroke in the search box re-filters and re-renders.
searchEl.addEventListener("input", () => {
  render(filterItems(searchEl.value));
});

// 5. INITIAL DRAW: show everything when the page loads.
render(items);
