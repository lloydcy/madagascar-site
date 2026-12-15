// SHARED DATA, loaded by both index.html and destination.html.
// Keeping it in one file means both pages always show the same information.

// Regions, in the order they appear on the page (an array, because order matters).
// Each destination's "region" must match one of these names EXACTLY.
const regions = [
  "Northwest",
  "North",
  "Northeast",
  "Central Highlands",
  "Southeast",
  "South",
  "West",
];

// Placeholder text for every destination's History & Culture section, until real text is written.
const LOREM_HISTORY = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

// ---------- DATA MODEL ----------
// Every field except id, title and region is optional: if it's missing or empty,
// the page simply doesn't show it (and hides a section with nothing in it).
//
// DESTINATION
//   id            short, unique, URL-safe name used in links (destination.html?id=...).
//                 Don't change it once the site is live, or old links break.
//   title, region, description, tags   shown on the cards
//   aliases       other names people search for
//   image         cover photo, e.g. "images/destinations/morondava.jpg"
//   coords        [latitude, longitude] for the map
//   see           list of ATTRACTIONS     (Things to see)
//   gettingThere  list of steps           (How to get there)
//   stay          list of LODGINGS        (Lodging)
//   eat           list of RESTAURANTS     (Food)
//   history       paragraph               (History & Culture)
//
// ATTRACTION   { name, description (What is it?), why, cost: ["line", ...], type (hidden, for search),
//                gettingThere, operatorIds: ["operator id", ...] }
// LODGING      { name, photo, cost, description, website }
// RESTAURANT   { name, price (1, 2 or 3 → $, $$, $$$), description, website }
// OPERATOR     { id, name, contact, website }   — stored once in the operators list below
const items = [
  // Northwest
  {
    id: "mahajanga", title: "Mahajanga", region: "Northwest", aliases: ["Mahajunga", "Majunga"],
    description: "Port city on the northwest coast, known for its seafront promenade and sunsets; gateway to Ankarafantsika National Park.",
    tags: ["Beach", "Ecotourism"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Ankarafantsika National Park", description: "Dry forest and lakes with lemurs and rich birdlife." },
      { name: "Cirque Rouge", description: "Eroded canyon of red, white and ochre sandstone." },
      { name: "Seafront promenade", description: "Evening walks, street food and sunsets over the bay." },
    ],
  },

  // North
  {
    id: "diego", title: "Diego", region: "North", aliases: ["Antsiranana"],
    description: "Port city on the northern tip, set on a huge sheltered bay; base for Amber Mountain and the Tsingy Rouge.",
    tags: ["Cruise port", "Ecotourism"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Amber Mountain National Park", description: "Cool montane rainforest with waterfalls and lemurs." },
      { name: "Tsingy Rouge", description: "Striking red pinnacles formed by erosion." },
      { name: "Emerald Sea", description: "Shallow turquoise lagoon, reached by boat." },
    ],
  },
  {
    id: "nosy-be", title: "NosyBe", region: "North",
    description: "Madagascar's best-known beach island, with diving, boat trips to nearby islets and ylang-ylang plantations.",
    tags: ["Beach", "Ecotourism"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Lokobe", description: "Protected forest on the island's southeast corner." },
      { name: "Nosy Komba", description: "Small island known for its lemurs and crafts." },
      { name: "Mont Passot", description: "Highest point on the island, popular at sunset." },
    ],
  },

  // Northeast
  {
    id: "toamasina", title: "Toamasina", region: "Northeast", aliases: ["Tamatave"],
    description: "Madagascar's main port and a lively east-coast city; starting point for trips along the Pangalanes Canal.",
    tags: ["Beach", "City"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Parc Ivoloina", description: "Zoo and forest park just north of the city." },
      { name: "Pangalanes Canal", description: "Chain of lakes and waterways running south along the coast." },
    ],
  },
  {
    id: "st-marie", title: "St Marie", region: "Northeast", aliases: ["Nosy Boraha"],
    description: "Quiet island off the east coast with palm-lined beaches, pirate history and humpback whales from July to September.",
    tags: ["Beach", "Wildlife"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Whale watching", description: "Humpback whales pass close to shore from July to September." },
      { name: "Pirate cemetery", description: "Historic graveyard overlooking the bay." },
      { name: "Île aux Nattes", description: "Tiny car-free island off the southern tip." },
    ],
  },
  {
    id: "masoala", title: "Masoala", region: "Northeast",
    description: "Remote peninsula where rainforest meets the sea; one of Madagascar's largest national parks.",
    tags: ["National Park", "Ecotourism", "Wildlife"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Masoala National Park", description: "Lowland rainforest, coral reefs and red ruffed lemurs." },
      { name: "Nosy Mangabe", description: "Forested island reserve, known for aye-ayes." },
    ],
  },

  // Central Highlands
  {
    id: "antananarivo", title: "Antananarivo", region: "Central Highlands", aliases: ["Tana"],
    description: "The capital, spread across hills, with the Rova royal palace, busy markets and the country's main airport.",
    tags: ["Urban", "Culture", "History"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Rova of Antananarivo", description: "Royal palace complex on the city's highest hill." },
      { name: "Analakely Market", description: "Busy central market area." },
      { name: "Lemurs' Park", description: "Park outside the city where lemurs roam freely." },
    ],
  },
  {
    id: "antsirabe", title: "Antsirabe", region: "Central Highlands",
    description: "Highland spa town known for its hot springs, crater lakes and colourful pousse-pousse rides.",
    tags: ["Culture", "City"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Lake Tritriva", description: "Deep green crater lake surrounded by cliffs." },
      { name: "Lake Andraikiba", description: "Large lake popular for walks and picnics." },
    ],
  },
  {
    id: "ambositra", title: "Ambositra", region: "Central Highlands",
    description: "Small highland town at the heart of Zafimaniry woodcarving and crafts.",
    tags: ["Culture", "Crafts"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Woodcarving workshops", description: "See craftspeople at work in town." },
      { name: "Zafimaniry villages", description: "Mountain villages known for carved wooden houses." },
    ],
  },
  {
    id: "fianarantsoa", title: "Fianarantsoa", region: "Central Highlands", aliases: ["Fianar"],
    description: "University city with a historic upper town, at the centre of Madagascar's tea and wine country.",
    tags: ["Culture", "History"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Upper town", description: "Historic quarter of churches and old houses on the hilltop." },
      { name: "Sahambavy tea estate", description: "Tea plantation in the hills outside the city." },
    ],
  },

  // Southeast
  {
    id: "mananjary", title: "Mananjary", region: "Southeast",
    description: "Quiet coastal town on the Pangalanes Canal, known for its distinctive local traditions.",
    tags: ["Beach", "Culture"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Pangalanes Canal", description: "Waterway running along the coast behind the beach." },
    ],
  },
  {
    id: "manakara", title: "Manakara", region: "Southeast",
    description: "Laid-back coastal town at the end of the Fianarantsoa–Côte Est railway.",
    tags: ["Beach", "Railway"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Fianarantsoa–Côte Est railway", description: "Slow scenic train from the highlands to the coast." },
      { name: "Pangalanes Canal", description: "Canoe trips along the canal and its villages." },
    ],
  },
  {
    id: "ranomafana", title: "Ranomafana", region: "Southeast",
    description: "Misty rainforest national park with rare lemurs, waterfalls and natural hot springs.",
    tags: ["National Park", "Ecotourism", "Wildlife"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Ranomafana National Park", description: "Rainforest trails with golden bamboo lemurs." },
      { name: "Hot springs", description: "Thermal pools in the village." },
    ],
  },

  // South
  {
    id: "fort-dauphin", title: "Ft. Dauphin", region: "South", aliases: ["Taolagnaro"],
    description: "Beaches backed by green mountains in the far southeast; base for visiting nearby nature reserves.",
    tags: ["Beach", "Wildlife"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Berenty Reserve", description: "Gallery forest known for ring-tailed and sifaka lemurs." },
      { name: "Lokaro Bay", description: "Remote beaches and lagoons along the coast." },
    ],
  },
  {
    id: "toliara", title: "Toliara", region: "South", aliases: ["Tulear"],
    description: "Hot, dry southwestern city; gateway to the coral reefs and beaches of Ifaty and Anakao.",
    tags: ["Beach", "City"],
    stay: [], eat: [], history: LOREM_HISTORY,
    see: [
      { name: "Ifaty", description: "Beach village with reefs and the spiny forest nearby." },
      { name: "Anakao", description: "Fishing village and beaches, reached by boat." },
    ],
  },

  // West
  {
    id: "morondava", title: "Morondava", region: "West",
    description: "West-coast town near the famous Avenue of the Baobabs and the dry forests of Kirindy.",
    tags: ["Beach", "Ecotourism"],
    history: LOREM_HISTORY,

    // ---------- PLACEHOLDER EXAMPLE CONTENT (NOT real information) ----------
    // Fills in every component so you can see the full page layout. Replace or delete it.
    // image: "images/destinations/morondava.jpg",   // add a cover photo when you have one
    coords: [-19.0, 46.9], // PLACEHOLDER: centre of Madagascar, not Morondava's real location
    gettingThere: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit (step 1).",
      "Sed do eiusmod tempor incididunt ut labore (step 2).",
      "Ut enim ad minim veniam, quis nostrud exercitation (step 3).",
    ],
    stay: [
      {
        name: "Example Lodge",
        photo: "images/placeholder-photo.svg",
        cost: "Lorem ipsum per night",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
        website: "https://example.com",
      },
    ],
    eat: [
      {
        name: "Example Café",
        price: 2,
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        website: "https://example.com",
      },
    ],
    // ---------- END PLACEHOLDER ----------

    see: [
      {
        name: "Example Attraction", // PLACEHOLDER
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        why: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        cost: ["Entry: lorem ipsum", "Guide: lorem ipsum", "Transport: lorem ipsum"],
        type: "Nature",
        gettingThere: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
        operatorIds: ["example-tours", "sample-safaris"],
      },
      { name: "Avenue of the Baobabs", description: "Dirt road lined with giant baobabs, best at sunset." },
      { name: "Kirindy Forest", description: "Dry forest reserve with fossas and lemurs." },
      { name: "Tsingy de Bemaraha", description: "Limestone pinnacle forest, a long drive north." },
    ],
  },
];

// TOUR OPERATORS: stored once here; attractions refer to them by id (operatorIds).
// Edit an operator here and every attraction that lists it updates.
const operators = [
  // PLACEHOLDER examples, not real companies
  { id: "example-tours", name: "Example Tours", contact: "Lorem ipsum (phone / email)", website: "https://example.com" },
  { id: "sample-safaris", name: "Sample Safaris", contact: "Lorem ipsum (phone / email)", website: "https://example.com" },
];

// Destinations shown under "Top Destinations" on the landing page, by id, in this order.
// Edit this list to change which ones are featured.
const featured = ["nosy-be", "morondava", "antananarivo", "ranomafana"];
