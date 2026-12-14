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

// Destinations: an array of objects (records).
//   id          - short, unique, URL-safe name used in links (destination.html?id=...).
//                 Don't change it once the site is live, or old links break.
//   title, region, description, tags - shown on the cards.
//   aliases     - optional: other names people search for.
//   stay, eat   - places to stay / eat: lists of { name, description }. Empty for now.
//   see         - sights and activities: lists of { name, description }.
const items = [
  // Northwest
  {
    id: "mahajanga", title: "Mahajanga", region: "Northwest", aliases: ["Mahajunga", "Majunga"],
    description: "Port city on the northwest coast, known for its seafront promenade and sunsets; gateway to Ankarafantsika National Park.",
    tags: ["Beach", "Ecotourism"],
    stay: [], eat: [],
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
    stay: [], eat: [],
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
    stay: [], eat: [],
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
    stay: [], eat: [],
    see: [
      { name: "Parc Ivoloina", description: "Zoo and forest park just north of the city." },
      { name: "Pangalanes Canal", description: "Chain of lakes and waterways running south along the coast." },
    ],
  },
  {
    id: "st-marie", title: "St Marie", region: "Northeast", aliases: ["Nosy Boraha"],
    description: "Quiet island off the east coast with palm-lined beaches, pirate history and humpback whales from July to September.",
    tags: ["Beach", "Wildlife"],
    stay: [], eat: [],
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
    stay: [], eat: [],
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
    stay: [], eat: [],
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
    stay: [], eat: [],
    see: [
      { name: "Lake Tritriva", description: "Deep green crater lake surrounded by cliffs." },
      { name: "Lake Andraikiba", description: "Large lake popular for walks and picnics." },
    ],
  },
  {
    id: "ambositra", title: "Ambositra", region: "Central Highlands",
    description: "Small highland town at the heart of Zafimaniry woodcarving and crafts.",
    tags: ["Culture", "Crafts"],
    stay: [], eat: [],
    see: [
      { name: "Woodcarving workshops", description: "See craftspeople at work in town." },
      { name: "Zafimaniry villages", description: "Mountain villages known for carved wooden houses." },
    ],
  },
  {
    id: "fianarantsoa", title: "Fianarantsoa", region: "Central Highlands", aliases: ["Fianar"],
    description: "University city with a historic upper town, at the centre of Madagascar's tea and wine country.",
    tags: ["Culture", "History"],
    stay: [], eat: [],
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
    stay: [], eat: [],
    see: [
      { name: "Pangalanes Canal", description: "Waterway running along the coast behind the beach." },
    ],
  },
  {
    id: "manakara", title: "Manakara", region: "Southeast",
    description: "Laid-back coastal town at the end of the Fianarantsoa–Côte Est railway.",
    tags: ["Beach", "Railway"],
    stay: [], eat: [],
    see: [
      { name: "Fianarantsoa–Côte Est railway", description: "Slow scenic train from the highlands to the coast." },
      { name: "Pangalanes Canal", description: "Canoe trips along the canal and its villages." },
    ],
  },
  {
    id: "ranomafana", title: "Ranomafana", region: "Southeast",
    description: "Misty rainforest national park with rare lemurs, waterfalls and natural hot springs.",
    tags: ["National Park", "Ecotourism", "Wildlife"],
    stay: [], eat: [],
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
    stay: [], eat: [],
    see: [
      { name: "Berenty Reserve", description: "Gallery forest known for ring-tailed and sifaka lemurs." },
      { name: "Lokaro Bay", description: "Remote beaches and lagoons along the coast." },
    ],
  },
  {
    id: "toliara", title: "Toliara", region: "South", aliases: ["Tulear"],
    description: "Hot, dry southwestern city; gateway to the coral reefs and beaches of Ifaty and Anakao.",
    tags: ["Beach", "City"],
    stay: [], eat: [],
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
    stay: [], eat: [],
    see: [
      { name: "Avenue of the Baobabs", description: "Dirt road lined with giant baobabs, best at sunset." },
      { name: "Kirindy Forest", description: "Dry forest reserve with fossas and lemurs." },
      { name: "Tsingy de Bemaraha", description: "Limestone pinnacle forest, a long drive north." },
    ],
  },
];

// Destinations shown under "Top Destinations" on the landing page, by id, in this order.
// Edit this list to change which ones are featured.
const featured = ["nosy-be", "morondava", "antananarivo", "ranomafana"];
