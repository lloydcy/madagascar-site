// SHARED CODE, loaded by every page (after data.js, before the page's own script).
// Builds the site header (region menu) and footer, and provides createCard().

// 1. CARD: build one destination card (a link to its page).
//    Used by the landing page (Top Destinations) and the destinations list.
function createCard(item) {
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
  return card;
}

// 2. HEADER: site name + region bar with a dropdown of destinations per region.
//    Built from data.js, so adding a destination there adds it to the menu automatically.
function buildHeader() {
  const header = document.getElementById("site-header");
  if (!header) return; // page has no header placeholder

  header.innerHTML = `
    <div class="header-inner">
      <a class="site-name" href="index.html">Madagascar</a>
      <button class="menu-toggle" aria-expanded="false" aria-label="Open menu">☰</button>
      <nav class="region-nav">
        <ul class="region-list"></ul>
      </nav>
    </div>
  `;

  const regionList = header.querySelector(".region-list");

  // Nested loop: regions (outer) → that region's destinations (inner).
  for (const region of regions) {
    const regionItems = items.filter(item => item.region === region);

    const li = document.createElement("li");
    li.className = "region-item";

    // The region is a <button>, not a link: it only opens its dropdown (regions aren't pages yet).
    li.innerHTML = `
      <button class="region-button" aria-expanded="false">${region} <span class="caret">▾</span></button>
      <ul class="dropdown">
        ${regionItems.map(item => `<li><a href="destination.html?id=${item.id}">${item.title}</a></li>`).join("")}
      </ul>
    `;

    // Click/tap a region: open its dropdown and close any other open one.
    const button = li.querySelector(".region-button");
    button.addEventListener("click", () => {
      const wasOpen = li.classList.contains("open");
      closeAllDropdowns();
      if (!wasOpen) {
        li.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });

    // Hovering a region closes any *other* dropdown that was opened by a click,
    // so a click-opened dropdown and a hover-opened one never show at the same time.
    li.addEventListener("mouseenter", () => {
      if (!li.classList.contains("open")) closeAllDropdowns();
    });

    regionList.appendChild(li);
  }

  // ☰ button (phones): show/hide the whole region list.
  const toggle = header.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Clicking anywhere outside the menu closes open dropdowns.
  document.addEventListener("click", event => {
    if (!header.contains(event.target)) closeAllDropdowns();
  });
}

function closeAllDropdowns() {
  for (const li of document.querySelectorAll(".region-item.open")) {
    li.classList.remove("open");
    li.querySelector(".region-button").setAttribute("aria-expanded", "false");
  }
}

// 3. FOOTER
function buildFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  footer.innerHTML = `
    <div class="footer-inner">
      <p>Madagascar travel guide · <a href="destinations.html">All destinations</a></p>
    </div>
  `;
}

// 4. RUN on every page.
buildHeader();
buildFooter();
