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
//   see           list of ATTRACTIONS     (What to see)
//   gettingThere  list of steps           (How to get there)
//   stay          list of STAY AREAS      (Where to stay)
//   eat           list of RESTAURANTS     (What to eat: restaurants and cafés)
//   drink         list of RESTAURANTS     (Where to drink: bars; same fields as a restaurant)
//   history       paragraph               (History & Culture)
//
// ATTRACTION   { name, photo (shown on the left, e.g. "images/attractions/<name>.jpg"),
//                photoFocus: which part of the photo the square crop keeps, e.g. "22% center"
//                            (horizontal, vertical; default is the middle),
//                photoCredit: { author, licence, licenceUrl, source }  (only when the licence requires
//                credit, e.g. CC BY / CC BY-SA; not for CC0 or the owner's photos; shown under the photo),
//                description (What is it?), why, cost: ["line", ...], website,
//                tags: ["tag", ...] (shown on the card; "Guide Required" always first; also for future search),
//                gettingThere: ["option", ...] (or one sentence), operatorIds: ["operator id", ...], map }
// STAY AREA    { name, description, hotels: [HOTEL, ...] }   — a neighbourhood and what it's like
// HOTEL        { name, cost, description, website, map }     — listed under its neighbourhood
// RESTAURANT   { name, price (1, 2 or 3 → $, $$, $$$), description, website, map }
//   area = neighbourhood within the destination (attractions, restaurants), e.g. "La Corniche".
//   map = a Google Maps link to the place (in Google Maps: open the place, then copy the
//         address bar or use Share → Copy link). Shown as a "Map ↗" link on the card.
// OPERATOR     { id, name, contact, website }   — stored once in the operators list below
const items = [
  // Northwest
  {
    id: "mahajanga", title: "Mahajanga", region: "Northwest", aliases: ["Mahajunga", "Majunga"],
    description: "Port city on the northwest coast, known for its seafront promenade and sunsets; gateway to Ankarafantsika National Park.",
    tags: ["Beach", "Ecotourism"],
    stay: [
      {
        name: "La Corniche",
        description: "Seaside views, more touristy area. Closer to Village Touristique and the beach.",
        hotels: [
          { name: "Hôtel Vatobe",
            map: "https://www.google.com/maps/place/H%C3%B4tel+Vatobe+Mahajanga+-+Piscine+%26+Restaurant/@-15.7108733,46.3061634,17z/data=!4m10!1m2!2m1!1sH%C3%B4tel+Vatobe+Mahajanga+-+Piscine+%26+Restaurant!3m6!1s0x2203fb22c303de07:0x3ef8474428e0b744!8m2!3d-15.7108887!4d46.3062167!15sCi5Iw7R0ZWwgVmF0b2JlIE1haGFqYW5nYSAtIFBpc2NpbmUgJiBSZXN0YXVyYW50kgENc3dpbW1pbmdfcG9vbOABAA!16s%2Fg%2F11g_x74xgb" },
          { name: "Hôtel du Phare",
            map: "https://www.google.com/maps/place/H%C3%B4tel+du+Phare/@-15.7152128,46.3009012,17z/data=!3m1!4b1!4m9!3m8!1s0x2203fb415d524f35:0x545058f2fc551982!5m2!4m1!1i2!8m2!3d-15.7152128!4d46.3009012!16s%2Fg%2F11c5515440" },
          { name: "Baobab Tree Hotel & Spa",
            website: "http://www.baobab-tree-hotel.mg/",
            map: "https://www.google.com/maps/place/Baobab+Tree+Hotel+%26+Spa/@-15.7176965,46.3013162,17z/data=!3m1!4b1!4m9!3m8!1s0x2203fba719f31f13:0x1b3c08033eac3321!5m2!4m1!1i2!8m2!3d-15.7176965!4d46.3013162!16s%2Fg%2F1vmvyrdn" },
        ],
      },
      {
        name: "Mahajungabe",
        description: "Cheaper options. Closer to more restaurants and grocery stores.",
        hotels: [
          { name: "Vieux Baobab Hotel",
            map: "https://www.google.com/maps/place/Vieux+Baobab+Hotel/@-15.7237066,46.3096648,17z/data=!3m1!4b1!4m9!3m8!1s0x2203fb3a08a85da7:0x99c9c20d20088c8!5m2!4m1!1i2!8m2!3d-15.7237066!4d46.3096648!16s%2Fg%2F1tk04v04" },
          { name: "Central Hotel Mahajanga",
            map: "https://www.google.com/maps/place/Central+Hotel+Mahajanga/@-15.72335,46.31277,17z/data=!3m1!4b1!4m9!3m8!1s0x2203fb3a9b3cc98f:0x76c712068b241beb!5m2!4m1!1i2!8m2!3d-15.72335!4d46.31277!16s%2Fg%2F11b7f19s5c" },
        ],
      },
      {
        name: "Antsanitia",
        description: "Beach resort 17 km to the north.",
      },
    ],
    eat: [
      {
        name: "Reg Halal Majunga", price: 1, area: "Mahajungabe",
        description: "Great halal sandwiches.",
        map: "https://www.google.com/maps/place/Reg+halal+majunga/@-15.7235422,46.3135728,19.5z/data=!4m6!3m5!1s0x2203fbeddbe3f10b:0xd7f9a384e7281100!8m2!3d-15.7237205!4d46.3135046!16s%2Fg%2F11s0gv11_1",
      },
      {
        name: "AquaRhum", price: 2, area: "Mahajungabe",
        description: "Café catering to expats. Breakfast. Functioning wifi. Billiards table.",
        map: "https://www.google.com/maps/place/AQUARhum/@-15.7236243,46.3128678,18.5z/data=!4m6!3m5!1s0x2203fbd400e309cb:0x6ecea498b2e9b8ff!8m2!3d-15.7233875!4d46.3127344!16s%2Fg%2F11h6r451m6",
      },
      {
        name: "Restaurant Karibo", price: 2, area: "Mahajungabe",
        description: "Local favorite. Seafood. Large portion sizes. Great for family style.",
        map: "https://www.google.com/maps/place/Restaurant+Karibo+Mahoraise/@-15.7237594,46.3127654,18.5z/data=!4m6!3m5!1s0x2203fb3a8ef4f053:0x32f6807ff0aa0f1a!8m2!3d-15.7229375!4d46.3124219!16s%2Fg%2F11g9q5n51y",
      },
      {
        name: "Délice", price: 1, area: "Mahajungabe",
        description: "Cheap. Local option.",
        map: "https://www.google.com/maps/place/D%C3%A9lice/@-15.7236909,46.3129414,18z/data=!4m6!3m5!1s0x2203fb591f934e3f:0x7c2e0680be66b315!8m2!3d-15.7241044!4d46.3119826!16s%2Fg%2F11q9rd6938",
      },
      {
        name: "L'enxaneta", price: 2, area: "Mahajungabe",
        description: "Western food. Breakfast. Best ice cream in Madagascar.",
        map: "https://www.google.com/maps/place/L'enxaneta/@-15.7231722,46.3101764,17z/data=!4m6!3m5!1s0x2203fb309b6aaaab:0xd8cec8776b6ae935!8m2!3d-15.7238125!4d46.3114531!16s%2Fg%2F11c2p92l6t",
      },
      {
        name: "C'Bon", price: 1, area: "Mahajungabe",
        description: "Cheap. Local option.",
        map: "https://www.google.com/maps/place/C'Bon/@-15.7236414,46.3075736,17z/data=!4m7!3m6!1s0x2203fb4d8f5401bb:0x501349e281914626!8m2!3d-15.7236414!4d46.3101485!10e9!16s%2Fg%2F11rgdldw4v",
      },
      {
        name: "Chongqing Restaurant", price: 2, area: "Mahajungabe",
        description: "Chinese. Family style.",
        map: "https://www.google.com/maps/place/Chongqing+Restaurant/@-15.7261329,46.3116343,18.25z/data=!4m6!3m5!1s0x2203fb0048c867cd:0x99a764ea2ad80ec7!8m2!3d-15.7266322!4d46.3106863!16s%2Fg%2F11vr7xw39k",
      },
      {
        name: "Bord de la mer", price: 1, area: "Bord de la mer",
        description: "Skewers. Soup. Build your own tacos. Local favorite.",
        map: "https://www.google.com/maps/place/Bord+de+la+mer/@-15.7231002,46.3038463,17z/data=!4m6!3m5!1s0x2203fb81f2c9c731:0x88e496416be5c871!8m2!3d-15.7258016!4d46.304402!16s%2Fg%2F11fky_3kkl",
      },
      {
        name: "Le Guest", price: 2, area: "La Corniche",
        description: "Café catering to expats. Breakfast. Functioning wifi. Ocean view.",
        map: "https://www.google.com/maps/place/Le+guest/@-15.7195438,46.2989255,16z/data=!4m6!3m5!1s0x2203fb37bbc7dd5f:0x6c005eef34c583bd!8m2!3d-15.7196263!4d46.3034271!16s%2Fg%2F11c1qbz06h",
      },
      {
        name: "C'Gasy", price: 2, area: "Village Touristique",
        description: "Local favorite. Seafood.",
        map: "https://www.google.com/maps/place/C'Gasy/@-15.7066824,46.3072861,17.5z/data=!4m6!3m5!1s0x2203fbf09ef1dbeb:0x6dda007332123a7f!8m2!3d-15.7048929!4d46.3078557!16s%2Fg%2F11t86c2z2z",
      },
      {
        name: "Lo següent", price: 2, area: "Village Touristique",
        description: "Best ice cream in Madagascar. Pizza. Shaped like shipping containers.",
        map: "https://www.google.com/maps/place/Lo+seg%C3%BCent/@-15.7094341,46.3046387,17z/data=!4m6!3m5!1s0x2203fb247ff80ce3:0xff50005fdfc3d8fe!8m2!3d-15.7078429!4d46.3059169!16s%2Fg%2F11mvs5s8km",
      },
      {
        name: "Bolo", price: 2, area: "Tsara Mandroso",
        description: "Best pizza. Gelato.",
        map: "https://www.google.com/maps/place/Bolo+-+Italian+Restaurant+%26+Gelato/@-15.7060183,46.3210202,15.25z/data=!4m6!3m5!1s0x2203fbfb763c1f37:0xfc32b2d0c7052d52!8m2!3d-15.7057181!4d46.3213168!16s%2Fg%2F11k98q14kh",
      },
    ],
    drink: [
      {
        name: "Kali…tao", price: 2, area: "Mahajungabe",
        description: "Karaoke bar.",
        map: "https://www.google.com/maps/place/Kali...tao/@-15.7231722,46.3101764,17z/data=!4m6!3m5!1s0x2203fb2ccc887379:0x27a5d70eb52eb5f5!8m2!3d-15.7221036!4d46.3130744!16s%2Fg%2F11rd9t75_0",
      },
      {
        name: "Planète Nours", price: 2, area: "Mahajungabe",
        description: "Bar.",
        map: "https://www.google.com/maps/place/Plan%C3%A8te+Nours/@-15.7248533,46.3092979,16z/data=!4m6!3m5!1s0x2203fbef4470ee39:0x50be9443e7469949!8m2!3d-15.7248534!4d46.3120553!16s%2Fg%2F11yz9rlq_2",
      },
      {
        name: "Village Touristique", price: 1,
        description: "Road of beachfront bars.",
        map: "https://www.google.com/maps/place/Village+Touristique/@-15.7074668,46.3157529,14.75z/data=!4m6!3m5!1s0x2203fb7dba0be9d3:0x19e1501813fd6edf!8m2!3d-15.7041944!4d46.3092814!16s%2Fg%2F11p013693j",
      },
    ],
    history: LOREM_HISTORY,
    // Descriptions: drafts by Claude, partly rewritten by the owner.
    see: [
      {
        name: "Ankarafantsika National Park",
        photo: "images/attractions/ankarafantsika.jpg",
        description: "Famous for bird watching and a large eroded canyon. Protected dry forest and lakes, home to eight lemur species, crocodiles and more than 120 kinds of birds. Day and night walks with park guides.",
        website: "https://parcs-madagascar.com/en/parc/ankarafantsika-2",
        tags: ["Nature", "National Park"],
        gettingThere: [
          "2-hour drive by private car",
          "4-hour public bus from Mahajanga towards Marovoay",
          "Can also stop on the way to or from Antananarivo",
        ],
        map: "https://www.google.com/maps/place/Ankarafantsika+National+Park/@-16.2194781,46.9373197,15.25z/data=!4m6!3m5!1s0x220372b32e895ecf:0x3a1eafa5e78c411a!8m2!3d-16.2233004!4d46.941659!16s%2Fm%2F027lzrr",
      },
      {
        name: "Grottes de Belobaka (Belobaka Caves)",
        photo: "images/attractions/belobaka.jpg",
        description: "Limestone caves just east of the city where fossils of lemurs and hippos have been found. Traditional holy site. Visited with a local guide.",
        tags: ["Nature", "Culture", "Guide Required", "Caves"],
        gettingThere: ["1 hour by city bus", "30 minutes by private car or tuk-tuk"],
        map: "https://www.google.com/maps/place/Grottes+de+Belobaka/@-15.6729779,46.3577137,12.63z/data=!4m14!1m7!3m6!1s0x220372b32e895ecf:0x3a1eafa5e78c411a!2sAnkarafantsika+National+Park!8m2!3d-16.2233004!4d46.941659!16s%2Fm%2F027lzrr!3m5!1s0x2203f126b6d5887f:0x61b21a68a0b6f0ec!8m2!3d-15.698559!4d46.403898!16s%2Fg%2F11q2y3vh06",
      },
      {
        name: "Antsanitia",
        description: "Quiet beach north of the city, with calm water and a resort.",
        tags: ["Beach"],
        gettingThere: ["1 hour by private car or tuk-tuk", "2 hours by public bus from Tsaramandroso"],
        map: "https://www.google.com/maps/place/Antsanitia+Beach/@-15.5747633,46.2799389,11.63z/data=!4m6!3m5!1s0x2204090864a3b135:0xb785e8531f6ba654!8m2!3d-15.5648688!4d46.4188839!16s%2Fg%2F11b62qgt9x",
      },
      {
        name: "Petite Plage",
        photo: "images/attractions/petite-plage.jpg",
        description: "Main beach getaway north of the city centre. Many restaurants selling beer and freshly caught fish.",
        tags: ["Beach"],
        gettingThere: ["1 hour by city bus", "30 minutes by private car or tuk-tuk"],
        map: "https://www.google.com/maps/place/Petite+plage/@-15.6603272,46.3201088,14.88z/data=!4m6!3m5!1s0x2203f900331249dd:0x446003e920b9df1e!8m2!3d-15.6630886!4d46.336236!16s%2Fg%2F11zgvvftqt",
      },
      {
        name: "Cirque Rouge",
        photo: "images/attractions/cirque-rouge.jpg",
        description: "Eroded canyon of red, white and ochre sandstone. Hike through the hollowed-out canyon or look from above. Best in the late-afternoon light.",
        tags: ["Nature"],
        gettingThere: ["1.5 hours by city bus", "30 minutes by tuk-tuk or private car"],
        map: "https://www.google.com/maps/place/CIRQUE+ROUGE/@-15.6364456,46.3293955,13.88z/data=!4m6!3m5!1s0x2203f9cdf8e38a8f:0x1ad830473c6b0cda!8m2!3d-15.6367014!4d46.352741!16s%2Fg%2F11clyt4mtg",
      },
      {
        name: "Katsepy Lighthouse",
        photo: "images/attractions/katsepy-lighthouse.jpg",
        photoCredit: {
          author: "Anai171",
          licence: "CC BY-SA 4.0",
          licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Phare_Eiffel,_Katsepy,_R%C3%A9gion_Boeny.jpg",
        },
        description: "Old lighthouse on a clifftop across the bay from Mahajanga, with wide views over the sea.",
        tags: ["History", "Nature", "Boat"],
        gettingThere: ["Chartered boat"],
        map: "https://www.google.com/maps/place/Lighthouse+Katsepy/@-15.7622646,46.189776,13z/data=!4m15!1m8!3m7!1s0x2203e24380e90987:0xf07ff1cecdc7781c!2sKatsepy,+Madagascar!3b1!8m2!3d-15.7645654!4d46.2414544!16s%2Fm%2F03qnb5q!3m5!1s0x2203e300144b6123:0x6170d2e54a14d136!8m2!3d-15.7161168!4d46.2166332!16s%2Fg%2F11xkyt6_q8",
      },
      {
        name: "Mahabibo Market",
        photo: "images/attractions/mahabibo-market.jpg",
        description: "Big, busy local market: produce, spices, fish and everyday goods.",
        tags: ["Shopping", "Local"],
        gettingThere: ["Walk, bus or tuk-tuk in the city"],
        map: "https://www.google.com/maps/@-15.7149766,46.3254496,16.25z",
      },
      {
        name: "Bazar Be Tourist Market",
        photo: "images/attractions/bazar-be.jpg",
        photoCredit: {
          author: "Francis de Chambure",
          licence: "CC BY-SA 3.0",
          licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:Mahajanga_bazarybe.jpg",
        },
        description: "Central market with crafts and souvenirs.",
        tags: ["Shopping"],
        gettingThere: ["Walk, bus or tuk-tuk in the city"],
        map: "https://www.google.com/maps/place/BAZAR+BE+Mahajanga/@-15.7228808,46.311469,17.75z/data=!4m6!3m5!1s0x2203fb7706393efb:0xe7830d22c5857c70!8m2!3d-15.7233875!4d46.3107031!16s%2Fg%2F11fm2xj7xf",
      },
      {
        name: "Village Touristique",
        photo: "images/attractions/village-touristique.jpg",
        photoFocus: "22% center", // wide panorama: keep the lifeguard towers in the square crop
        description: "Seafront strip of beach bars and restaurants, lively in the evening.",
        tags: ["Beach", "Bars"],
        gettingThere: ["Walk, bus or tuk-tuk in the city"],
        map: "https://www.google.com/maps/place/Village+Touristique/@-15.709198,46.3052756,15.5z/data=!4m6!3m5!1s0x2203fb7dba0be9d3:0x19e1501813fd6edf!8m2!3d-15.7041944!4d46.3092814!16s%2Fg%2F11p013693j",
      },
      {
        name: "Bord de la Mer",
        photo: "images/attractions/bord-de-la-mer.jpg",
        photoCredit: {
          author: "Lalinah",
          licence: "CC BY-SA 4.0",
          licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Bord_de_la_mer_Mahajanga.jpg",
        },
        description: "Seafront boulevard with the city's famous giant baobab, street-food stalls and sunsets over the bay.",
        tags: ["Local", "Bars", "Food", "Baobab"],
        gettingThere: ["Walk, bus or tuk-tuk in the city"],
        map: "https://www.google.com/maps/place/Bord+de+la+mer/@-15.7247669,46.3028644,16z/data=!4m6!3m5!1s0x2203fb81f2c9c731:0x88e496416be5c871!8m2!3d-15.7258016!4d46.304402!16s%2Fg%2F11fky_3kkl",
      },
      {
        name: "Lac Sacré (Sacred Lake)",
        photo: "images/attractions/lac-sacre.jpg",
        description: "Sacred lake at Mangatsa, important to the Sakalava people. Local customs (fady) apply, so visit with a guide.",
        tags: ["Nature", "Guide Required"],
        gettingThere: ["1 hour by tuk-tuk or private car"],
        map: "https://www.google.com/maps/place/Lac+Sacre/@-15.6255671,46.4169859,16.25z/data=!4m6!3m5!1s0x2203f63defaab5b1:0x78a7db60b28b3381!8m2!3d-15.6253222!4d46.4195608!16s%2Fg%2F11c1n1zz4b",
      },
      {
        name: "Anjohibe",
        photo: "images/attractions/anjohibe.jpg",
        description: "Large cave system with stalactites, where a former president once built an underground theatre, plus a waterfall and natural pools nearby. Go with an experienced guide.",
        tags: ["Nature", "Caves", "Guide Required"],
        gettingThere: ["About 4 hours by private car (4WD)"],
      },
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
        name: "Example Neighbourhood",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        hotels: [
          {
            name: "Example Lodge",
            cost: "Lorem ipsum per night",
            description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
            website: "https://example.com",
          },
        ],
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
    drink: [
      {
        name: "Example Bar",
        price: 1,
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
        tags: ["Nature"],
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
