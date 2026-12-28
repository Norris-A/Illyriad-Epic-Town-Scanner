// ==UserScript==
// @name         Illyriad Sovereignty Site Scanner
// @namespace    https://github.com/Norris-A
// @version      3.3.0
// @description  Finds the best places on the World Map to build a sovereignty city, and plans which tiles to claim around them.
// @author       Norris A. (Firebolty)
// @copyright    2026, Norris A. (https://github.com/Norris-A)
// @license      PolyForm Strict 1.0.0; https://polyformproject.org/licenses/strict/1.0.0
// @icon         data:image/svg+xml;base64,PHN2ZyBjbGFzcz0ic292LWFwcC1pY29uIiB2aWV3Qm94PSIwIDAgNjQgNjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgcm9sZT0iaW1nIiBhcmlhLWxhYmVsPSJTb3ZlcmVpZ250eSBTaXRlIFNjYW5uZXIiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0ic292LWFwcC1pY29uLXRpbGUiIHgxPSIwIiB5MT0iMCIgeDI9IjAiIHkyPSIxIj48c3RvcCBjbGFzcz0ic292LWFwcC1pY29uLXRpbGUtdG9wIiBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiMyYjcyYmQiLz48c3RvcCBjbGFzcz0ic292LWFwcC1pY29uLXRpbGUtYm90dG9tIiBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxNjNmNzAiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ic292LWFwcC1pY29uLWdvbGQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiB4MT0iMTQiIHkxPSIxNiIgeDI9IjUwIiB5Mj0iNTEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZjRjMiIvPjxzdG9wIG9mZnNldD0iLjMiIHN0b3AtY29sb3I9IiNmNGM5NGEiLz48c3RvcCBvZmZzZXQ9Ii41MiIgc3RvcC1jb2xvcj0iI2M5OGExNCIvPjxzdG9wIG9mZnNldD0iLjciIHN0b3AtY29sb3I9IiNmN2Q4NzMiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNiNTc3MGYiLz48L2xpbmVhckdyYWRpZW50PjxtYXNrIGlkPSJzb3YtYXBwLWljb24tY3Jvd24iPjxwYXRoIGQ9Ik0xNiA0MSBMMTQgMjMgTDI0IDMwLjUgTDMyIDE3IEw0MCAzMC41IEw1MCAyMyBMNDggNDEgWiIgZmlsbD0iI2ZmZiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48cmVjdCB4PSIxNiIgeT0iNDQuNSIgd2lkdGg9IjMyIiBoZWlnaHQ9IjUuNSIgcng9IjIuNzUiIGZpbGw9IiNmZmYiLz48L21hc2s+PC9kZWZzPjxyZWN0IHdpZHRoPSI2NCIgaGVpZ2h0PSI2NCIgcng9IjE1IiBmaWxsPSJ1cmwoI3Nvdi1hcHAtaWNvbi10aWxlKSIvPjxyZWN0IGNsYXNzPSJzb3YtYXBwLWljb24tcmltIiB4PSI0LjIiIHk9IjQuMiIgd2lkdGg9IjU1LjYiIGhlaWdodD0iNTUuNiIgcng9IjEwLjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2Q5YjI0ZSIgc3Ryb2tlLXdpZHRoPSIyLjQiLz48ZyBjbGFzcz0ic292LWFwcC1pY29uLWVkZ2UiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xNiA0MSBMMTQgMjMgTDI0IDMwLjUgTDMyIDE3IEw0MCAzMC41IEw1MCAyMyBMNDggNDEgWiIgc3Ryb2tlLXdpZHRoPSI4Ii8+PHJlY3QgeD0iMTYiIHk9IjQ0LjUiIHdpZHRoPSIzMiIgaGVpZ2h0PSI1LjUiIHJ4PSIyLjc1IiBzdHJva2Utd2lkdGg9IjQiLz48L2c+PGcgbWFzaz0idXJsKCNzb3YtYXBwLWljb24tY3Jvd24pIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwIDEuNSkiIG9wYWNpdHk9Ii40Ij48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiLz48L2c+PGcgbWFzaz0idXJsKCNzb3YtYXBwLWljb24tY3Jvd24pIj48cmVjdCB4PSI4IiB5PSIxMiIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQyIiBmaWxsPSJ1cmwoI3Nvdi1hcHAtaWNvbi1nb2xkKSIvPjxnIHRyYW5zZm9ybT0icm90YXRlKDI1IDMyIDM0KSI+PGcgY2xhc3M9InNvdi1hcHAtaWNvbi1nbGludCIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTQ2IDApIj48cmVjdCB4PSIyNCIgd2lkdGg9IjYiIGhlaWdodD0iNzAiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjYiLz48cmVjdCB4PSIzMyIgd2lkdGg9IjIuNSIgaGVpZ2h0PSI3MCIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIuNDUiLz48L2c+PC9nPjwvZz48L3N2Zz4=
// @downloadURL  https://raw.githubusercontent.com/Norris-A/Illyriad-Epic-Town-Scanner/main/dist/illyriad-sov-scanner.user.js
// @updateURL    https://raw.githubusercontent.com/Norris-A/Illyriad-Epic-Town-Scanner/main/dist/illyriad-sov-scanner.user.js
// @supportURL   https://github.com/Norris-A/Illyriad-Epic-Town-Scanner/issues
// @match        https://elgea.illyriad.co.uk/*
// @exclude      https://elgea.illyriad.co.uk/Account/*
// @run-at       document-idle
// @grant        none
// @noframes
// ==/UserScript==
(function (Math, Number, String, Boolean, Object, Array, Map, Set, JSON, Infinity, Date, Float64Array, Uint8Array, Int32Array) {
(() => {
  // src/constants.js
  var WORLD_MIN_X = -1e3;
  var WORLD_MAX_X = 1e3;
  var WORLD_MIN_Y = -3300;
  var WORLD_MAX_Y = 1e3;
  var PRODUCTION_BASE = 125;
  var FARM_YIELD_L20 = 2014;
  var GOLD_PER_TAX_POP = 0.04;
  var CLAIM_RP_PER_LEVEL_DISTANCE = 10;
  var CLAIM_GOLD_PER_LEVEL_DISTANCE = 100;
  var CLAIM_GOLD_PER_RP = CLAIM_GOLD_PER_LEVEL_DISTANCE / CLAIM_RP_PER_LEVEL_DISTANCE;
  var CLAIM_DISTANCE_DECIMALS = 2;
  var CHANCERY_DISCOUNT_L20 = 0.4;
  var FOOD_CLAIM_LEVEL = 5;
  var MILSOV_UPKEEP_BY_LEVEL = { 1: 150, 2: 300, 3: 600, 4: 1200, 5: 2400 };
  var MILSOV_UPKEEP_STEP = [1, 2, 3, 4, 5].map(
    (level) => MILSOV_UPKEEP_BY_LEVEL[level] - (MILSOV_UPKEEP_BY_LEVEL[level - 1] ?? 0)
  );
  var MILSOV_MAX_LEVEL = 5;
  var MAX_SOV_BUILDINGS = 20;
  var MILSOV_BONUS_PER_LEVEL = 5;
  var SOV_STRUCTURES = [
    { key: "trainingGround", name: "Training Ground", type: "production", military: true, unit: "Spear" },
    { key: "targetRange", name: "Target Range", type: "production", military: true, unit: "Ranged" },
    { key: "militaryAcademy", name: "Military Academy", type: "production", military: true, unit: "Infantry" },
    { key: "joustingYard", name: "Jousting Yard", type: "production", military: true, unit: "Cavalry" },
    { key: "assemblyYard", name: "Assembly Yard", type: "production", military: true, unit: "Siege" },
    // Crafting structures: not offered, but terrain descriptors name them.
    { key: "cattleRancher", name: "Cattle Rancher", type: "production" },
    { key: "bladesmith", name: "Bladesmith", type: "production" },
    { key: "renderer", name: "Renderer", type: "production" },
    { key: "farrier", name: "Farrier", type: "production" },
    { key: "bowyer", name: "Bowyer", type: "production" },
    { key: "poleturner", name: "Poleturner", type: "production" },
    { key: "bridlemaker", name: "Bridlemaker", type: "production" },
    { key: "plateForger", name: "Plate Forger", type: "production" },
    { key: "armourer", name: "Armourer", type: "production" },
    { key: "engineeringYard", name: "Engineering Yard", type: "production" },
    { key: "papermill", name: "Papermill", type: "production" },
    { key: "brewersYard", name: "Brewer's Yard", type: "production" },
    { key: "finishingSchool", name: "Finishing School", type: "production" },
    { key: "loggingCamp", name: "Logging Camp", type: "resource", boosts: "wood" },
    { key: "earthworks", name: "Earthworks", type: "resource", boosts: "clay" },
    { key: "mineshaft", name: "Mineshaft", type: "resource", boosts: "iron" },
    { key: "gravelPit", name: "Gravel Pit", type: "resource", boosts: "stone" },
    { key: "farmstead", name: "Farmstead", type: "resource", boosts: "food" },
    { key: "fishery", name: "Fishery", type: "resource", boosts: "food" }
  ];
  var SOV_STRUCTURE_BY_KEY = Object.fromEntries(SOV_STRUCTURES.map((s) => [s.key, s]));
  var MILSOV_STRUCTURES = SOV_STRUCTURES.filter((s) => s.military);
  var DEFAULT_SOV_STRUCTURE = "trainingGround";
  var SOV_LEVEL_ROMAN = ["I", "II", "III", "IV", "V"];
  var TERRAIN_DESCRIPTORS = {
    1: { name: "Plains" },
    2: { name: "Plains" },
    5: { name: "Plains" },
    6: { name: "Rich Clay Seam", bonus: 3, product: "Books", building: "Papermill" },
    7: { name: "Abundant Clay", bonus: 2, product: "Books", building: "Papermill" },
    8: { name: "Exposed Clay", bonus: 1, product: "Leather Armour", building: "Renderer" },
    9: { name: "Clay Seam", bonus: 3, product: "Leather Armour", building: "Renderer" },
    10: { name: "Turned Clay", bonus: 2, product: "Saddles", building: "Bridlemaker" },
    11: { name: "Heavy Clay Seam", bonus: 1, product: "Saddles", building: "Bridlemaker" },
    12: { name: "Abundant Crops", bonus: 3, product: "Beer", building: "Brewer's Yard" },
    13: { name: "Bountiful Land", bonus: 3, product: "Livestock", building: "Cattle Rancher" },
    14: { name: "Fertile Pasture", bonus: 2, product: "Cavalry Units", building: "Jousting Yard" },
    15: { name: "Fertile Orchard", bonus: 1, product: "Beer", building: "Brewer's Yard" },
    16: { name: "Alluvial Plain", bonus: 1, product: "Livestock", building: "Cattle Rancher" },
    17: { name: "Fertile Ground", bonus: 1, product: "Horses", building: "Farrier" },
    18: { name: "Lake", water: true },
    19: { name: "Loch", water: true },
    20: { name: "Volcanic Peak", impassable: true },
    21: { name: "Fiery Mountain", impassable: true },
    22: { name: "Canyon", impassable: true },
    23: { name: "Swampland", impassable: true },
    24: { name: "Craggy Peaks", bonus: 3, product: "Chainmail", building: "Armourer" },
    25: {
      name: "Bleak Mountains",
      bonus: 2,
      product: "Diplomatic Units",
      building: "Finishing School"
    },
    26: { name: "Lonely Peaks", bonus: 1, product: "Platesteel", building: "Plate Forger" },
    27: { name: "Sharp Crags", bonus: 3, product: "Swords", building: "Bladesmith" },
    28: { name: "Treacherous Mountains", bonus: 2, product: "Beer", building: "Brewer's Yard" },
    29: { name: "Mountains", bonus: 1, product: "Swords", building: "Bladesmith" },
    30: {
      name: "Scrubland",
      bonus: 1,
      product: "Diplomatic Units",
      building: "Finishing School"
    },
    31: { name: "Clearing", bonus: 1, product: "Ranged Units", building: "Target Range" },
    32: { name: "Tundra", bonus: 1, product: "Spear Units", building: "Training Ground" },
    33: { name: "Open Plains", bonus: 1, product: "Cavalry Units", building: "Jousting Yard" },
    34: { name: "Moor", bonus: 1, product: "Infantry Units", building: "Military Academy" },
    35: { name: "Plains" },
    36: { name: "Plains" },
    37: { name: "Plains" },
    38: { name: "Plains" },
    39: { name: "Plains" },
    40: { name: "Standing Stones" },
    42: { name: "Abandoned Mineshaft" },
    43: { name: "Ruined Tower" },
    44: { name: "Ancient Forest" },
    45: { name: "Dolmen" },
    46: { name: "Abundant Quarry", bonus: 3, product: "Platesteel", building: "Plate Forger" },
    47: { name: "Rich Quarry", bonus: 2, product: "Infantry Units", building: "Military Academy" },
    48: { name: "Wooded Quarry", bonus: 1, product: "Siege Units", building: "Assembly Yard" },
    49: { name: "Rocky Outcrop", bonus: 3, product: "Horses", building: "Farrier" },
    50: { name: "Landslip", bonus: 2, product: "Siege Units", building: "Assembly Yard" },
    51: { name: "Stony Ground", bonus: 1, product: "Chainmail", building: "Armourer" },
    52: { name: "Thick Forest", bonus: 3, product: "Bows", building: "Bowyer" },
    53: { name: "Dense Forest", bonus: 2, product: "Ranged Units", building: "Target Range" },
    54: { name: "Forested Hilltop", bonus: 1, product: "Bows", building: "Bowyer" },
    55: { name: "Wooded Land", bonus: 3, product: "Spears", building: "Poleturner" },
    56: { name: "Wooded Glade", bonus: 2, product: "Spear Units", building: "Training Ground" },
    57: { name: "Light Woods", bonus: 1, product: "Spears", building: "Poleturner" },
    58: { name: "Plains" },
    59: { name: "Fresh Water", water: true },
    66: { name: "Faction Hub", settlement: true },
    67: { name: "Forbidden", impassable: true },
    80: { name: "Drumlin" },
    68: { name: "Barren Wastes", bonus: 3, product: "Spear Units", building: "Training Ground" },
    69: { name: "Glacier" },
    70: { name: "Frozen Ground" },
    71: { name: "Nunatak", bonus: 3, product: "Siege Units", building: "Assembly Yard" },
    72: {
      name: "Scoured Bedrock",
      bonus: 2,
      product: "Infantry Units",
      building: "Military Academy"
    },
    73: { name: "Icefield" },
    74: { name: "Glacial Crevasse" },
    75: { name: "Ice cave" },
    77: {
      name: "Rogen Moraine",
      bonus: 1,
      product: "Ranged Units",
      building: "Target Range"
    },
    78: { name: "Moraine", bonus: 2, product: "Chainmail", building: "Armourer" },
    79: { name: "Kame" },
    81: {
      name: "Roche Moutonnee",
      bonus: 1,
      product: "Chainmail",
      building: "Armourer"
    },
    82: { name: "Ice Holes" },
    83: { name: "Scrubland" },
    84: { name: "Permafrost" },
    85: { name: "Icy Moss" },
    86: { name: "Frosty Heath" },
    87: {
      name: "Lichen",
      bonus: 1,
      product: "Livestock",
      building: "Cattle Rancher"
    },
    89: { name: "Swamp", bonus: 2, product: "Bows", building: "Bowyer" },
    90: { name: "Marsh", bonus: 3, product: "Spears", building: "Poleturner" },
    91: { name: "Bog" },
    92: { name: "Mire" },
    41: { name: "Barrow" },
    95: { name: "Playa" },
    101: { name: "Cactus", bonus: 3, product: "Horses", building: "Farrier" },
    103: { name: "Tropical Foliage", bonus: 1, product: "Bows", building: "Bowyer" },
    104: { name: "Light Tropical Cover" },
    105: { name: "Palm Trees", bonus: 1, product: "Spears", building: "Poleturner" },
    106: { name: "Dense Foliage", bonus: 1, product: "Books", building: "Papermill" },
    107: { name: "Dense Tropical Forest", bonus: 2, product: "Bows", building: "Bowyer" },
    108: { name: "Tropical Hilltop" },
    109: { name: "Monsoon Jungle", bonus: 2, product: "Spear Units", building: "Training Ground" },
    110: { name: "Jungle" },
    111: { name: "Damp Jungle" },
    112: { name: "Dense Jungle", bonus: 2, product: "Spears", building: "Poleturner" },
    113: { name: "Dense Monsoon Jungle", bonus: 2, product: "Books", building: "Papermill" },
    114: { name: "Monsoon Hilltop" },
    115: { name: "Light Rainforest" },
    116: { name: "Rainforest Canopy", bonus: 3, product: "Bows", building: "Bowyer" },
    117: { name: "Rainforest" },
    118: { name: "Dense Rainforest" },
    119: { name: "Thick Rainforest", bonus: 3, product: "Spears", building: "Poleturner" },
    120: { name: "Rainforest Hilltop", bonus: 3, product: "Books", building: "Papermill" },
    121: { name: "Succulents" },
    122: { name: "Dry tundra" },
    124: { name: "Faerie Ring" },
    127: { name: "Stone Circle" },
    128: { name: "Mountain Cave" },
    129: { name: "Pyramids" },
    130: { name: "Sphinx" },
    139: { name: "Blessed Oak" },
    142: { name: "Mausoleum" },
    143: { name: "Dark Forest" },
    144: { name: "Ancient Lair" },
    146: { name: "Deserted Wayhouse" },
    147: { name: "Rockhewn Monastery" },
    150: { name: "Hidden Temple" },
    151: { name: "Place of High Sacrifice" },
    152: { name: "Crooked House" },
    153: { name: "Deserted Monastery" },
    156: { name: "Abandoned Campsite" },
    205: { name: "Glassy Mountain" },
    209: { name: "Ancient Graveyard" },
    211: { name: "Dormant Portal" },
    213: { name: "Fortified Hostel" },
    214: { name: "Lawstones" },
    215: { name: "Sacrificial Altar" },
    217: { name: "Weeping Willow" },
    222: { name: "Head Statue" },
    223: { name: "Jungle Standing Stones" },
    224: { name: "Shattered Head" },
    // Every terrain the world contains has a row. The ids still missing are named
    // by the client but appear nowhere in the world.
    3: { name: "Plains" },
    63: { name: "Light Woods", bonus: 1, product: "Spears", building: "Poleturner" },
    64: { name: "Rocky Outcrop", bonus: 3, product: "Horses", building: "Farrier" },
    65: { name: "Clay Seam", bonus: 3, product: "Leather Armour", building: "Renderer" },
    76: { name: "Tarn" },
    88: { name: "Petrified Forest" },
    93: { name: "Sand Dune" },
    94: { name: "Oasis", bonus: 3, product: "Livestock", building: "Cattle Rancher" },
    96: { name: "Yardang" },
    97: { name: "Mesa", bonus: 3, product: "Platesteel", building: "Plate Forger" },
    98: { name: "Rocky Mountain" },
    99: { name: "Hamada (Stone Plateau)" },
    100: { name: "Reg (Gravel Plain)" },
    102: { name: "Wadi" },
    60: { name: "Tidal Water", water: true },
    61: { name: "Shallow Salt Water", water: true },
    62: { name: "Ocean", water: true },
    172: { name: "Bankside" },
    173: { name: "Beach" },
    174: { name: "Shallow Coastline" },
    175: { name: "Coast" },
    198: { name: "Dead Water", water: true },
    // Volcanic terrains: zero on every plot, but passable, unlike i:20-23.
    199: { name: "Obsidian Mountain" },
    200: { name: "Glassy Crag" },
    201: { name: "Volcanic Mountain" },
    202: { name: "Lava Peak" },
    203: { name: "Active Peak" },
    204: { name: "Emerging Mountaintop" },
    206: { name: "Lava Pool" },
    207: { name: "Magma Rift" },
    194: { name: "Scorched Forest" },
    195: { name: "Petrified Forest" },
    196: { name: "Deadvlei Forest" },
    123: { name: "Geyser" },
    131: { name: "Obelisk" },
    135: { name: "Heroic Human Statue" },
    145: { name: "Abandoned Lodge" },
    148: { name: "House of the Spirits" },
    149: { name: "Forgotten Temple" },
    155: { name: "Gypsy Campsite" },
    157: { name: "Fortune Teller" },
    158: { name: "Fortress of Shadows" },
    161: { name: "Temple of Reason" },
    162: { name: "Steamtastic Brewery" },
    163: { name: "Brewery Outbuildings" },
    164: { name: "Cylindroconical Vessels" },
    167: { name: "Altar of Water" },
    168: { name: "Altar of Fire" },
    169: { name: "Altar of Air" },
    170: { name: "Altar of Earth" },
    197: { name: "Parched Bones" },
    208: { name: "Abandoned Lair" },
    210: { name: "Broken Tower" },
    212: { name: "Fallen Dwarfhold" },
    216: { name: "Tiki Pole" },
    218: { name: "Crumbling Lighthouse" },
    219: { name: "Fisherman's Hut" },
    221: { name: "Ferry Post" }
  };
  var TERRAIN_NAMES = [
    null,
    // 0 - unused; the client's array starts at 1
    ["Plains", "Plains"],
    // 1
    ["Plains", "Plains"],
    // 2
    ["Plains", "Plains"],
    // 3
    ["Town", "Buildings"],
    // 4
    ["Plains", "Plains"],
    // 5
    ["Rich Clay Seam", "Large Hill"],
    // 6
    ["Abundant Clay", "Large Hill"],
    // 7
    ["Exposed Clay", "Small Hill"],
    // 8
    ["Clay Seam", "Small Hill"],
    // 9
    ["Turned Clay", "Large Hill"],
    // 10
    ["Heavy Clay Seam", "Small Hill"],
    // 11
    ["Abundant Crops", "Plains"],
    // 12
    ["Bountiful Land", "Plains"],
    // 13
    ["Fertile Pasture", "Plains"],
    // 14
    ["Fertile Orchard", "Plains"],
    // 15
    ["Alluvial Plain", "Plains"],
    // 16
    ["Fertile Ground", "Plains"],
    // 17
    ["Lake", "Small Hill"],
    // 18
    ["Loch", "Small Hill"],
    // 19
    ["Volcanic Peak", "Impassable"],
    // 20
    ["Fiery Mountain", "Impassable"],
    // 21
    ["Canyon", "Impassable"],
    // 22
    ["Swampland", "Impassable"],
    // 23
    ["Craggy Peaks", "Large Mountain"],
    // 24
    ["Bleak Mountains", "Large Mountain"],
    // 25
    ["Lonely Peaks", "Large Mountain"],
    // 26
    ["Sharp Crags", "Small Mountain"],
    // 27
    ["Treacherous Mountains", "Small Mountain"],
    // 28
    ["Mountains", "Small Mountain"],
    // 29
    ["Scrubland", "Plains"],
    // 30
    ["Clearing", "Plains"],
    // 31
    ["Tundra", "Plains"],
    // 32
    ["Open Plains", "Plains"],
    // 33
    ["Moor", "Plains"],
    // 34
    ["Plains", "Plains"],
    // 35
    ["Plains", "Plains"],
    // 36
    ["Plains", "Plains"],
    // 37
    ["Plains", "Plains"],
    // 38
    ["Plains", "Plains"],
    // 39
    ["Standing Stones", "Plains"],
    // 40
    ["Barrow", "Small Hill"],
    // 41
    ["Abandoned Mineshaft", "Large Mountain"],
    // 42
    ["Ruined Tower", "Buildings"],
    // 43
    ["Ancient Forest", "Large Forest"],
    // 44
    ["Dolmen", "Plains"],
    // 45
    ["Abundant Quarry", "Small Mountain"],
    // 46
    ["Rich Quarry", "Small Mountain"],
    // 47
    ["Wooded Quarry", "Large Hill"],
    // 48
    ["Rocky Outcrop", "Large Hill"],
    // 49
    ["Landslip", "Small Hill"],
    // 50
    ["Stony Ground", "Large Hill"],
    // 51
    ["Thick Forest", "Large Forest"],
    // 52
    ["Dense Forest", "Large Forest"],
    // 53
    ["Forested Hilltop", "Large Forest"],
    // 54
    ["Wooded Land", "Small Forest"],
    // 55
    ["Wooded Glade", "Small Forest"],
    // 56
    ["Light Woods", "Small Forest"],
    // 57
    ["Plains", "Plains"],
    // 58
    ["Fresh Water", "Fresh Water"],
    // 59
    ["Tidal Water", "Tidal Water"],
    // 60
    ["Shallow Salt Water", "Shallow Salt Water"],
    // 61
    ["Ocean", "Ocean"],
    // 62
    ["Light Woods", "Small Forest"],
    // 63
    ["Rocky Outcrop", "Large Hill"],
    // 64
    ["Clay Seam", "Small Hill"],
    // 65
    ["Faction Hub", "Buildings"],
    // 66
    ["Forbidden", "Buildings"],
    // 67
    ["Barren Wastes", "Plains"],
    // 68
    ["Glacier", "Small Hill"],
    // 69
    ["Frozen Ground", "Plains"],
    // 70
    ["Nunatak", "Small Mountain"],
    // 71
    ["Scoured Bedrock", "Large Hill"],
    // 72
    ["Icefield", "Plains"],
    // 73
    ["Glacial Crevasse", "Large Hill"],
    // 74
    ["Ice cave", "Small Mountain"],
    // 75
    ["Tarn", "Small Hill"],
    // 76
    ["Rogen Moraine", "Large Hill"],
    // 77
    ["Moraine", "Small Mountain"],
    // 78
    ["Kame", "Small Hill"],
    // 79
    ["Drumlin", "Large Hill"],
    // 80
    ["Roche Moutonnee", "Small Mountain"],
    // 81
    ["Ice Holes", "Plains"],
    // 82
    ["Scrubland", "Plains"],
    // 83
    ["Permafrost", "Plains"],
    // 84
    ["Icy Moss", "Plains"],
    // 85
    ["Frosty Heath", "Plains"],
    // 86
    ["Lichen", "Plains"],
    // 87
    ["Petrified Forest", "Small Forest"],
    // 88
    ["Swamp", "Small Hill"],
    // 89
    ["Marsh", "Large Hill"],
    // 90
    ["Bog", "Small Mountain"],
    // 91
    ["Mire", "Large Mountain"],
    // 92
    ["Sand Dune", "Large Hill"],
    // 93
    ["Oasis", "Small Forest"],
    // 94
    ["Playa", "Plains"],
    // 95
    ["Yardang", "Small Hill"],
    // 96
    ["Mesa", "Large Mountain"],
    // 97
    ["Rocky Mountain", "Small Mountain"],
    // 98
    ["Hamada (Stone Plateau)", "Large Hill"],
    // 99
    ["Reg (Gravel Plain)", "Plains"],
    // 100
    ["Cactus", "Plains"],
    // 101
    ["Wadi", "Plains"],
    // 102
    ["Tropical Foliage", "Small Forest"],
    // 103
    ["Light Tropical Cover", "Small Forest"],
    // 104
    ["Palm Trees", "Small Forest"],
    // 105
    ["Dense Foliage", "Large Forest"],
    // 106
    ["Dense Tropical Forest", "Large Forest"],
    // 107
    ["Tropical Hilltop", "Large Forest"],
    // 108
    ["Monsoon Jungle", "Small Forest"],
    // 109
    ["Jungle", "Small Forest"],
    // 110
    ["Damp Jungle", "Small Forest"],
    // 111
    ["Dense Jungle", "Large Forest"],
    // 112
    ["Dense Monsoon Jungle", "Large Forest"],
    // 113
    ["Monsoon Hilltop", "Large Forest"],
    // 114
    ["Light Rainforest", "Small Forest"],
    // 115
    ["Rainforest Canopy", "Small Forest"],
    // 116
    ["Rainforest", "Small Forest"],
    // 117
    ["Dense Rainforest", "Large Forest"],
    // 118
    ["Thick Rainforest", "Large Forest"],
    // 119
    ["Rainforest Hilltop", "Large Forest"],
    // 120
    ["Succulents", "Plains"],
    // 121
    ["Dry tundra", "Plains"],
    // 122
    ["Geyser", "Plains"],
    // 123
    ["Faerie Ring", "Plains"],
    // 124
    ["Cairn", "Small Mountain"],
    // 125
    ["Lighthouse", "Buildings"],
    // 126
    ["Stone Circle", "Plains"],
    // 127
    ["Mountain Cave", "Large Mountain"],
    // 128
    ["Pyramids", "Buildings"],
    // 129
    ["Sphinx", "Plains"],
    // 130
    ["Obelisk", "Plains"],
    // 131
    ["Clock Tower", "Buildings"],
    // 132
    ["Column", "Plains"],
    // 133
    ["Dragon Monument", "Plains"],
    // 134
    ["Heroic Human Statue", "Plains"],
    // 135
    ["Elf Monument", "Plains"],
    // 136
    ["Dwarf Monument", "Plains"],
    // 137
    ["Orc Monument", "Plains"],
    // 138
    ["Blessed Oak", "Large Forest"],
    // 139
    ["Ornamental Gardens", "Plains"],
    // 140
    ["Ornamental Gardens", "Plains"],
    // 141
    ["Mausoleum", "Buildings"],
    // 142
    ["Dark Forest", "Large Forest"],
    // 143
    ["Ancient Lair", "Small Mountain"],
    // 144
    ["Abandoned Lodge", "Buildings"],
    // 145
    ["Deserted Wayhouse", "Buildings"],
    // 146
    ["Rockhewn Monastery", "Buildings"],
    // 147
    ["House of the Spirits", "Buildings"],
    // 148
    ["Forgotten Temple", "Buildings"],
    // 149
    ["Hidden Temple", "Buildings"],
    // 150
    ["Place of High Sacrifice", "Buildings"],
    // 151
    ["Crooked House", "Buildings"],
    // 152
    ["Deserted Monastery", "Buildings"],
    // 153
    ["Dark Temple", "Buildings"],
    // 154
    ["Gypsy Campsite", "Plains"],
    // 155
    ["Abandoned Campsite", "Plains"],
    // 156
    ["Fortune Teller", "Plains"],
    // 157
    ["Fortress of Shadows", "Buildings"],
    // 158
    ["Ancient Claws", "Buildings"],
    // 159
    ["Gathering Place", "Plains"],
    // 160
    ["Temple of Reason", "Buildings"],
    // 161
    ["Steamtastic Brewery", "Buildings"],
    // 162
    ["Brewery Outbuildings", "Buildings"],
    // 163
    ["Cylindroconical Vessels", "Buildings"],
    // 164
    ["Mystic Tomb", "Buildings"],
    // 165
    ["Corrupted Land", "Large Forest"],
    // 166
    ["Altar of Water", "Large Forest"],
    // 167
    ["Altar of Fire", "Plains"],
    // 168
    ["Altar of Air", "Large Hill"],
    // 169
    ["Altar of Earth", "Large Mountain"],
    // 170
    ["Activated Standing Stones", "Plains"],
    // 171
    ["Bankside", "Plains"],
    // 172
    ["Beach", "Plains"],
    // 173
    ["Shallow Coastline", "Plains"],
    // 174
    ["Coast", "Plains"],
    // 175
    ["Coniferous Thick Forest", "Large Forest"],
    // 176
    ["Coniferous Dense Forest", "Large Forest"],
    // 177
    ["Coniferous Forested Hilltop", "Large Forest"],
    // 178
    ["Coniferous Wooded Land", "Small Forest"],
    // 179
    ["Coniferous Wooded Glade", "Small Forest"],
    // 180
    ["Coniferous Light Woods", "Small Forest"],
    // 181
    ["Snowy Thick Forest", "Large Forest"],
    // 182
    ["Snowy Dense Forest", "Large Forest"],
    // 183
    ["Snowy Forested Hilltop", "Large Forest"],
    // 184
    ["Snowy Wooded Land", "Small Forest"],
    // 185
    ["Snowy Wooded Glade", "Small Forest"],
    // 186
    ["Snowy Light Woods", "Small Forest"],
    // 187
    ["Temperate Thick Forest", "Large Forest"],
    // 188
    ["Temperate Dense Forest", "Large Forest"],
    // 189
    ["Temperate Forested Hilltop", "Large Forest"],
    // 190
    ["Temperate Wooded Land", "Small Forest"],
    // 191
    ["Temperate Wooded Glade", "Small Forest"],
    // 192
    ["Temperate Light Woods", "Small Forest"],
    // 193
    ["Scorched Forest", "Large Forest"],
    // 194
    ["Petrified Forest", "Large Forest"],
    // 195
    ["Deadvlei Forest", "Large Forest"],
    // 196
    ["Parched Bones", "Plains"],
    // 197
    ["Dead Water", "Ocean"],
    // 198
    ["Obsidian Mountain", "Obsidian Mountains"],
    // 199
    ["Glassy Crag", "Obsidian Mountains"],
    // 200
    ["Volcanic Mountain", "Obsidian Mountains"],
    // 201
    ["Lava Peak", "Obsidian Mountains"],
    // 202
    ["Active Peak", "Obsidian Mountains"],
    // 203
    ["Emerging Mountaintop", "Obsidian Mountains"],
    // 204
    ["Glassy Mountain", "Obsidian Mountains"],
    // 205
    ["Lava Pool", "Obsidian Mountains"],
    // 206
    ["Magma Rift", "Obsidian Mountains"],
    // 207
    ["Abandoned Lair", "Buildings"],
    // 208
    ["Ancient Graveyard", "Buildings"],
    // 209
    ["Broken Tower", "Buildings"],
    // 210
    ["Dormant Portal", "Buildings"],
    // 211
    ["Fallen Dwarfhold", "Buildings"],
    // 212
    ["Fortified Hostel", "Buildings"],
    // 213
    ["Lawstones", "Buildings"],
    // 214
    ["Sacrificial Altar", "Buildings"],
    // 215
    ["Tiki Pole", "Small Forest"],
    // 216
    ["Weeping Willow", "Small Forest"],
    // 217
    ["Crumbling Lighthouse", "Buildings"],
    // 218
    ["Fisherman's Hut", "Buildings"],
    // 219
    ["Seahenge", "Buildings"],
    // 220
    ["Ferry Post", "Buildings"],
    // 221
    ["Head Statue", "Buildings"],
    // 222
    ["Jungle Standing Stones", "Buildings"],
    // 223
    ["Shattered Head", "Buildings"],
    // 224
    ["Shipwreck", "Buildings"],
    // 225
    ["Shipwreck", "Buildings"],
    // 226
    ["Shipwreck", "Buildings"],
    // 227
    ["Shipwreck", "Buildings"],
    // 228
    ["Shipwreck", "Buildings"]
    // 229
  ];
  var SETTLE_TERRAINS = [
    "Plains",
    "Small Forest",
    "Large Forest",
    "Small Hill",
    "Large Hill",
    "Small Mountain",
    "Large Mountain"
  ];
  var IMPASSABLE_TERRAIN = /* @__PURE__ */ new Set([18, 19, 20, 21, 22, 23]);
  var NODE_CLASS_TERRAIN = /* @__PURE__ */ new Set([40, 41, 42, 43, 44, 45]);
  var SOV_STRUCTURE_BY_NAME = new Map(SOV_STRUCTURES.map((s) => [s.name, s]));
  function descriptorFor(i) {
    const named = TERRAIN_NAMES[i];
    const entry = TERRAIN_DESCRIPTORS[i];
    if (!named && !entry) return null;
    const base = {
      i,
      name: named?.[0] ?? entry.name,
      nodeClass: NODE_CLASS_TERRAIN.has(i) || void 0
    };
    if (!entry) return { ...base, bonusUnread: true, sovKey: null };
    return {
      ...entry,
      ...base,
      sovKey: SOV_STRUCTURE_BY_NAME.get(entry.building)?.key ?? null
    };
  }
  var BASIC_RESOURCES = ["wood", "clay", "iron", "stone"];
  var RESOURCE_BOOSTERS = {
    wood: "Carpentry",
    clay: "Kiln",
    iron: "Foundry",
    stone: "Stonemason"
  };
  var RESOURCE_BOOSTER_BONUS = 40;
  var UPKEEP_BUILDINGS = [
    { key: "spearmensBillets", group: "Military", name: "Spearmens' Billets", milsov: "trainingGround", consumes: { clay: 2700, iron: 1100 } },
    { key: "archersField", group: "Military", name: "Archers' Field", milsov: "targetRange", consumes: { wood: 2700, iron: 1100 } },
    { key: "infantryQuarters", group: "Military", name: "Infantry Quarters", milsov: "militaryAcademy", consumes: { iron: 1100, stone: 2700 } },
    { key: "cavalryParadeGround", group: "Military", name: "Cavalry Parade Ground", milsov: "joustingYard", consumes: { wood: 1100, clay: 2700 } },
    { key: "arcticWarfareCollege", group: "Military", name: "Arctic Warfare College", consumes: { iron: 1e3, stone: 2300 } },
    { key: "desertWarfareCollege", group: "Military", name: "Desert Warfare College", consumes: { clay: 2300, stone: 1e3 } },
    { key: "jungleWarfareCollege", group: "Military", name: "Jungle Warfare College", consumes: { wood: 2300, clay: 1e3 } },
    { key: "scoutsLookout", group: "Diplomacy", name: "Scouts' Lookout", consumes: { wood: 700, clay: 1500 } },
    { key: "spiesHideout", group: "Diplomacy", name: "Spies' Hideout", consumes: { wood: 700, clay: 1100, stone: 1100 } },
    { key: "thievesDen", group: "Diplomacy", name: "Thieves' Den", consumes: { wood: 1700, clay: 1100, iron: 1700 } },
    { key: "saboteursSanctuary", group: "Diplomacy", name: "Saboteurs' Sanctuary", consumes: { wood: 2700, clay: 1500 } },
    { key: "assassinsAbode", group: "Diplomacy", name: "Assassins' Abode", consumes: { iron: 3100, stone: 1900 } },
    { key: "foreignOffice", group: "Diplomacy", name: "Foreign Office", consumes: { clay: 400, iron: 800, stone: 1600 } },
    { key: "runemastersGrounding", group: "Magic", name: "Runemasters' Grounding", consumes: { clay: 900, stone: 1700 } },
    // Separate from geomancerRetreats: Nature's Bounty can be cast from another city.
    { key: "geomancersRetreat", group: "Magic", name: "Geomancers' Retreat", consumes: { wood: 700, clay: 2300, stone: 1500 } },
    {
      key: "chanceryOfEstates",
      group: "Sovereignty",
      name: "Chancery of Estates",
      consumes: { wood: 800, clay: 3200, stone: 1600 },
      hint: `Also takes ${CHANCERY_DISCOUNT_L20 * 100}% off the first level of every claim, and each further one half as much again.`
    },
    { key: "tradeOffice", group: "Trade", name: "Trade Office", consumes: { wood: 2800, clay: 690, stone: 1580 } }
  ];
  var CRAFTED_ITEMS = [
    { key: "horses", name: "Horses", building: "Paddock", seconds: 4800, uses: { wood: 20, iron: 5, food: 60, gold: 7 } },
    { key: "livestock", name: "Livestock", building: "Common Ground", seconds: 4200, uses: { wood: 20, food: 40, gold: 5 } },
    { key: "beer", name: "Beer", building: "Brewery", seconds: 2400, uses: { wood: 10, clay: 5, iron: 5, food: 25, gold: 1 } },
    { key: "books", name: "Books", building: "Book Binder", seconds: 6e3, uses: { wood: 30, research: 25, gold: 5 } },
    { key: "spears", name: "Spears", building: "Spearmaker", seconds: 2700, uses: { wood: 30, clay: 5, iron: 20, gold: 1 } },
    { key: "swords", name: "Swords", building: "Blacksmith", seconds: 3600, uses: { wood: 30, clay: 15, iron: 40, stone: 5, gold: 2 } },
    { key: "bows", name: "Bows", building: "Fletcher", seconds: 4200, uses: { wood: 50, clay: 5, iron: 15, gold: 2 } },
    { key: "saddles", name: "Saddles", building: "Saddlemaker", seconds: 4800, uses: { wood: 10, clay: 5, iron: 10, gold: 5, livestock: 2 } },
    { key: "leatherArmour", name: "Leather Armour", building: "Tannery", seconds: 3300, uses: { wood: 10, clay: 5, iron: 15, gold: 3, livestock: 1 } },
    { key: "chainmail", name: "Chainmail", building: "Blacksmith", seconds: 4800, uses: { wood: 50, clay: 15, iron: 60, gold: 4 } },
    { key: "plateArmour", name: "Plate Armour", building: "Forge", seconds: 5400, uses: { wood: 60, clay: 20, iron: 80, gold: 7 } },
    {
      key: "siegeBlocks",
      name: "Siege Blocks",
      building: "Siege Workshop",
      seconds: 14400,
      uses: { wood: 100, clay: 40, iron: 70, stone: 100, gold: 12, livestock: 2, books: 1 }
    }
  ];
  var CRAFTING_SPEED_L20 = 10;
  var GNOME_BREW_FOOD = 5;
  var BUILDING_POPULATION = Object.fromEntries([
    [2e3, ["Trade Office"]],
    [1796, ["Archers' Field", "Cavalry Parade Ground", "Infantry Quarters", "Spearmens' Billets"]],
    [1510, ["Merchant's Guild"]],
    [1497, [
      "Carpentry",
      "Foundry",
      "Kiln",
      "Stonemason",
      "Blacksmith",
      "Book Binder",
      "Fletcher",
      "Forge",
      "Saddlemaker",
      "Siege Workshop",
      "Spearmaker",
      "Tannery",
      "Bowyer",
      "Chain Armourer",
      "Horse Trainer",
      "Leather Armourer",
      "Plate Armourer",
      "Spearsmith",
      "Swordsmith",
      "Herbalist's Guild",
      "Miner's Guild",
      "Skinner's Guild",
      "Common Ground",
      "Consulate",
      "Mage Tower",
      "Paddock",
      "Tavern"
    ]],
    [898, [
      "Assassins' Abode",
      "Foreign Office",
      "Saboteurs' Sanctuary",
      "Scouts' Lookout",
      "Spies' Hideout",
      "Thieves' Den",
      "Geomancers' Retreat",
      "Runemasters' Grounding"
    ]],
    [449, ["Chancery of Estates"]],
    [370, ["Warehouse"]],
    [328, ["Architects' Office"]],
    [40, ["Brewery", "Arctic Warfare College", "Desert Warfare College", "Jungle Warfare College"]],
    [37, [
      "Barracks",
      "Library",
      "Marketplace",
      "Storehouse",
      "Vault",
      "Lumberjack",
      "Clay Pit",
      "Iron Mine",
      "Quarry",
      "Farmyard"
    ]],
    [16, ["Flourmill"]],
    [4, ["Cottage"]],
    [0, ["Wall"]]
  ].flatMap(([population, names]) => names.map((name) => [name, population])));
  var BASIC_YIELD_L20 = 2538;
  var PRESTIGE_PRODUCTION_BONUS = 20;
  var PRESTIGE_KEYS = [...BASIC_RESOURCES, "food", "research"];
  var PRODUCTION_LABEL = {
    wood: "Wood",
    clay: "Clay",
    iron: "Iron",
    stone: "Stone",
    food: "Food",
    research: "Research",
    gold: "Gold"
  };
  var MINIMUM_KEYS = [...BASIC_RESOURCES, "food", "research", "gold"];
  var IMPORT_KEYS = [...BASIC_RESOURCES, "food"];
  var DEFAULT_CITY_CONSUMPTION = 30800;
  var FLOUR_MILL_L20 = 40;
  var NATURES_BOUNTY_BY_RETREATS = [8, 16, 20, 22, 23];
  var FAMINE_MANAGEMENT = 10;
  var FAMINE_MANAGEMENT_CITIES = 10;
  var SOIL_ENRICHMENT = 15;
  var SOIL_ENRICHMENT_CITIES = 30;
  var LIBRARY_BASE_RP_L20 = 1013;
  var LIBRARY_LEVEL = 20;
  var ALLEMBINE_RP_PER_LIBRARY_LEVEL = 5;
  var ALLEMBINE_RP = ALLEMBINE_RP_PER_LIBRARY_LEVEL * LIBRARY_LEVEL;
  var OVERFLOWING_INSIGHT_FRACTION = 0.5;
  var OVERFLOWING_INSIGHT_RP = LIBRARY_BASE_RP_L20 * OVERFLOWING_INSIGHT_FRACTION;
  var PLOT_KEYS = ["wood", "clay", "iron", "stone", "food"];
  var PLOT_TOTAL = 25;
  var DEFAULT_SETTINGS = {
    tMin: 50,
    plots: { wood: 5, clay: 5, iron: 5, stone: 3, food: 7 },
    // must sum to 25
    cityConsumption: DEFAULT_CITY_CONSUMPTION,
    flourMill: true,
    // Nature's Bounty at two retreats matches the 22,400 food baseline the model
    // is calibrated against.
    naturesBounty: true,
    geomancerRetreats: 2,
    // The x|y of the town profile casting Nature's Bounty, whose Geomancers'
    // Retreats then stand in for geomancerRetreats; null sets them by hand.
    natureFrom: null,
    cityCount: 1,
    isCapital: false,
    allembine: true,
    overflowingInsight: false,
    // { observedRpPerHour, atTax, prestige } back-solves the library base.
    // `prestige` is whether the boost was running when the reading was taken.
    rpCalibration: null,
    resourceBoosters: { wood: false, clay: false, iron: false, stone: false },
    upkeepBuildings: Object.fromEntries(UPKEEP_BUILDINGS.map((b) => [b.key, 0])),
    // Surplus per hour the plan must leave free. Food is counted after what the
    // city eats, research after what the claims cost.
    resourceMinimums: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0, research: 0, gold: 0 },
    // Which CRAFTED_ITEMS are in constant production.
    craftedItems: Object.fromEntries(CRAFTED_ITEMS.map((i) => [i.key, false])),
    gnomeBrew: false,
    // On, what crafting uses and craftingExtra stand in for resourceMinimums. Off
    // by default, or a profile saved without it would lose the minimums typed in.
    keepFromCrafting: false,
    craftingExtraAs: "amount",
    // Kept on top of what crafting uses: per hour, or as a percentage of it.
    craftingExtra: {
      amount: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0, research: 0, gold: 0 },
      percent: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0, research: 0, gold: 0 }
    },
    // Brought in per hour, by trade or from your other towns.
    resourceImports: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0 },
    prestige: {
      wood: false,
      clay: false,
      iron: false,
      stone: false,
      food: false,
      research: false
    },
    rClaim: 3,
    dOther: 10,
    dOwn: 3,
    // Confederates are not allies here, and use dOther.
    dAlliance: 3,
    // Which of a site's own plots must already match `plots`: 'none', 'all' or 'food'.
    plotMatch: "none",
    // SETTLE_TERRAINS a site must stand on; empty allows any.
    siteTerrains: [],
    // At least surroundMin of the eight tiles around a site must be on one of
    // surroundTerrains; empty allows any.
    surroundTerrains: [],
    surroundMin: 8,
    // Key into SOV_STRUCTURES; null plans food only.
    milsovStructure: null,
    // Sites below this military bonus are not listed; it never changes a plan.
    milsovMinBonus: 0,
    ownClaimsAvailable: false,
    theme: "ink",
    autoMinimizeOffMap: true,
    mapOverlay: true
  };

  // src/payload.js
  function tileKey(y, x) {
    return `${y}|${x}`;
  }
  function parseKey(key) {
    const [y, x] = key.split("|").map(Number);
    return { x, y };
  }
  function onScreen(payload) {
    const { x, y, zoom } = payload ?? {};
    if (!Number.isInteger(x) || !Number.isInteger(y) || !Number.isInteger(zoom)) return null;
    const data = {};
    for (const [key, tile] of Object.entries(payload.data ?? {})) {
      const t = parseKey(key);
      if (Math.abs(t.x - x) <= zoom && Math.abs(t.y - y) <= zoom) data[key] = tile;
    }
    return { ...payload, data };
  }
  function parseRs(tile) {
    if (!tile || typeof tile.rs !== "string") return null;
    const parts = tile.rs.split("|").map(Number);
    if (parts.length !== 5 || parts.some(Number.isNaN)) return null;
    return { wood: parts[0], clay: parts[1], iron: parts[2], stone: parts[3], food: parts[4] };
  }
  function foodOf(tile) {
    const rs = parseRs(tile);
    return rs ? rs.food : 0;
  }
  function basicPlots(rs) {
    return rs.wood + rs.clay + rs.iron + rs.stone;
  }
  var FRESH_WATER = 59;
  var BANKSIDE = 172;
  function terrainId(tile) {
    return tile?.i === FRESH_WATER && foodOf(tile) > 0 ? BANKSIDE : tile?.i;
  }
  var WATER_BIOME = 20;
  function isWaterTile(tile) {
    if (Number.isFinite(tile?.b)) return tile.b === WATER_BIOME;
    const rs = parseRs(tile);
    return !!rs && basicPlots(rs) === 0;
  }
  function indexPayload(payload) {
    const claims = /* @__PURE__ */ new Map();
    const towns = /* @__PURE__ */ new Map();
    for (const [key, claim] of Object.entries(payload.s ?? {})) {
      claims.set(key, claim);
    }
    for (const [key, town] of Object.entries(payload.t ?? {})) {
      towns.set(key, town);
    }
    return { claims, towns };
  }
  function claimLevel(claim) {
    const n = Number(claim?.sl);
    return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;
  }
  function townIdentity(town) {
    const rec = townRecord(town);
    return rec ? [rec.TownName, rec.TownId].map((v) => String(v ?? "").trim()).filter(Boolean) : [];
  }
  function townPlayer(town) {
    return String(townRecord(town)?.Player ?? "").trim();
  }
  function isTownsClaim(claim, town) {
    if (!claim || !town) return false;
    const player = townPlayer(town);
    if (!player || String(claim.pn ?? "").trim() !== player) return false;
    const own = townIdentity(town);
    const names = claim.t && typeof claim.t === "object" ? townIdentity(claim.t) : [String(claim.t ?? "").trim()].filter(Boolean);
    return names.some((n) => own.includes(n));
  }
  function isClaimable(tile, key, idx, settings) {
    if (!tile || tile.sov !== 1) return false;
    if (tile.imp || tile.brg) return false;
    const claim = idx.claims.get(key);
    if (claim) {
      return isTownsClaim(claim, settings?.homeTown) || claim.rd === "Yours" && !!settings.ownClaimsAvailable;
    }
    return true;
  }
  var STRUCTURE_KEY_BY_NAME = new Map(SOV_STRUCTURES.map((s) => [s.name, s.key]));
  function heldClaim(key, idx, settings) {
    const claim = idx.claims.get(key);
    if (!isTownsClaim(claim, settings?.preserveTown)) return { level: 0, structure: null, building: 0 };
    const level = claimLevel(claim) ?? 0;
    const building = Number(claim.ss);
    return {
      level,
      structure: level > 0 ? STRUCTURE_KEY_BY_NAME.get(claim.b) ?? null : null,
      // An unreadable building level is taken to match the claim's.
      building: Number.isInteger(building) && building >= 1 && building <= 5 ? building : level
    };
  }
  function isSettleable(tile) {
    if (!tile) return false;
    if (tile.set !== void 0) return tile.set === 1;
    if (tile.imp || tile.brg || tile.npc || IMPASSABLE_TERRAIN.has(tile.i)) return false;
    const rs = parseRs(tile);
    if (isWaterTile(tile) || !rs?.food || !basicPlots(rs)) return false;
    return tile.sov === 1 && tile.hos === 1;
  }
  function townRecord(town) {
    if (!town || typeof town !== "object") return null;
    const isRecord = (o) => !!o && typeof o === "object" && typeof o.TownName === "string" && o.X !== "" && Number.isFinite(Number(o.X)) && o.Y !== "" && Number.isFinite(Number(o.Y));
    if (isRecord(town)) return town;
    for (const v of Object.values(town)) if (isRecord(v)) return v;
    return null;
  }
  function extractTowns(payload) {
    const out = [];
    for (const [key, town] of Object.entries(payload.t ?? {})) {
      const rec = townRecord(town);
      out.push({
        ...rec ? { x: Number(rec.X), y: Number(rec.Y) } : parseKey(key),
        name: rec?.TownName ?? "",
        own: town && town.rd === "Yours",
        // Confederates ("Confed ") are kept at a stranger's distance.
        ally: town && town.rd === "Alliance",
        rd: town && town.rd,
        key
      });
    }
    return out;
  }
  function inWorld(x, y) {
    return x >= WORLD_MIN_X && x <= WORLD_MAX_X && y >= WORLD_MIN_Y && y <= WORLD_MAX_Y;
  }
  function collectNeighbourhood(payload, key, rClaim, idx, settings) {
    const { x, y } = parseKey(key);
    const neighbours = [];
    const missing = [];
    let ring = 0;
    for (let dy = -rClaim; dy <= rClaim; dy++) {
      for (let dx = -rClaim; dx <= rClaim; dx++) {
        if (dx === 0 && dy === 0) continue;
        if (!inWorld(x + dx, y + dy)) continue;
        ring += 1;
        const nKey = tileKey(y + dy, x + dx);
        const tile = payload.data[nKey];
        if (!tile) {
          missing.push(nKey);
          continue;
        }
        if (!isClaimable(tile, nKey, idx, settings)) continue;
        const { level: held, structure: heldStructure, building: heldBuilding } = heldClaim(
          nKey,
          idx,
          settings
        );
        const claim = idx.claims.get(nKey);
        neighbours.push({
          dx,
          dy,
          food: foodOf(tile),
          key: nKey,
          i: terrainId(tile),
          water: isWaterTile(tile),
          // Costs downstream are for the levels above this.
          held,
          heldStructure,
          heldBuilding,
          // A claim stands here that the plan does not keep and prices as bare
          // ground.
          relaid: held === 0 && !!claim,
          descriptor: descriptorFor(terrainId(tile))
        });
      }
    }
    return { neighbours, missing, ring };
  }

  // src/capture.js
  var IN_PAGE_NAMES = ["mapData"];
  function looksLikeMapPayload(obj) {
    return obj && typeof obj === "object" && typeof obj.zoom === "number" && obj.data && typeof obj.data === "object" && Object.keys(obj.data).some((k) => k.includes("|"));
  }
  function readInPageData() {
    return probeInPageData()[0]?.value ?? null;
  }
  function getLatestPayload() {
    return onScreen(readInPageData());
  }
  function whenViewLoaded(view, onLoaded) {
    const $ = window.jQuery;
    if (typeof $ !== "function") return null;
    const stop = () => $(document).off("ajaxComplete", onLoad);
    function onLoad() {
      const p = readInPageData();
      if (p?.x !== view.x || p.y !== view.y || p.zoom !== view.zoom) return;
      stop();
      onLoaded();
    }
    $(document).on("ajaxComplete", onLoad);
    return stop;
  }
  function probeInPageData() {
    const hits = [];
    for (const n of IN_PAGE_NAMES) {
      try {
        if (looksLikeMapPayload(window[n])) hits.push({ source: `window.${n}`, value: window[n] });
      } catch {
      }
    }
    return hits;
  }

  // src/app-icons.js
  var CROWN_POINTS = "M16 41 L14 23 L24 30.5 L32 17 L40 30.5 L50 23 L48 41 Z";
  var CROWN_BAND = 'x="16" y="44.5" width="32" height="5.5" rx="2.75"';
  var CROWN_MASK = `<path d="${CROWN_POINTS}" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><rect ${CROWN_BAND} fill="#fff"/>`;
  var APP_ICON_SVG = `<svg class="sov-app-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sovereignty Site Scanner"><defs><linearGradient id="sov-app-icon-tile" x1="0" y1="0" x2="0" y2="1"><stop class="sov-app-icon-tile-top" offset="0" stop-color="#2b72bd"/><stop class="sov-app-icon-tile-bottom" offset="1" stop-color="#163f70"/></linearGradient><linearGradient id="sov-app-icon-gold" gradientUnits="userSpaceOnUse" x1="14" y1="16" x2="50" y2="51"><stop offset="0" stop-color="#fff4c2"/><stop offset=".3" stop-color="#f4c94a"/><stop offset=".52" stop-color="#c98a14"/><stop offset=".7" stop-color="#f7d873"/><stop offset="1" stop-color="#b5770f"/></linearGradient><mask id="sov-app-icon-crown">${CROWN_MASK}</mask></defs><rect width="64" height="64" rx="15" fill="url(#sov-app-icon-tile)"/><rect class="sov-app-icon-rim" x="4.2" y="4.2" width="55.6" height="55.6" rx="10.8" fill="none" stroke="#d9b24e" stroke-width="2.4"/><g class="sov-app-icon-edge" fill="none" stroke-linejoin="round"><path d="${CROWN_POINTS}" stroke-width="8"/><rect ${CROWN_BAND} stroke-width="4"/></g><g mask="url(#sov-app-icon-crown)" transform="translate(0 1.5)" opacity=".4"><rect width="64" height="64"/></g><g mask="url(#sov-app-icon-crown)"><rect x="8" y="12" width="48" height="42" fill="url(#sov-app-icon-gold)"/><g transform="rotate(25 32 34)"><g class="sov-app-icon-glint" transform="translate(-46 0)"><rect x="24" width="6" height="70" fill="#fff" fill-opacity=".6"/><rect x="33" width="2.5" height="70" fill="#fff" fill-opacity=".45"/></g></g></g></svg>`;
  var glyph = (body) => `<svg class="sov-glyph" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  var GLYPHS = {
    search: glyph('<circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/>'),
    target: glyph('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="1.8"/><path d="M8 1v2.5M8 12.5V15M1 8h2.5M12.5 8H15"/>'),
    city: glyph('<path d="M2 14V7.5l2-1.5 2 1.5V14M6 14V4l2-2 2 2v10M10 14V7.5l2-1.5 2 1.5V14M1 14h14"/>'),
    chevron: glyph('<path d="M6 4l4 4-4 4"/>'),
    changelog: glyph('<path d="M3.5 1.5h6l3 3v10h-9z"/><path d="M9.5 1.5v3h3M6 8h4M6 11h4"/>')
  };

  // src/changelog.js
  var CHANGELOG = [
    {
      version: "3.3.0",
      date: "2026-12-28",
      changes: [
        "A town read from the game now starts on the Military Structure its own buildings suit: one with Cavalry Parade Grounds trains Cavalry. If it has a Geomancers\u2019 Retreat, it casts Nature\u2019s Bounty on itself.",
        "A town\u2019s City Configuration no longer shows Site Search\u2019s settings. Minimum Military Bonus has moved to Site Filters, which you\u2019ll find on the Site Search tab.",
        "Want to import your towns from scratch? Remove All Town Profiles in the gear menu clears every town and leaves Site Search alone.",
        "Not said which town is your capital? City Configuration reminds you once you have ten cities, when it starts to matter.",
        "Several Towns plans much faster, with the same results. The panel stays usable while it works, showing the tiles changing hands, and you can cancel.",
        "Crafting now sits right after Production in City Configuration, and Production points you to it for keeping enough back.",
        "Fixed Crafting offering to show 0 buildings not built in this town.",
        "Claim Radius starts at 3, and Maximum Buildings is gone: plans always allow the game\u2019s 20."
      ]
    },
    {
      version: "3.2.0",
      date: "2026-12-26",
      changes: [
        "Want a town to keep itself in Bows and Beer? City Configuration has a new Crafting section: tick what\u2019s in constant production and it shows what that uses per hour.",
        "Set from Crafting fills in Keep per hour for you, so plans leave enough wood, food and the rest to keep crafting going. Add an extra amount or percentage on top for a surplus."
      ]
    },
    {
      version: "3.1.0",
      date: "2026-12-25",
      changes: [
        "Don\u2019t want to terraform? Site Filters has a new Match Your Plot Allocation: list only sites whose plots already match yours, or just their food. Food Only plans each site on the plots it has.",
        "Treat Your Own Claims as Available no longer affects Site Search, which leaves your towns\u2019 claims alone. It\u2019s now under Sovereignty in City Configuration, and still in Optimal Sovereignty.",
        "Sites hidden by a Minimum Military Bonus you\u2019d forgotten about? Site Search now says how many, and the folded Sovereignty section shows the minimum.",
        "The scanner stays off the login page and appears once you\u2019re in the game."
      ]
    },
    {
      version: "3.0.1",
      date: "2026-12-23",
      changes: [
        "Fixed towns being planned on Site Search\u2019s buildings instead of their own. Set a town up in 3.0.0? Press Reset to Game Values.",
        "Food Consumed per Hour is worked out from a town\u2019s buildings. Expecting something different? Type your own.",
        "City Configuration highlights the bonuses it can\u2019t read from the game, so you know which ones to check."
      ]
    },
    {
      version: "3.0.0",
      date: "2026-12-21",
      changes: [
        "Each of your towns can have its own City Configuration. Pick one from Configuring, and Optimal Sovereignty plans it on its own plots, buildings and bonuses.",
        "Don\u2019t fancy typing it all in? Read Towns from the Game fills in every town\u2019s plots and buildings for you. Untick any you\u2019d rather leave alone.",
        "Got towns close together? Switch Optimal Sovereignty to Several Towns and plan them as a group: shared tiles go where they do the most good, and each town\u2019s plan gets its own colour on the map.",
        "In Several Towns, each town goes for Most Tax or Most Military, and can keep a minimum of the other.",
        "Bringing goods in from elsewhere? Production has a Brought in per hour column, and Keep per hour has a Gold row. Plans count both.",
        "Nature\u2019s Bounty cast from another of your towns? Pick it under Cast From, and the plan counts that town\u2019s Geomancers\u2019 Retreats.",
        "Open the game\u2019s Taxation, Resources or Castle page and City Configuration notes the town\u2019s population now, next to the figure you\u2019re planning for.",
        "The tax slider runs the whole 0\u2013100%. Green is where your city pays its way; drag into the red to see what runs short each hour.",
        "No more Starting Tax to fill in. Optimal Sovereignty opens at the tile\u2019s highest tax, and you drag from there.",
        "Site Search no longer offers tiles with no food, like ice fields and volcanic ground. The game won\u2019t let you settle there.",
        "Plans open and re-plan far faster in Firefox.",
        "A new look, and a choice of two: Ink, dark with clearer contrast, or Parchment, cream and wood to match the game. Pick one under Theme in the gear menu.",
        "Rather use the keyboard? Tab, the arrow keys, Enter and Escape get you around the results and the claim grid.",
        "Shorter, plainer wording throughout the panel, with the detail in the hover text.",
        "Pick a Military Structure by the units it trains faster, with no need to remember which building does what."
      ]
    },
    {
      version: "2.1.0",
      date: "2026-11-21",
      changes: [
        "Want a site ringed by open plains? Site Filters has a new Terrain part: tick what the 8 tiles around a site should be, and say how many of them must be. River banks count as Plains.",
        "Lakes and lochs are no longer offered as places to settle.",
        "Site Search\u2019s Food column shows the food your city has spare each hour at the site\u2019s tax.",
        "The limit tag on a plan\u2019s balance turns up whenever the plan is at the site\u2019s highest tax, on the resource that really runs out first.",
        "With Preserve Existing Sovereignty on, the research your kept claims cost shows on the balance instead of passing for spare.",
        "Preserve Existing Sovereignty keeps every building you already have, at every tax: dragging the slider no longer swaps a kept Farmstead or Fishery for a richer tile when you\u2019re short of building slots. Kept buildings take their slots and pay their upkeep, and a food claim counts the food its building level gives.",
        "Military sovereignty weighs a tile\u2019s terrain bonus against its distance, so a slightly further Wooded Glade can beat a nearer plain tile when it\u2019s worth the research.",
        "Already have a building of the military structure you\u2019re planning? The plan can raise it, never lower it, and charges only for the levels it adds.",
        "Set a Minimum Military Bonus, then switched the structure to None? Site Search no longer comes back empty.",
        "Change a setting after a scan and Site Search says its results are out of date. Until you scan again, opening a site still plans it the way it was scanned.",
        "Press Scan mid-scan and it starts afresh, and a scan that fails says so instead of sitting on Scanning\u2026 forever.",
        "A plan\u2019s research and gold totals match what its tiles cost."
      ]
    },
    {
      version: "2.0.0",
      date: "2026-10-12",
      changes: [
        "Site Search numbers its top ten right on the World Map. Click a row to find its tile, or click a number to jump to its row.",
        "Only want to settle in the hills? Pick the terrain a site must stand on under Site Filters, now on the Site Search tab as well as in City Configuration.",
        "Optimal Sovereignty draws its whole plan on the World Map: the radius, your food and military claims, the claims you\u2019re keeping and anything you\u2019ve crossed out. Drag the tax slider and watch it redraw.",
        "Prefer a clean map? Untick Mark sites on the World Map under \u2699 and the panel keeps its pens to itself.",
        "New Pick on map button: press it, click a tile, done. No more squinting at coordinates.",
        "Plan hanging off the edge of the screen? Click Centre the map and it hops over and plans again once the map has loaded.",
        "New City Buildings section in City Configuration. Tell it how many of your level 20 military, diplomacy and magic buildings eat basic resources, and their upkeep gets paid before any sovereignty.",
        "The Chancery of Estates discount only applies to the first level of each claim, just like in game. Build more than one and their discounts stack.",
        "City Configuration sections fold down to a one-line summary, so you can see your whole city at a glance.",
        "A shiny new crown icon, bigger when the panel is folded. Hover over it for a little sparkle.",
        "The folded panel stays where you left it after a reload, instead of creeping in from the edge.",
        "Optimal Sovereignty on another player\u2019s city now counts the sovereignty that city already holds, so you can plan a friend\u2019s town too.",
        "The game\u2019s own styles can no longer creep into the panel.",
        "Tooltips match the panel and appear sooner, and a plan tile\u2019s tooltip lists what the tile is, then its food, distance and cost, each on a line of its own.",
        "The guide on GitHub now has pictures of every tab, so you can see what each one shows before you try it."
      ]
    },
    {
      version: "1.2.1",
      date: "2026-09-27",
      changes: [
        "Scan and Optimise only look at the tiles on your screen, not everywhere you\u2019ve panned past since opening the map."
      ]
    },
    {
      version: "1.2.0",
      date: "2026-09-23",
      changes: [
        "Fixed Preserve Existing Sovereignty: it keeps only the planned town\u2019s own claims, and raising one of them costs just the extra levels.",
        "Turn Preserve Existing Sovereignty off on one of your towns to plan it from scratch. Handy for tearing up an old layout.",
        "The game\u2019s Check All button no longer sneaks in and ticks the scanner\u2019s settings.",
        "Long explanations moved into tooltips, and Optimal Sovereignty nags less about tiles."
      ]
    },
    {
      version: "1.1.2",
      date: "2026-09-04",
      changes: [
        "Sites at the very edge of the world get scored too.",
        "Barren land like Marsh and Fen is no longer mistaken for water.",
        "Tax can\u2019t drop below 0%. A site that can\u2019t support any tax is shown at 0% with its shortfall, so you can see how far off it is.",
        "Alliance members\u2019 claims are no longer shown as up for grabs.",
        "Fixed checkbox settings switching themselves on when nobody asked."
      ]
    },
    {
      version: "1.1.1",
      date: "2026-08-31",
      changes: [
        "Research estimates are closer to what the game shows: Allembine and Overflowing Insight add their research after tax.",
        "Claim costs round distances the same way the game does, so the numbers match down to the gold piece."
      ]
    },
    {
      version: "1.1.0",
      date: "2026-08-30",
      changes: [
        "The panel tucks itself away when you leave the World Map. Not a fan? Untick Minimise when off the World Map under \u2699.",
        "Optimal Sovereignty\u2019s town list shows your towns by name and keeps up as you move the map.",
        "The Sovereignty Radius hint follows the Claim Radius you set.",
        "A new icon."
      ]
    },
    {
      version: "1.0.1",
      date: "2026-08-24",
      changes: [
        "Drag the panel anywhere by its title bar. It remembers where you left it.",
        "The scanner only reads the map the game has already loaded, and never touches your connection to the game.",
        "Fixed the starting research figure for a city.",
        "Added the licence and copyright notice, behind the \u24D8."
      ]
    },
    {
      version: "1.0.0",
      date: "2026-08-22",
      changes: [
        "First release! Site Search, Optimal Sovereignty and City Configuration."
      ]
    }
  ];

  // src/scoring.js
  var EPS = 1e-9;
  function settableTax(t) {
    return Number.isFinite(t) ? Math.floor(t) : t;
  }
  function computeK(foodPlots) {
    return foodPlots * FARM_YIELD_L20 / 100;
  }
  function computeBOther(s) {
    let b = prestigeBonus(s, "food");
    if (s.flourMill) b += FLOUR_MILL_L20;
    if (s.naturesBounty) {
      const retreats = Math.min(s.geomancerRetreats ?? 0, 4);
      b += NATURES_BOUNTY_BY_RETREATS[retreats];
    }
    if (s.isCapital) {
      if ((s.cityCount ?? 1) >= FAMINE_MANAGEMENT_CITIES) b += FAMINE_MANAGEMENT;
      if ((s.cityCount ?? 1) >= SOIL_ENRICHMENT_CITIES) b += SOIL_ENRICHMENT;
    }
    return b;
  }
  function computeConsumption(s) {
    return Number.isFinite(s.cityConsumption) ? s.cityConsumption : DEFAULT_CITY_CONSUMPTION;
  }
  function computeResearch(s) {
    const flat = (s.allembine ? ALLEMBINE_RP : 0) + (s.overflowingInsight ? OVERFLOWING_INSIGHT_RP : 0);
    const cal = s.rpCalibration;
    if (cal && cal.observedRpPerHour > 0) {
      const m = PRODUCTION_BASE - cal.atTax + (cal.prestige ? PRESTIGE_PRODUCTION_BONUS : 0);
      return { base: Math.max(0, (cal.observedRpPerHour - flat) * 100 / m), flat };
    }
    return { base: LIBRARY_BASE_RP_L20, flat };
  }
  function boosterBonus(s, resource) {
    return s.resourceBoosters?.[resource] ? RESOURCE_BOOSTER_BONUS : 0;
  }
  function prestigeBonus(s, resource) {
    return s.prestige?.[resource] ? PRESTIGE_PRODUCTION_BONUS : 0;
  }
  function resourceBonus(s, resource) {
    return boosterBonus(s, resource) + prestigeBonus(s, resource);
  }
  function itemsPerHour(item) {
    return 3600 * CRAFTING_SPEED_L20 / item.seconds;
  }
  function itemUses(s, item) {
    const each = { ...item.uses };
    if (item.key === "beer" && s.gnomeBrew) each.food -= GNOME_BREW_FOOD;
    return Object.fromEntries(Object.entries(each).map(([res, n]) => [res, n * itemsPerHour(item)]));
  }
  function craftingUse(s, resource) {
    return CRAFTED_ITEMS.filter((i) => s.craftedItems?.[i.key]).reduce((sum, i) => sum + (itemUses(s, i)[resource] ?? 0), 0);
  }
  var roundUp = (n) => Math.max(0, Math.ceil(n - EPS));
  function craftingKeep(s, resource) {
    const use = roundUp(craftingUse(s, resource));
    const typed = s.craftingExtra?.[s.craftingExtraAs]?.[resource] ?? 0;
    const extra = s.craftingExtraAs === "percent" ? roundUp(use * typed / 100) : typed;
    return { use, keep: use + extra };
  }
  function resourceMinimum(s, resource) {
    if (s.keepFromCrafting) return craftingKeep(s, resource).keep;
    const v = s.resourceMinimums?.[resource];
    return Number.isFinite(v) && v > 0 ? v : 0;
  }
  function resourceImport(s, resource) {
    const v = s.resourceImports?.[resource];
    return Number.isFinite(v) && v > 0 ? v : 0;
  }
  function ownNeed(s, resource) {
    return resourceMinimum(s, resource) - resourceImport(s, resource);
  }
  function buildingUpkeep(s, resource) {
    let sum = 0;
    for (const b of UPKEEP_BUILDINGS) {
      sum += (s.upkeepBuildings?.[b.key] ?? 0) * (b.consumes[resource] ?? 0);
    }
    return sum;
  }
  function researchAt({ research, rpBonus = 0, tax }) {
    return research.base * (PRODUCTION_BASE - tax + rpBonus) / 100 + research.flat;
  }
  function basicProduction({ plots, yield: y, bonus, tax }) {
    return plots * y * (PRODUCTION_BASE - tax + bonus) / 100;
  }
  function distance(dx, dy) {
    const q = 10 ** CLAIM_DISTANCE_DECIMALS;
    return Math.round(Math.sqrt(dx * dx + dy * dy) * q) / q;
  }
  function chanceryFactor(s) {
    const n = s.upkeepBuildings?.chanceryOfEstates ?? 0;
    return 1 - 2 * CHANCERY_DISCOUNT_L20 * (1 - 0.5 ** n);
  }
  function claimRp(d, level, chancery) {
    if (level <= 0) return 0;
    return CLAIM_RP_PER_LEVEL_DISTANCE * d * (level - 1 + chancery);
  }
  function claimUpkeep(d, level, chancery = 1, held) {
    const from = held ?? 0;
    const rp = level > from ? claimRp(d, level, chancery) - claimRp(d, from, chancery) : 0;
    return { rp, gold: rp * CLAIM_GOLD_PER_RP };
  }
  var sumRp = (claims) => claims.reduce((sum, c) => sum + c.rp, 0);
  function sovStructure(entry) {
    return SOV_STRUCTURE_BY_KEY[entry?.structure] ?? SOV_STRUCTURE_BY_KEY[DEFAULT_SOV_STRUCTURE];
  }
  function isProductionStructure(entry) {
    return sovStructure(entry).type === "production";
  }
  function structureUpkeep(entry) {
    return isProductionStructure(entry) ? MILSOV_UPKEEP_BY_LEVEL[entry?.buildingLevel] ?? 0 : 0;
  }
  function milsovUpkeep(entries) {
    return (entries ?? []).reduce((sum, e) => sum + structureUpkeep(e), 0);
  }
  function tFood({ bOther, sFood, consumption, k, minimum = 0 }) {
    return PRODUCTION_BASE + bOther + sFood - (consumption + minimum) / k;
  }
  function tRp({ uRp, research, rpBonus = 0, minimum = 0 }) {
    return PRODUCTION_BASE + rpBonus - 100 * (uRp + minimum - research.flat) / research.base;
  }
  function tRes({ milsovAssignments, plots, settings = {} }) {
    const none = { ceiling: Infinity, binding: null, impossible: false };
    const upkeep = milsovUpkeep(milsovAssignments ?? []);
    const fixed = (res) => ownNeed(settings, res) + buildingUpkeep(settings, res);
    if (upkeep <= 0 && !BASIC_RESOURCES.some((res) => fixed(res) > 0)) return none;
    let worst = Infinity;
    let binding = null;
    for (const res of BASIC_RESOURCES) {
      const need = upkeep + fixed(res);
      const perPoint = plots[res] * BASIC_YIELD_L20;
      const ceiling = perPoint > 0 ? PRODUCTION_BASE + resourceBonus(settings, res) - 100 * need / perPoint : need > 0 ? -Infinity : Infinity;
      if (ceiling < worst) {
        worst = ceiling;
        binding = res;
      }
    }
    return { ceiling: worst, binding, impossible: worst === -Infinity };
  }
  function surplusAt({ tax, settings, sFood, uRp, uGold, milsovAssignments }) {
    const s = settings;
    const k = computeK(s.plots.food);
    const upkeep = milsovUpkeep(milsovAssignments ?? []);
    const consumption = computeConsumption(s);
    const base = {
      food: k * (PRODUCTION_BASE - tax + computeBOther(s) + (sFood ?? 0)),
      rp: researchAt({ research: computeResearch(s), rpBonus: prestigeBonus(s, "research"), tax }),
      gold: GOLD_PER_TAX_POP * tax * consumption
    };
    const out = {
      tax,
      food: base.food - consumption + resourceImport(s, "food"),
      rp: base.rp - (uRp ?? 0) - (s.keptClaimRp ?? 0),
      gold: base.gold - (uGold ?? 0),
      upkeep,
      buildingUpkeep: {}
    };
    for (const res of BASIC_RESOURCES) {
      base[res] = basicProduction({
        plots: s.plots[res],
        yield: BASIC_YIELD_L20,
        bonus: resourceBonus(s, res),
        tax
      });
      out.buildingUpkeep[res] = buildingUpkeep(s, res);
      out[res] = base[res] + resourceImport(s, res) - upkeep - out.buildingUpkeep[res];
    }
    out.base = base;
    return out;
  }
  function tMax({ food, rp, res }) {
    const candidates = [
      { name: "cap", value: 100 },
      { name: "food", value: food },
      { name: "rp", value: rp },
      { name: "res", value: res }
    ];
    let best = candidates[0];
    for (const c of candidates) if (c.value < best.value) best = c;
    return { value: best.value, binding: best.name };
  }
  function claimGold(uRp, s) {
    return (uRp + (s?.keptClaimRp ?? 0)) * CLAIM_GOLD_PER_RP;
  }
  function goldNet({ tax, consumption, uGold }) {
    return GOLD_PER_TAX_POP * tax * consumption - uGold;
  }
  var SAVE_EVERY = 3;
  function runningTotal(xs) {
    const out = [0];
    for (const x of xs) out.push(out.at(-1) + x);
    return out;
  }
  function knapsack(candidates, budget, maxItems = Infinity, memo = null) {
    const needCountDim = candidates.filter((c) => c.slot !== false).length > maxItems;
    const width = budget + 1;
    const best = new Float64Array(width);
    if (!needCountDim) {
      const bytesPerItem = width;
      const took = new Uint8Array(candidates.length * bytesPerItem);
      for (let i = 0; i < candidates.length; i++) {
        const w = candidates[i].weight;
        const v = candidates[i].food;
        if (w > budget) continue;
        for (let cap = budget; cap >= w; cap--) {
          const alt = best[cap - w] + v;
          if (alt > best[cap]) {
            best[cap] = alt;
            took[i * bytesPerItem + cap] = 1;
          }
        }
      }
      return { best, took, bytesPerItem, countLimited: false };
    }
    const dp = new Float64Array((maxItems + 1) * width).fill(-Infinity);
    dp.fill(0, 0, width);
    let reached = 0;
    const { items = [], choice = [], saves = [] } = memo ?? {};
    let same = 0;
    while (same < items.length && same < candidates.length && items[same].weight === candidates[same].weight && items[same].food === candidates[same].food && items[same].slot === candidates[same].slot) same++;
    saves.length = Math.min(saves.length, Math.floor(same / SAVE_EVERY) + 1);
    const from = Math.max(0, saves.length - 1) * SAVE_EVERY;
    if (saves.length) {
      dp.set(saves.at(-1).dp);
      reached = saves.at(-1).reached;
    }
    const weights = candidates.slice(0, from).filter((c) => c.slot !== false).map((c) => c.weight).sort((a, b) => a - b);
    let uncounted = candidates.slice(0, from).reduce((sum, c) => sum + (c.slot === false ? c.weight : 0), 0);
    for (let i = from; i < candidates.length; i++) {
      if (memo && i % SAVE_EVERY === 0 && i / SAVE_EVERY === saves.length) {
        saves.push({ dp: dp.slice(0, (reached + 1) * width), reached });
      }
      const w = candidates[i].weight;
      const v = candidates[i].food;
      const used = candidates[i].slot === false ? 0 : 1;
      const marks = choice[i]?.fill(0) ?? new Uint8Array(dp.length);
      choice[i] = marks;
      reached = Math.min(maxItems, reached + used);
      const lightest = runningTotal(weights);
      if (used) weights.push(w);
      else uncounted += w;
      weights.sort((a, b) => a - b);
      const heaviest = runningTotal([...weights].reverse());
      for (let c = reached; c >= used; c--) {
        const row = dp.subarray(c * width, (c + 1) * width);
        const below = dp.subarray((c - used) * width, (c - used + 1) * width);
        const at = c * width;
        const low = w + lightest[c - used];
        const high = Math.min(budget, heaviest[c] + uncounted);
        if (high < low) continue;
        const improves = below[high - w] + v > row[high];
        for (let cap = high; cap >= low; cap--) {
          const alt = below[cap - w] + v;
          if (alt > row[cap]) {
            row[cap] = alt;
            marks[at + cap] = 1;
          }
        }
        if (improves) {
          row.fill(row[high], high + 1);
          marks.fill(1, at + high + 1, at + width);
        }
      }
    }
    if (memo) Object.assign(memo, { items: candidates, choice, saves });
    const bestCount = new Int32Array(width);
    for (let cap = 0; cap <= budget; cap++) {
      let m = 0;
      let mc = 0;
      for (let c = 0; c <= reached; c++) {
        if (dp[c * width + cap] > m) {
          m = dp[c * width + cap];
          mc = c;
        }
      }
      best[cap] = m;
      bestCount[cap] = mc;
    }
    return { best, choice, bestCount, width, countLimited: true };
  }
  function recoverSet(candidates, dpResult, spend) {
    const chosen = [];
    let cap = spend;
    if (dpResult.countLimited) {
      const { choice, bestCount, width } = dpResult;
      let count2 = bestCount[cap];
      for (let i = candidates.length - 1; i >= 0; i--) {
        if (choice[i][count2 * width + cap] === 1) {
          chosen.push(i);
          cap -= candidates[i].weight;
          if (candidates[i].slot !== false) count2--;
        }
      }
      return chosen.reverse();
    }
    for (let i = candidates.length - 1; i >= 0; i--) {
      if (dpResult.took[i * dpResult.bytesPerItem + cap] === 1) {
        chosen.push(i);
        cap -= candidates[i].weight;
      }
    }
    return chosen.reverse();
  }
  function milsovHeadroom({
    tax,
    settings,
    uRp = 0,
    buildingsUsed = 0,
    upkeepUsed = 0
  }) {
    const s = settings;
    const slots = Math.max(0, (s.maxBuildings ?? MAX_SOV_BUILDINGS) - buildingsUsed);
    if (!Number.isFinite(tax)) return { rp: 0, upkeep: 0, slots };
    let upkeep = Infinity;
    for (const res of BASIC_RESOURCES) {
      const produced = basicProduction({
        plots: s.plots[res],
        yield: BASIC_YIELD_L20,
        bonus: resourceBonus(s, res),
        tax
      });
      upkeep = Math.min(
        upkeep,
        produced - ownNeed(s, res) - buildingUpkeep(s, res) - upkeepUsed
      );
    }
    return {
      rp: Math.max(0, researchAt({
        research: computeResearch(s),
        rpBonus: prestigeBonus(s, "research"),
        tax
      }) - uRp - resourceMinimum(s, "research")),
      upkeep: Math.max(0, upkeep),
      slots
    };
  }
  function descriptorBonus(tile, structure) {
    const d = tile?.descriptor;
    return d && structure && d.sovKey === structure ? d.bonus ?? 0 : 0;
  }
  function planMilsov({
    tiles,
    headroom,
    chancery = 1,
    structure,
    kept = [],
    enough = null
  }) {
    const slots = Math.max(Math.floor(headroom.slots), kept.length);
    const RATE = [chancery, 1, 1, 1, 1];
    const worth = (t) => MILSOV_BONUS_PER_LEVEL + descriptorBonus(t, structure);
    const groups = [];
    const add = (t, minLevel) => {
      let g = groups.find((x) => x.worth === worth(t));
      if (!g) {
        g = { worth: worth(t), tiles: [], floor: new Array(MILSOV_MAX_LEVEL).fill(0) };
        groups.push(g);
      }
      g.tiles.push(t);
      for (let j = 0; j < minLevel; j++) g.floor[j] += 1;
    };
    [...kept].sort((a, b) => b.buildingLevel - a.buildingLevel || a.d - b.d).forEach((t) => add(t, t.buildingLevel));
    tiles.forEach((t) => add(t, 0));
    groups.sort((a, b) => b.worth - a.worth);
    for (const g of groups) {
      g.D = [];
      for (let j = 0; j < MILSOV_MAX_LEVEL; j++) {
        const pre = [0];
        g.tiles.forEach((t, i) => pre.push(pre[i] + ((t.held ?? 0) > j ? 0 : t.d)));
        g.D.push(pre);
      }
      g.rpOf = (j, m2) => CLAIM_RP_PER_LEVEL_DISTANCE * RATE[j] * g.D[j][m2];
    }
    const finish = (counts) => {
      const placed = [];
      const levels = [];
      let bonus = 0;
      let rp = 0;
      let upkeep = 0;
      groups.forEach((g, c) => {
        g.tiles.forEach((t, i) => {
          const level = counts[c].filter((m2) => m2 > i).length;
          if (level === 0) return;
          placed.push(t);
          levels.push(level);
          bonus += level * g.worth;
        });
        counts[c].forEach((m2, j) => {
          rp += g.rpOf(j, m2);
          upkeep += MILSOV_UPKEEP_STEP[j] * m2;
        });
      });
      return { placed, levels, bonus, rp, upkeep, buildings: placed.length };
    };
    const all = groups.reduce((sum, g) => sum + g.tiles.length, 0);
    const layerTotal = MILSOV_UPKEEP_STEP.reduce((a, b) => a + b, 0);
    const topRp = groups.reduce((sum, g) => sum + g.D.reduce((s, _, j) => s + g.rpOf(j, g.tiles.length), 0), 0);
    if (all <= slots && topRp <= headroom.rp + EPS && layerTotal * all <= headroom.upkeep + EPS) {
      const most = finish(groups.map((g) => new Array(MILSOV_MAX_LEVEL).fill(g.tiles.length)));
      return enough === null || most.bonus >= enough ? most : null;
    }
    const restBound = (c, free) => {
      let bound = 0;
      let left = free;
      for (let i = c; i < groups.length; i++) {
        const n = Math.min(groups[i].floor[0] + left, groups[i].tiles.length);
        bound += MILSOV_MAX_LEVEL * n * groups[i].worth;
        left -= n - groups[i].floor[0];
      }
      return bound;
    };
    const byValue = (steps) => steps.map((s) => ({ ...s, ratio: s.cost > 0 ? groups[s.c].worth / s.cost : Infinity })).sort((a, b) => b.ratio - a.ratio || a.c - b.c);
    const upkeepSteps = [];
    const rpSteps = [];
    groups.forEach((g, c) => {
      for (let k = 0; k < MILSOV_MAX_LEVEL; k++) {
        upkeepSteps.push({ c, k, cost: MILSOV_UPKEEP_STEP[k], cap: Infinity });
        const bare = g.tiles.filter((t) => (t.held ?? 0) <= k);
        rpSteps.push({ c, k, cost: 0, cap: g.tiles.length - bare.length });
        if (bare.length) {
          const nearest = Math.min(...bare.map((t) => t.d));
          rpSteps.push({ c, k, cost: CLAIM_RP_PER_LEVEL_DISTANCE * RATE[k] * nearest, cap: Infinity });
        }
      }
      g.floorFrom = [0];
      for (let k = MILSOV_MAX_LEVEL - 1; k >= 0; k--) {
        g.floorFrom.unshift(g.floorFrom[0] + g.floor[k] * g.worth);
      }
    });
    const upkeepOrder = byValue(upkeepSteps);
    const rpOrder = byValue(rpSteps);
    const budgetBound = (order, c, j, v, free, budget) => {
      let bound = groups[c].floorFrom[j + 1];
      for (let i = c + 1; i < groups.length; i++) bound += groups[i].floorFrom[0];
      let left = Math.max(0, budget);
      for (const s of order) {
        let n = 0;
        if (s.c === c) n = s.k > j ? v : 0;
        else if (s.c > c) n = Math.min(groups[s.c].floor[0] + free, groups[s.c].tiles.length);
        n = Math.min(n, s.cap);
        if (n <= 0) continue;
        const perLevel = groups[s.c].worth;
        if (s.cost === 0) {
          bound += n * perLevel;
          continue;
        }
        const take = Math.min(n, left / s.cost);
        bound += take * perLevel;
        left -= take * s.cost;
        if (left <= 0) break;
      }
      return bound;
    };
    const leastGain = groups.every((g) => Number.isInteger(g.worth)) ? 1 : 0;
    const m = groups.map(() => new Array(MILSOV_MAX_LEVEL).fill(0));
    let best = enough === null ? null : { counts: null, bonus: enough, rp: Infinity };
    const search = (c, j, bonus, rp, upkeep, used) => {
      if (enough !== null && best.counts) return;
      if (c === groups.length) {
        if (!best || bonus > best.bonus + EPS || bonus > best.bonus - EPS && rp < best.rp - EPS) {
          best = { counts: m.map((x) => [...x]), bonus, rp };
        }
        return;
      }
      if (j === MILSOV_MAX_LEVEL) {
        search(c + 1, 0, bonus, rp, upkeep, used);
        return;
      }
      const g = groups[c];
      const floor = g.floor[j];
      const rpAbove = (v) => g.rpOf(j, v) - g.rpOf(j, floor);
      const upkeepAbove = (v) => MILSOV_UPKEEP_STEP[j] * (v - floor);
      const cap = j === 0 ? Math.min(g.tiles.length, floor + slots - used) : m[c][j - 1];
      let vMax = floor;
      while (vMax < cap && rp + rpAbove(vMax + 1) <= headroom.rp + EPS && upkeep + upkeepAbove(vMax + 1) <= headroom.upkeep + EPS) vMax++;
      for (let v = vMax; v >= floor; v--) {
        const free = slots - used - (j === 0 ? v - floor : 0);
        if (best) {
          const bound = bonus + (MILSOV_MAX_LEVEL - j) * v * g.worth + restBound(c + 1, free);
          if (bound < best.bonus - EPS) break;
          if (bound < best.bonus + EPS && rp >= best.rp - EPS) break;
          const reached = bonus + v * g.worth;
          const byBudget = reached + Math.min(
            budgetBound(upkeepOrder, c, j, v, free, headroom.upkeep - upkeep - upkeepAbove(v)),
            budgetBound(rpOrder, c, j, v, free, headroom.rp - rp - rpAbove(v))
          );
          if (byBudget < best.bonus - EPS) continue;
          if (byBudget < best.bonus + leastGain - EPS && reached + budgetBound(rpOrder, c, j, v, free, best.rp - rp - rpAbove(v)) < best.bonus - EPS) continue;
        }
        m[c][j] = v;
        search(
          c,
          j + 1,
          bonus + v * g.worth,
          rp + rpAbove(v),
          upkeep + upkeepAbove(v),
          used + (j === 0 ? v - floor : 0)
        );
      }
      m[c][j] = 0;
    };
    let floorRp = 0;
    let floorUpkeep = 0;
    for (const g of groups) {
      g.floor.forEach((n, j) => {
        floorRp += g.rpOf(j, n);
        floorUpkeep += MILSOV_UPKEEP_STEP[j] * n;
      });
    }
    search(0, 0, 0, floorRp, floorUpkeep, kept.length);
    return best.counts && finish(best.counts);
  }
  function milsovClaims({ placed, levels, structure, chancery }) {
    return levels.map((level, i) => {
      const held = placed[i].held ?? 0;
      return {
        ...placed[i],
        structure,
        // A standing claim keeps its level.
        sovLevel: Math.max(level, held),
        buildingLevel: level,
        ...claimUpkeep(placed[i].d, level, chancery, held)
      };
    });
  }
  function milsovBlockedBy({ hosts, free, headroom, chancery }) {
    if (free.length === 0) return "tiles";
    if (hosts.length === 0) return "water";
    if (headroom.slots < 1) return "slots";
    if (headroom.upkeep + EPS < MILSOV_UPKEEP_BY_LEVEL[1]) return "upkeep";
    const nearest = hosts.reduce((d, t) => Math.min(d, (t.held ?? 0) > 0 ? 0 : t.d), Infinity);
    const cheapest = claimUpkeep(nearest, 1, chancery).rp;
    if (headroom.rp + EPS < cheapest) return "rp";
    return null;
  }
  function prepareSite({ neighbours, settings, foodMemo }) {
    const s = settings;
    const chancery = chanceryFactor(s);
    const maxBuildings = s.maxBuildings ?? MAX_SOV_BUILDINGS;
    const structure = s.milsovStructure || null;
    const tiles = neighbours.map((n, idx) => ({ ...n, idx, d: distance(n.dx, n.dy) })).sort((a, b) => a.d - b.d || a.food - b.food);
    const isKept = (t) => t.held > 0 && !!t.heldStructure;
    const isFood = (t) => SOV_STRUCTURE_BY_KEY[t.heldStructure].boosts === "food";
    const keptStructures = tiles.filter((t) => isKept(t) && !isFood(t)).map((t) => ({
      ...t,
      structure: t.heldStructure,
      sovLevel: t.held,
      buildingLevel: t.heldBuilding,
      rp: 0,
      gold: 0
    }));
    const byDistance = tiles.filter((t) => !isKept(t) || isFood(t));
    const keptFood = byDistance.filter(isKept).map((t) => ({ ...t, level: t.held, rp: 0, gold: 0 }));
    const keptHosts = keptStructures.filter((k) => k.structure === structure);
    const foodAtLevel = (t) => t.food * t.heldBuilding / FOOD_CLAIM_LEVEL;
    const foodClaim = (t) => {
      const up = claimUpkeep(t.d, FOOD_CLAIM_LEVEL, chancery, t.held);
      return { ...t, level: FOOD_CLAIM_LEVEL, ...up, weight: Math.ceil(Math.max(0, up.rp - EPS)) };
    };
    const foodCandidates = [
      ...byDistance.filter((t) => t.food > 0 && !isKept(t)).map(foodClaim),
      // Raising a kept claim adds the rest of its food, in the slot it already has.
      ...keptFood.filter((t) => foodAtLevel(t) < t.food).map((t) => ({
        ...foodClaim(t),
        food: t.food - foodAtLevel(t),
        slot: false,
        raises: true
      }))
    ];
    const rpBonus = prestigeBonus(s, "research");
    const budget = Math.max(0, Math.round(researchAt({ research: computeResearch(s), rpBonus, tax: 0 })));
    const dp = knapsack(
      foodCandidates,
      budget,
      Math.max(0, maxBuildings - keptFood.length - keptStructures.length),
      foodMemo
    );
    const keptFoodTotal = keptFood.reduce((sum, t) => sum + foodAtLevel(t), 0);
    for (let spend = 0; spend <= budget; spend++) dp.best[spend] += keptFoodTotal;
    return {
      settings: s,
      chancery,
      structure,
      k: computeK(s.plots.food),
      bOther: computeBOther(s),
      consumption: computeConsumption(s),
      research: computeResearch(s),
      rpBonus,
      minFood: ownNeed(s, "food"),
      minRp: resourceMinimum(s, "research"),
      byDistance,
      keptFood,
      keptStructures,
      keptHosts,
      keptFixed: keptStructures.filter((k) => !keptHosts.includes(k)),
      foodCandidates,
      budget,
      dp
    };
  }
  function foodClaims(ctx, spend) {
    const chosen = recoverSet(ctx.foodCandidates, ctx.dp, spend).map((i) => ctx.foodCandidates[i]);
    const raised = new Map(chosen.filter((c) => c.raises).map((c) => [c.idx, c]));
    const tiles = [
      // A raising candidate carries only the food it adds; the claim gives it all.
      ...ctx.keptFood.map((t) => raised.has(t.idx) ? { ...raised.get(t.idx), food: t.food } : t),
      ...chosen.filter((c) => !c.raises)
    ];
    return { spend, tiles, rp: sumRp(tiles) };
  }
  function foodSpendFor(ctx, tax) {
    const needed = tax - PRODUCTION_BASE - ctx.bOther + (ctx.consumption + ctx.minFood) / ctx.k;
    if (!(ctx.dp.best[ctx.budget] >= needed - EPS)) return null;
    let lo = 0;
    let hi = ctx.budget;
    while (lo < hi) {
      const mid = lo + hi >> 1;
      if (ctx.dp.best[mid] >= needed - EPS) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  }
  function bestFoodSpend(ctx, tax) {
    const produced = researchAt({ research: ctx.research, rpBonus: ctx.rpBonus, tax });
    const affordable = Math.max(0, Math.min(ctx.budget, Math.floor(produced - ctx.minRp)));
    const target = ctx.dp.best[affordable];
    let lo = 0;
    let hi = affordable;
    while (lo < hi) {
      const mid = lo + hi >> 1;
      if (ctx.dp.best[mid] >= target - EPS) hi = mid;
      else lo = mid + 1;
    }
    return lo;
  }
  function planSiteAt(ctx, tax, { bestEffort = false, enough = null } = {}) {
    const s = ctx.settings;
    if (!Number.isFinite(tax)) return null;
    const cheapest = foodSpendFor(ctx, tax);
    let food = cheapest === null ? null : foodClaims(ctx, cheapest);
    const produced = researchAt({ research: ctx.research, rpBonus: ctx.rpBonus, tax });
    const holds = !!food && produced - food.rp - ctx.minRp >= -EPS;
    if (!holds) {
      if (!bestEffort) return null;
      food = foodClaims(ctx, bestFoodSpend(ctx, tax));
    }
    const { spend, tiles, rp: foodRp } = food;
    const claimed = new Set(tiles.map((t) => t.idx));
    const free = ctx.byDistance.filter((t) => !claimed.has(t.idx));
    const hosts = free.filter((t) => !t.water);
    const fixedUpkeep = milsovUpkeep(ctx.keptFixed);
    const headroom = milsovHeadroom({
      tax,
      settings: s,
      uRp: foodRp,
      buildingsUsed: tiles.length + ctx.keptFixed.length,
      upkeepUsed: fixedUpkeep
    });
    const military = planMilsov({
      tiles: ctx.structure ? hosts : [],
      headroom,
      chancery: ctx.chancery,
      structure: ctx.structure,
      kept: ctx.keptHosts,
      enough
    });
    if (!military) return null;
    const placed = milsovClaims({
      placed: military.placed,
      levels: military.levels,
      structure: ctx.structure,
      chancery: ctx.chancery
    });
    const milsov = [...ctx.keptFixed, ...placed];
    const sFood = ctx.dp.best[spend];
    const milsovRp = sumRp(milsov);
    const uRp = foodRp + milsovRp;
    const uGold = claimGold(uRp, s);
    const resCeiling = tRes({ milsovAssignments: milsov, plots: s.plots, settings: s });
    const ceiling = tMax({
      food: tFood({
        bOther: ctx.bOther,
        sFood,
        consumption: ctx.consumption,
        k: ctx.k,
        minimum: ctx.minFood
      }),
      rp: tRp({ uRp, research: ctx.research, rpBonus: ctx.rpBonus, minimum: ctx.minRp }),
      res: resCeiling.ceiling
    });
    const goldLeft = goldNet({ tax, consumption: ctx.consumption, uGold });
    return {
      tax,
      // False when anything falls short at this tax: food, research, gold or a
      // basic resource below its minimum.
      runs: tax <= ceiling.value + EPS && goldLeft >= resourceMinimum(s, "gold") - EPS,
      tMax: ceiling.value,
      binding: ceiling.binding,
      sFood,
      spend,
      uRp,
      uGold,
      goldNet: goldLeft,
      surplus: surplusAt({ tax, settings: s, sFood, uRp, uGold, milsovAssignments: milsov }),
      tiles,
      free,
      headroom,
      milsov,
      milsovBonus: military.bonus,
      milsovUpkeep: military.upkeep + fixedUpkeep,
      milsovRp,
      milsovGold: milsov.reduce((sum, a) => sum + a.gold, 0),
      milsovBlocked: ctx.structure && placed.length === 0 ? milsovBlockedBy({ hosts, free, headroom, chancery: ctx.chancery }) : null,
      resCeiling: resCeiling.ceiling,
      resBinding: resCeiling.binding,
      resImpossible: resCeiling.impossible
    };
  }
  function taxesThatRun(ctx) {
    return Array.from({ length: 101 }, (_, tax) => planSiteAt(ctx, tax)?.runs ?? false);
  }
  function milsovAtFloor(ctx, { required, floor, ceiling }) {
    const reaches = (tax) => planSiteAt(ctx, tax, { enough: required }) !== null;
    let lo = Math.ceil(floor);
    if (!reaches(lo)) return null;
    let hi = Math.floor(ceiling);
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (reaches(mid)) lo = mid;
      else hi = mid;
    }
    return planSiteAt(ctx, lo);
  }
  function siteCeiling(ctx) {
    const res = tRes({
      milsovAssignments: ctx.keptStructures,
      plots: ctx.settings.plots,
      settings: ctx.settings
    }).ceiling;
    const ceilingAt = (sFood, uRp) => tMax({
      food: tFood({
        bOther: ctx.bOther,
        sFood,
        consumption: ctx.consumption,
        k: ctx.k,
        minimum: ctx.minFood
      }),
      rp: tRp({ uRp, research: ctx.research, rpBonus: ctx.rpBonus, minimum: ctx.minRp }),
      res
    });
    let winner = null;
    for (let spend = 0; spend <= ctx.budget; spend++) {
      const sFood = ctx.dp.best[spend];
      const t = ceilingAt(sFood, spend);
      const net = goldNet({
        tax: t.value,
        consumption: ctx.consumption,
        uGold: claimGold(spend, ctx.settings)
      });
      if (!winner || betterPlan({ tMax: t.value, uRp: spend, goldNet: net }, winner)) {
        winner = { tMax: t.value, binding: t.binding, sFood, spend };
      }
    }
    const exact = ceilingAt(winner.sFood, foodClaims(ctx, winner.spend).rp);
    return { ...winner, tMax: exact.value, binding: exact.binding };
  }
  function scoreSiteFrom(ctx) {
    const s = ctx.settings;
    const winner = siteCeiling(ctx);
    const plan = planSiteAt(ctx, settableTax(winner.tMax)) ?? fallbackPlan(ctx, winner);
    const required = ctx.structure ? Math.max(0, s.milsovMinBonus ?? 0) : 0;
    const floor = Math.min(s.tMin ?? 0, plan.tax);
    const reach = required > 0 && plan.milsovBonus < required && Number.isFinite(plan.tax) ? milsovAtFloor(ctx, { required, floor, ceiling: plan.tax }) : null;
    return {
      ...plan,
      // Ranked at the whole-number rate; `tMaxExact` is the unrounded ceiling.
      tMax: plan.tax,
      tMaxExact: winner.tMax,
      // Named from the exact ceiling.
      binding: winner.binding,
      // The highest tax reaching the minimum bonus, when it is not met for free.
      milsovMinTax: reach ? reach.tax : null,
      milsovMinBonusAt: reach ? reach.milsovBonus : null,
      // Not reachable at any tax the user accepts.
      milsovShortfall: required > 0 && plan.milsovBonus < required && !reach
    };
  }
  function fallbackPlan(ctx, winner) {
    const { tiles } = foodClaims(ctx, winner.spend);
    const claimed = new Set(tiles.map((t) => t.idx));
    const free = ctx.byDistance.filter((t) => !claimed.has(t.idx));
    const keptUpkeep = milsovUpkeep(ctx.keptStructures);
    const headroom = milsovHeadroom({
      tax: winner.tMax,
      settings: ctx.settings,
      uRp: winner.spend,
      buildingsUsed: tiles.length + ctx.keptStructures.length,
      upkeepUsed: keptUpkeep
    });
    return {
      tax: winner.tMax,
      tMax: winner.tMax,
      binding: "food",
      sFood: winner.sFood,
      spend: winner.spend,
      uRp: winner.spend,
      uGold: claimGold(winner.spend, ctx.settings),
      goldNet: goldNet({
        tax: winner.tMax,
        consumption: ctx.consumption,
        uGold: claimGold(winner.spend, ctx.settings)
      }),
      surplus: null,
      tiles,
      free,
      headroom,
      milsov: ctx.keptStructures,
      milsovBonus: ctx.keptHosts.reduce((sum, k) => sum + k.buildingLevel * (MILSOV_BONUS_PER_LEVEL + descriptorBonus(k, ctx.structure)), 0),
      milsovUpkeep: keptUpkeep,
      milsovRp: 0,
      milsovGold: 0,
      milsovBlocked: ctx.structure ? milsovBlockedBy({
        hosts: free.filter((t) => !t.water),
        free,
        headroom,
        chancery: ctx.chancery
      }) : null,
      resCeiling: Infinity,
      resBinding: null,
      resImpossible: false
    };
  }
  function betterPlan(a, b) {
    if (a.tMax > b.tMax + EPS) return true;
    if (a.tMax < b.tMax - EPS) return false;
    if (a.uRp < b.uRp - EPS) return true;
    if (a.uRp > b.uRp + EPS) return false;
    return a.goldNet > b.goldNet;
  }

  // src/focus.js
  var DEFAULT_FOCUS = {
    x: null,
    y: null,
    radius: null,
    // null follows R_claim from the city configuration
    useConfiguredPlots: true,
    preserveSovereignty: false
  };
  function toInt(raw, { min = -Infinity, max = Infinity, fallback = null } = {}) {
    const n = Number(String(raw ?? "").trim());
    if (String(raw ?? "").trim() === "" || !Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  }
  function parseFocus(raw) {
    const errors = [];
    const x = toInt(raw?.x);
    const y = toInt(raw?.y);
    if (x === null || y === null) errors.push("Enter the tile coordinates as x and y.");
    return {
      focus: {
        x,
        y,
        radius: toInt(raw?.radius, { min: 1, max: 6, fallback: null }),
        useConfiguredPlots: !!raw?.useConfiguredPlots,
        preserveSovereignty: !!raw?.preserveSovereignty
      },
      errors
    };
  }
  function focusRadius(focus, settings) {
    return focus?.radius ?? Math.round(settings?.rClaim ?? DEFAULT_SETTINGS.rClaim);
  }
  function plotsFromRs(rs) {
    if (!rs) return null;
    const plots = {};
    let total = 0;
    for (const key of PLOT_KEYS) {
      const v = rs[key];
      if (!Number.isFinite(v) || v < 0) return null;
      plots[key] = Math.round(v);
      total += plots[key];
    }
    return total === PLOT_TOTAL ? plots : null;
  }
  function resolvePlots(focus, settings, rs) {
    const configured = settings.plots;
    if (focus.useConfiguredPlots) {
      return {
        plots: configured,
        source: "config",
        note: "Planned on City Configuration\u2019s plot allocation, not this tile\u2019s ratings."
      };
    }
    const own = plotsFromRs(rs);
    if (own) {
      return {
        plots: own,
        source: "tile",
        note: `Planned on this tile\u2019s own ratings \u2014 ${PLOT_KEYS.map((p) => own[p]).join("|")}.`
      };
    }
    return {
      plots: configured,
      source: "fallback",
      note: rs ? `This tile\u2019s ratings do not total ${PLOT_TOTAL} plots, so the City Configuration allocation was used instead.` : "The payload carries no resource ratings for this tile, so the City Configuration allocation was used instead."
    };
  }
  function keptClaims({ centre, radius, idx, chancery, town }) {
    const claims = [];
    let rp = 0;
    let unknownLevel = 0;
    let otherTown = 0;
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        if (dx === 0 && dy === 0) continue;
        const key = tileKey(centre.y + dy, centre.x + dx);
        const claim = idx.claims.get(key);
        if (!claim) continue;
        if (!isTownsClaim(claim, town)) {
          if (claim.rd === "Yours") otherTown += 1;
          continue;
        }
        const level = claimLevel(claim);
        if (level === null) {
          unknownLevel += 1;
          continue;
        }
        const d = distance(dx, dy);
        const up = claimUpkeep(d, level, chancery);
        claims.push({ dx, dy, d, level, key, rp: up.rp, gold: up.gold });
        rp += up.rp;
      }
    }
    return { claims, rp, unknownLevel, otherTown };
  }
  function centreFacts(tile, key, idx) {
    const claim = idx.claims.get(key);
    return {
      settleable: isSettleable(tile),
      claimedBy: claim ? claim.rd ?? "someone" : null,
      isTown: idx.towns.has(key)
    };
  }
  function focusSite({ payload, focus, settings }) {
    if (!payload || !payload.data) {
      return {
        ok: false,
        reason: "no-payload",
        message: "No map data on screen yet. Pan or zoom the map, then try again."
      };
    }
    const radius = focusRadius(focus, settings);
    const key = tileKey(focus.y, focus.x);
    const centre = payload.data[key];
    if (!centre) {
      return {
        ok: false,
        reason: "centre-missing",
        message: `${focus.x}|${focus.y} is off screen. Pan the map over that tile, then try again.`
      };
    }
    const idx = indexPayload(payload);
    const rs = parseRs(centre);
    const { plots, source: plotSource, note: plotNote } = resolvePlots(focus, settings, rs);
    let effective = { ...settings, plots, rClaim: radius };
    const centreTown = idx.towns.get(key);
    const homeName = centreTown ? townIdentity(centreTown)[0] : void 0;
    const homeTown = homeName ? centreTown : null;
    const preserveTown = focus.preserveSovereignty ? homeTown : null;
    if (homeTown) effective = { ...effective, homeTown };
    const kept = preserveTown ? keptClaims({
      centre: focus,
      radius,
      idx,
      chancery: chanceryFactor(settings),
      town: preserveTown
    }) : { claims: [], rp: 0, unknownLevel: 0, otherTown: 0 };
    const released = homeTown && !preserveTown ? keptClaims({
      centre: focus,
      radius,
      idx,
      chancery: chanceryFactor(settings),
      town: homeTown
    }) : null;
    if (preserveTown) {
      const minimums = Object.fromEntries(MINIMUM_KEYS.map((k) => [k, resourceMinimum(effective, k)]));
      effective = {
        ...effective,
        preserveTown,
        keptClaimRp: kept.rp,
        keepFromCrafting: false,
        resourceMinimums: { ...minimums, research: minimums.research + kept.rp }
      };
    }
    const { neighbours, missing, ring } = collectNeighbourhood(payload, key, radius, idx, effective);
    if (missing.length) {
      return {
        ok: false,
        reason: "incomplete",
        message: `${missing.length} of the ${ring} tiles within radius ${radius} of ${focus.x}|${focus.y} are off screen. Zoom out or pan so the whole area is on screen, then try again.`,
        missing: missing.length,
        ring
      };
    }
    const ctx = prepareSite({ neighbours, settings: effective });
    const base = scoreSiteFrom(ctx);
    const plan = planSiteAt(ctx, Math.max(0, base.tMax), { bestEffort: true });
    return {
      ok: true,
      x: focus.x,
      y: focus.y,
      key,
      radius,
      radiusFromConfig: focus.radius == null,
      rs,
      plots,
      plotSource,
      plotNote,
      centre: centreFacts(centre, key, idx),
      preserving: !!focus.preserveSovereignty,
      // The centre town's name, null where there is none. preserveTown is also
      // null when not preserving.
      preserveTown: preserveTown ? homeName : null,
      homeTown: homeTown ? homeName : null,
      // The town's own claims laid out afresh because preserving was off.
      released: released ? released.claims.length + released.unknownLevel : 0,
      neighbours,
      // The settings this plan was made with, which differ from the form's.
      settings: effective,
      kept,
      claimable: neighbours.length,
      ring,
      ctx,
      base,
      plan,
      // No tax runs this site; the plan is at 0% with a deficit.
      holdsNoTax: base.tMax < 0
    };
  }
  function ownTowns(payload) {
    const seen = /* @__PURE__ */ new Map();
    for (const t of extractTowns(payload)) {
      if (!t.own || !Number.isFinite(t.x) || !Number.isFinite(t.y)) continue;
      if (!payload.data?.[tileKey(t.y, t.x)]) continue;
      const at = `${t.x}|${t.y}`;
      if (!seen.has(at)) {
        seen.set(at, { x: t.x, y: t.y, name: t.name, label: t.name ? `${t.name} (${at})` : at });
      }
    }
    return [...seen.values()].sort((a, b) => a.label.localeCompare(b.label));
  }

  // src/settings.js
  function clampNumber(raw, { min = -Infinity, max = Infinity, integer = false, fallback = 0 } = {}) {
    const n = typeof raw === "number" ? raw : Number(String(raw ?? "").trim());
    if (String(raw ?? "").trim() === "" || !Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, integer ? Math.round(n) : n));
  }
  function validatePlots(raw) {
    const plots = {};
    let total = 0;
    for (const key of PLOT_KEYS) {
      plots[key] = clampNumber(raw?.[key], { min: 0, max: PLOT_TOTAL, integer: true, fallback: 0 });
      total += plots[key];
    }
    const diff = total - PLOT_TOTAL;
    return {
      plots,
      total,
      ok: diff === 0,
      message: diff === 0 ? "" : diff > 0 ? `${diff} over` : `${-diff} short`
    };
  }
  var TOWN_KEY = /^-?\d+\|-?\d+$/;
  function parseCaster(raw) {
    return typeof raw === "string" && TOWN_KEY.test(raw) ? raw : null;
  }
  function parseMilsovStructure(raw) {
    const key = String(raw ?? "").trim();
    return MILSOV_STRUCTURES.some((s) => s.key === key) ? key : null;
  }
  function parseRpCalibration(observed, atTax, prestige) {
    const rp = clampNumber(observed, { min: 0, fallback: 0 });
    if (rp <= 0) return null;
    return {
      observedRpPerHour: rp,
      atTax: clampNumber(atTax, { min: 0, max: 100, fallback: 0 }),
      prestige: !!prestige
    };
  }
  function parseResourceBoosters(raw) {
    const out = {};
    for (const res of BASIC_RESOURCES) out[res] = !!raw?.[res];
    return out;
  }
  function parseUpkeepBuildings(raw) {
    const out = {};
    for (const b of UPKEEP_BUILDINGS) {
      out[b.key] = clampNumber(raw?.[b.key], { min: 0, max: 99, integer: true, fallback: 0 });
    }
    return out;
  }
  function parseResourceMinimums(raw) {
    const out = {};
    for (const key of MINIMUM_KEYS) {
      out[key] = clampNumber(raw?.[key], { min: 0, max: 1e7, integer: true, fallback: 0 });
    }
    return out;
  }
  function parseCraftedItems(raw) {
    const out = {};
    const busy = /* @__PURE__ */ new Set();
    for (const { key, building } of CRAFTED_ITEMS) {
      out[key] = !!raw?.[key] && !busy.has(building);
      if (out[key]) busy.add(building);
    }
    return out;
  }
  function parseCraftingExtra(raw) {
    return { amount: parseResourceMinimums(raw?.amount), percent: parseResourceMinimums(raw?.percent) };
  }
  function parseResourceImports(raw) {
    const out = {};
    for (const key of IMPORT_KEYS) {
      out[key] = clampNumber(raw?.[key], { min: 0, max: 1e7, integer: true, fallback: 0 });
    }
    return out;
  }
  function parsePrestige(raw) {
    const out = {};
    for (const key of PRESTIGE_KEYS) out[key] = !!raw?.[key];
    return out;
  }
  function parseTerrains(raw) {
    const ticked = Array.isArray(raw) ? raw : [];
    return SETTLE_TERRAINS.filter((t) => ticked.includes(t));
  }
  var SETTINGS_FIELDS = [
    { key: "plots", group: "Settle Tile", label: "Settle Plot Allocation", type: "plots" },
    {
      key: "cityConsumption",
      group: "City Food",
      label: "Food Consumed per Hour",
      type: "number",
      min: 1,
      max: 1e6,
      integer: true,
      fallback: DEFAULT_CITY_CONSUMPTION
    },
    { key: "naturesBounty", group: "City Food", label: "Nature's Bounty", type: "checkbox" },
    {
      key: "natureFrom",
      group: "City Food",
      label: "Cast From",
      type: "caster",
      hint: `The town that casts Nature\u2019s Bounty here; the Geomancers\u2019 Retreats in its profile set the bonus. Lists towns with a profile and a retreat; at most ${NATURES_BOUNTY_BY_RETREATS.length - 1} retreats count.`,
      enabledWhen: (s) => !!s.naturesBounty
    },
    {
      key: "geomancerRetreats",
      group: "City Food",
      label: "Geomancer Retreats",
      type: "select",
      parse: "number",
      options: NATURES_BOUNTY_BY_RETREATS.map((bonus, n) => ({ value: n, label: `${n} (+${bonus}%)` })),
      enabledWhen: (s) => !!s.naturesBounty && !s.natureFrom
    },
    {
      key: "cityCount",
      group: "City Food",
      label: "Number of Cities",
      type: "number",
      min: 1,
      max: 999,
      integer: true,
      fallback: 1,
      shared: true
    },
    { key: "isCapital", group: "City Food", label: "This City is the Capital", short: "Capital", type: "checkbox" },
    // Both are flat additions the research reading contains, so it does not
    // override them.
    {
      key: "allembine",
      group: "Research",
      label: `Allembine Research (+${ALLEMBINE_RP}/hr)`,
      type: "checkbox"
    },
    {
      key: "overflowingInsight",
      group: "Research",
      label: `Overflowing Insight (+${OVERFLOWING_INSIGHT_RP}/hr)`,
      type: "checkbox"
    },
    {
      key: "rpCalibration",
      group: "Research",
      label: "Measured Research Output",
      type: "calibration"
    },
    // Drawn as one table, a row per production. The Flourmill is food's booster.
    {
      key: "resourceBoosters",
      group: "Production",
      label: "Booster Buildings at Level 20",
      type: "boosters"
    },
    {
      key: "flourMill",
      group: "Production",
      label: `Flourmill at Level 20 (+${FLOUR_MILL_L20}%)`,
      type: "checkbox"
    },
    {
      key: "prestige",
      group: "Production",
      label: "Prestige Production Boost",
      type: "prestige"
    },
    {
      key: "resourceMinimums",
      group: "Production",
      label: "Minimum Surplus per Hour",
      type: "minimums"
    },
    {
      key: "resourceImports",
      group: "Production",
      label: "Brought In per Hour",
      type: "imports"
    },
    { key: "craftedItems", group: "Crafting", label: "In Constant Production", type: "craftedItems" },
    {
      key: "gnomeBrew",
      group: "Crafting",
      label: `Gnome Brew (\u2212${GNOME_BREW_FOOD} food per Beer)`,
      type: "checkbox",
      hint: "A discovery each city earns for itself."
    },
    {
      key: "keepFromCrafting",
      group: "Crafting",
      label: "Set from Crafting",
      type: "checkbox",
      hint: "Fills in Production\u2019s Keep per hour from what you ticked above, plus any extra. Turn it off to type your own."
    },
    {
      key: "craftingExtraAs",
      group: "Crafting",
      label: "Extra As",
      type: "select",
      options: [{ value: "amount", label: "Amount per hour" }, { value: "percent", label: "% of crafting use" }],
      hint: "Amount per hour adds a fixed number. % of crafting use adds a share of what crafting uses."
    },
    { key: "craftingExtra", group: "Crafting", label: "Extra", type: "craftingExtra" },
    {
      key: "upkeepBuildings",
      group: "City Buildings",
      label: "How many of each at level 20",
      type: "upkeepBuildings"
    },
    { key: "rClaim", group: "Sovereignty", label: "Claim Radius", type: "number", min: 1, max: 6, integer: true, fallback: 3 },
    { key: "milsovStructure", group: "Sovereignty", label: "Military Structure", type: "milsov" },
    {
      key: "ownClaimsAvailable",
      group: "Sovereignty",
      label: "Treat Your Own Claims as Available",
      type: "checkbox",
      shared: true,
      hint: "On: tiles you claim count as free ground. Off: only the town that holds them can use them. Site Search always leaves them alone."
    },
    { key: "tMin", group: "Site Filters", label: "Minimum Tax (%)", type: "number", min: 0, max: 100 },
    {
      key: "milsovMinBonus",
      group: "Site Filters",
      label: "Minimum Military Bonus (%)",
      type: "number",
      min: 0,
      max: 1e3,
      integer: true,
      fallback: 0,
      hint: "Only sites that can reach this at your Minimum Tax or above. Needs a Military Structure in the Site Search profile.",
      enabledWhen: (s) => !!s.milsovStructure
    },
    { key: "dOther", group: "Site Filters", label: "Minimum Distance to Other Players", type: "number", min: 0, max: 100 },
    { key: "dOwn", group: "Site Filters", label: "Minimum Distance to Your Cities", type: "number", min: 0, max: 100 },
    { key: "dAlliance", group: "Site Filters", label: "Minimum Distance to Alliance Towns", type: "number", min: 0, max: 100 },
    {
      key: "plotMatch",
      group: "Site Filters",
      label: "Match Your Plot Allocation",
      type: "select",
      options: [
        { value: "none", label: "None" },
        { value: "all", label: "All Plots" },
        { value: "food", label: "Food Only" }
      ],
      hint: "Lists only sites that already have the plots in Site Search\u2019s Settle Tile: all five, or just the food. Food Only plans each site on its own plots, not the allocation."
    },
    {
      key: "siteTerrains",
      group: "Site Filters",
      subsection: "Terrain",
      label: "Site Tile",
      type: "terrains",
      hint: "Only sites on the ticked terrain. None ticked: any terrain."
    },
    {
      key: "surroundTerrains",
      group: "Site Filters",
      label: "Surrounding Tiles",
      type: "terrains",
      hint: "Only sites with enough of the 8 tiles around them on the ticked terrain. River banks count as Plains. None ticked: any site."
    },
    {
      key: "surroundMin",
      group: "Site Filters",
      label: "Minimum on Ticked Terrain (of 8)",
      type: "number",
      min: 0,
      max: 8,
      integer: true,
      fallback: 8,
      hint: "Tiles past the edge of the world don\u2019t count."
    },
    {
      key: "theme",
      group: "Display",
      label: "Theme",
      type: "select",
      menu: true,
      options: [{ value: "ink", label: "Ink" }, { value: "parchment", label: "Parchment" }]
    },
    {
      key: "autoMinimizeOffMap",
      group: "Display",
      label: "Minimise when off the World Map",
      type: "checkbox",
      menu: true,
      hint: "Folds the panel to its icon off the World Map, the only page with map data."
    },
    {
      key: "mapOverlay",
      group: "Display",
      label: "Mark sites on the World Map",
      type: "checkbox",
      menu: true,
      hint: "Numbers the top ten after a Scan and draws the plan after Optimise, on the game\u2019s own map."
    }
  ];
  var TOWN_KEYS = SETTINGS_FIELDS.filter((f) => !f.menu && !f.shared && f.group !== "Site Filters").map((f) => f.key);
  var TOWN_BONUSES = ["naturesBounty", "isCapital", "allembine", "overflowingInsight"];
  function scanSettingsDiffer(a, b) {
    return SETTINGS_FIELDS.some((f) => !f.menu && JSON.stringify(a[f.key]) !== JSON.stringify(b[f.key]));
  }
  function sitePlanSettings(settings, rs) {
    return settings.plotMatch === "food" ? { ...settings, plots: rs } : settings;
  }

  // src/profiles.js
  function profileKey(x, y) {
    return `${x}|${y}`;
  }
  function townPart(settings) {
    return Object.fromEntries(TOWN_KEYS.map((k) => [k, settings[k]]));
  }
  function townAt(profiles, key) {
    return profiles.towns?.[key] ?? (key && profiles.draft?.key === key ? profiles.draft.town : void 0);
  }
  function casterRetreats(profiles, key) {
    const town = townAt(profiles, key);
    if (!town) return null;
    return Math.min(
      town.settings.upkeepBuildings?.geomancersRetreat ?? 0,
      NATURES_BOUNTY_BY_RETREATS.length - 1
    );
  }
  function profileSettings(profiles, key = profiles.active) {
    const town = townAt(profiles, key);
    const s = town ? { ...profiles.settings, ...town.settings } : profiles.settings;
    const retreats = casterRetreats(profiles, s.natureFrom);
    return retreats === null ? s : { ...s, geomancerRetreats: retreats };
  }
  function withSaved(profiles, key, town) {
    return { ...profiles, towns: { ...profiles.towns, [key]: town }, draft: null };
  }
  function withEdit(profiles, settings) {
    const key = profiles.active;
    const town = townAt(profiles, key);
    if (!town) return { ...profiles, settings };
    const shared = Object.fromEntries(
      Object.entries(settings).filter(([k]) => !TOWN_KEYS.includes(k))
    );
    const next = { ...profiles, settings: { ...profiles.settings, ...shared } };
    const changed = TOWN_KEYS.filter((k) => JSON.stringify(settings[k]) !== JSON.stringify(town.settings[k]));
    if (!changed.length) return next;
    if (changed.includes("isCapital") && settings.isCapital) {
      next.towns = Object.fromEntries(Object.entries(profiles.towns ?? {}).map(([k, t]) => [k, { ...t, settings: { ...t.settings, isCapital: false } }]));
    }
    return withSaved(next, key, {
      ...town,
      settings: townPart(settings),
      ...town.toCheck && { toCheck: town.toCheck.filter((k) => !changed.includes(k)) }
    });
  }
  function bonusesToCheck(profiles) {
    const askCapital = profiles.settings.cityCount >= FAMINE_MANAGEMENT_CITIES && !Object.values(profiles.towns ?? {}).some((t) => t.settings.isCapital);
    return (townAt(profiles, profiles.active)?.toCheck ?? []).filter((k) => k !== "isCapital" || askCapital);
  }
  function withChecked(profiles) {
    const key = profiles.active;
    const town = townAt(profiles, key);
    const asked = bonusesToCheck(profiles);
    return withSaved(profiles, key, {
      ...town,
      toCheck: (town.toCheck ?? []).filter((k) => !asked.includes(k))
    });
  }
  function withoutTowns(profiles) {
    return { ...profiles, towns: {}, active: null, draft: null };
  }
  function withoutTown(profiles, key) {
    const towns = { ...profiles.towns };
    delete towns[key];
    return { ...profiles, towns, active: profiles.active === key ? null : profiles.active };
  }
  function profileLabel(profiles, key) {
    const town = townAt(profiles, key);
    if (!town) return "Site Search";
    return town.name ? `${town.name} (${key})` : key;
  }

  // src/game-towns.js
  var PLOT_BUILDINGS = {
    Lumberjack: "wood",
    "Clay Pit": "clay",
    "Iron Mine": "iron",
    Quarry: "stone",
    Farmyard: "food"
  };
  var FLOUR_MILL = "Flourmill";
  var buildingNames = (slots) => Object.values(slots ?? {}).map((slot) => slot?.[0]);
  function readGameTowns(towns) {
    return Object.values(towns ?? {}).filter((t) => t?.name).map((t) => {
      const [x, y] = [Number(t.x), Number(t.y)];
      const plots = Object.fromEntries(PLOT_KEYS.map((p) => [p, 0]));
      const onPlots = buildingNames(t.plots?.resource);
      for (const name of onPlots) {
        if (PLOT_BUILDINGS[name]) plots[PLOT_BUILDINGS[name]]++;
      }
      const built = buildingNames(t.plots?.internal);
      const copies = (name) => built.filter((n) => n === name).length;
      const all = [...onPlots, ...built];
      return {
        key: profileKey(x, y),
        x,
        y,
        name: t.name,
        population: all.reduce((sum, n) => sum + (BUILDING_POPULATION[n] ?? 0), 0),
        uncounted: all.filter((n) => !(n in BUILDING_POPULATION)),
        built,
        settings: {
          plots,
          resourceBoosters: Object.fromEntries(
            BASIC_RESOURCES.map((res) => [res, copies(RESOURCE_BOOSTERS[res]) > 0])
          ),
          flourMill: copies(FLOUR_MILL) > 0,
          upkeepBuildings: Object.fromEntries(UPKEEP_BUILDINGS.map((b) => [b.key, copies(b.name)]))
        }
      };
    }).sort((a, b) => a.name.localeCompare(b.name));
  }
  function importChanges(profiles, town) {
    if (!profiles.towns?.[town.key]) return null;
    const now = profileSettings(profiles, town.key);
    const next = town.settings;
    const out = [];
    const plots = (p) => PLOT_KEYS.map((k) => p[k]).join("/");
    if (plots(now.plots) !== plots(next.plots)) out.push(`plots ${plots(now.plots)} \u2192 ${plots(next.plots)}`);
    const compare = (name, a, b) => {
      if (Number(a) !== Number(b)) out.push(`${name} ${Number(a)} \u2192 ${Number(b)}`);
    };
    for (const res of BASIC_RESOURCES) {
      compare(RESOURCE_BOOSTERS[res], now.resourceBoosters?.[res], next.resourceBoosters[res]);
    }
    compare("Flourmill", now.flourMill, next.flourMill);
    for (const b of UPKEEP_BUILDINGS) {
      compare(b.name, now.upkeepBuildings?.[b.key] ?? 0, next.upkeepBuildings[b.key]);
    }
    return out;
  }
  function importSummary(profiles, towns, picked) {
    const tally = { added: 0, updated: 0, "already matched": 0, "left out": 0 };
    for (const t of towns) {
      const changes = importChanges(profiles, t);
      if (!picked.has(t.key)) tally["left out"]++;
      else if (changes === null) tally.added++;
      else if (changes.length) tally.updated++;
      else tally["already matched"]++;
    }
    const parts = Object.entries(tally).filter(([, n]) => n).map(([what, n]) => `${n} ${what}`);
    return `Read ${towns.length} ${towns.length === 1 ? "town" : "towns"} from the game: ${parts.join(", ")}.`;
  }
  var POPULATION_PAGE = /^#\/Town\/(?:Taxation|Resources|Castle)\b/;
  var POPULATION = /(?:City Population|Total Food Consumed)\s+([\d,]+)/;
  function isPopulationPage(hash) {
    return POPULATION_PAGE.test(hash ?? "");
  }
  function readPopulation(text) {
    const m = POPULATION.exec(text ?? "");
    return m ? Number(m[1].replaceAll(",", "")) : null;
  }
  function structureFor(buildings) {
    const [first, second] = UPKEEP_BUILDINGS.filter((b) => b.milsov).sort((a, b) => buildings[b.key] - buildings[a.key]);
    return buildings[first.key] > buildings[second.key] ? first.milsov : null;
  }
  function newProfile(town) {
    const { upkeepBuildings } = town.settings;
    const retreats = upkeepBuildings.geomancersRetreat;
    return {
      name: town.name,
      settings: {
        ...townPart(DEFAULT_SETTINGS),
        cityConsumption: town.population,
        milsovStructure: structureFor(upkeepBuildings),
        ...retreats > 0 && {
          natureFrom: town.key,
          geomancerRetreats: Math.min(retreats, NATURES_BOUNTY_BY_RETREATS.length - 1)
        },
        ...town.settings
      },
      toCheck: TOWN_BONUSES
    };
  }
  function withGameTowns(profiles, towns, picked) {
    const next = { ...profiles.towns };
    for (const t of towns) {
      const had = next[t.key];
      if (!picked.has(t.key)) {
        if (had) next[t.key] = { ...had, skipImport: true };
        continue;
      }
      next[t.key] = had ? { ...had, name: t.name, settings: { ...had.settings, ...t.settings }, skipImport: false } : newProfile(t);
    }
    return { ...profiles, settings: { ...profiles.settings, cityCount: towns.length }, towns: next };
  }
  function withProfileAt(profiles, towns, key) {
    if (profiles.towns?.[key]) return { ...profiles, active: key };
    const town = towns.find((t) => t.key === key);
    return town ? { ...profiles, active: key, draft: { key, town: newProfile(town) } } : { ...profiles, active: null };
  }

  // src/map-view.js
  var WORLD_MAP_HASH = "#/World/Map";
  var MAP_HASH_VIEW = /^#\/World\/Map\/(-?\d+)\/(-?\d+)\/(\d+)/;
  function isWorldMapHash(hash) {
    return String(hash ?? "").startsWith(WORLD_MAP_HASH);
  }
  function centredView(x, y, zoom, radius) {
    return { x, y, zoom: Math.max(zoom, radius) };
  }
  function hashView(hash) {
    const m = MAP_HASH_VIEW.exec(hash);
    return m && { x: Number(m[1]), y: Number(m[2]), zoom: Number(m[3]) };
  }
  function mapHash(view) {
    return `${WORLD_MAP_HASH}/${view.x}/${view.y}/${view.zoom}`;
  }
  function roman(level) {
    return SOV_LEVEL_ROMAN[level - 1] ?? String(level);
  }
  function cellKey(dx, dy) {
    return `${dx},${dy}`;
  }

  // src/ui/css.js
  var THEMES = `
:host{
  --font:'Source Sans 3',system-ui,sans-serif;
  --font-display:var(--font);
  --font-heading:var(--font);
  --bg:#14181d;--head-bg:#0e1114;--head-text:#ece9e2;--head-icon:#a3abb5;--head-icon-hi:#fff;
  --head-muted:#8b94a0;--head-rule:#2c333c;--tabs-bg:#0e1114;--tab-text:#a3abb5;--tab-on:#ece9e2;
  --tab-mark:#6cb4ff;--card:#1b2027;--card-hi:#222831;--field:#0e1114;--raised:#2a3139;
  --app-icon-tile-top:#2b72bd;--app-icon-tile-bottom:#163f70;--app-icon-rim:#d9b24e;--app-icon-edge:none;
  --row-hover:#1d232a;--selected:#1c2d40;--detail:#171c22;
  --line:#2c333c;--line2:#3a434e;--line-soft:#252b33;
  --text:#ece9e2;--text-strong:#fff;--text-2:#c9ced5;--muted:#a3abb5;--faint:#8b94a0;
  --disabled:#6b7480;--disabled-bg:#20262d;
  --accent:#6cb4ff;--on-accent:#0b1724;--accent-text:#8cc4ff;--accent-soft:#18283a;
  --accent-line:#2f4f73;--link:#6cb4ff;--focus:#6cb4ff;
  --ok:#7cc58f;--bad:#ff7a66;--on-bad:#1a0d0b;--bad-soft:#3a201d;--bad-line:#6b3029;
  --flag:#f59e4c;--warn-soft:#3a2e1a;--warn-text:#f0b44c;
  --mil:#f0b44c;--mil-soft:#2a2214;--mil-line:#c8902e;--mil-soft-line:#5a4620;
  --bar-track:#2a3139;--bar:#5b6774;--bar-full:#ece9e2;--tax-run:#4f7fae;--tax-loss:#7a3b36;--thumb:#ece9e2;
  --cell:#1b2027;--cell-line:#2c333c;--cell-lv:#8b94a0;--cell-free:#a3abb5;
  --town-cell:#ece9e2;--town-cell-line:#ece9e2;--town-cell-text:#14181d;
  --food-cell:#172a1f;--food-cell-line:#5fae78;--food-cell-text:#8fd6a4;
  --kept-cell:#1a212b;--kept-cell-line:#8796ab;--kept-cell-text:#c3cedc;--kept-cell-sub:#a9b6c6;
  --out-cell:#2a1a1a;--out-cell-line:#7a3b36;--none-cell:#101317;--none-cell-line:#1f252c;--none-x:#3f4852;
  --water-cell:#14202c;--water-cell-line:#2a3a4a;
  --shadow:rgba(0,0,0,.5);
  --res-wood:#9b7440;--res-clay:#c2633b;--res-iron:#5f9a86;--res-stone:#a0a0a0;--res-food:#d9b23f;
  --town-1:#6bf;--town-2:#eb8;--town-3:#e47ba0;--town-4:#7fdca0;--town-5:#b9a3ff;--town-6:#5dcaa5;
  --town-7:#f09595;--town-8:#ef9f27;
  --map-pick:#6bf;--map-ring:#3a5;--map-disc:rgba(27,27,27,.85);--map-text:#e6e6e6;--map-cross:#e55;
  --map-food:#3a5;--map-food-text:#7fdca0;--map-mil:#a83;--map-mil-text:#eb8;
  --map-kept:#4a6a8a;--map-kept-text:#8ab}
:host([data-theme="parchment"]){
  --font:'Alegreya Sans','Segoe UI',system-ui,sans-serif;
  --font-display:'Almendra SC',Georgia,serif;
  --font-heading:'Alegreya SC',Georgia,serif;
  --bg:#efe2c4;--head-bg:#2e1c10;--head-text:#f3dfa8;--head-icon:#d9bf86;--head-icon-hi:#fff4d6;
  --head-muted:#c9ae7a;--head-rule:#b08a3a;--tabs-bg:#e2cda2;--tab-text:#5e4834;--tab-on:#2b1d12;
  --tab-mark:#1e5a9c;--card:#fffaf0;--card-hi:#f9f0dc;--field:#fffdf7;--raised:#e2cda2;
  --app-icon-tile-top:#f6ecd2;--app-icon-tile-bottom:#e2cda2;--app-icon-rim:#b08a3a;--app-icon-edge:#2e1c10;
  --row-hover:#f6ecd8;--selected:#d8e6f5;--detail:#f8f0de;
  --line:#d6c19a;--line2:#c9b083;--line-soft:#e6d6b6;
  --text:#2b1d12;--text-strong:#1a0f06;--text-2:#4a3826;--muted:#6b5340;--faint:#7a644b;
  --disabled:#a8957a;--disabled-bg:#e8dbbd;
  --accent:#1e5a9c;--on-accent:#f4f1e6;--accent-text:#1e5a9c;--accent-soft:#dce7f3;
  --accent-line:#8fb0d4;--link:#1e5a9c;--focus:#1e5a9c;
  --ok:#3d6b2a;--bad:#9b1c1c;--on-bad:#fff4ec;--bad-soft:#f6dcd6;--bad-line:#d39a8f;
  --flag:#a4501a;--warn-soft:#fffaf0;--warn-text:#2b1d12;
  --mil:#7a4f0c;--mil-soft:#f3e0b3;--mil-line:#a0701c;--mil-soft-line:#a0701c;
  --bar-track:#e3d3b1;--bar:#9c8a72;--bar-full:#2b1d12;--tax-run:#6f8f3a;--tax-loss:#d39a8f;--thumb:#fffdf7;
  --cell:#fffaf0;--cell-line:#e3d3b1;--cell-lv:#6b5340;--cell-free:#6b5340;
  --town-cell:#2b1d12;--town-cell-line:#2b1d12;--town-cell-text:#f3dfa8;
  --food-cell:#e2ebc4;--food-cell-line:#5d7a2e;--food-cell-text:#3b5216;
  --kept-cell:#e6e1ee;--kept-cell-line:#6a5d8a;--kept-cell-text:#3f3560;--kept-cell-sub:#544a78;
  --out-cell:#f6dcd6;--out-cell-line:#d39a8f;--none-cell:#e8dbbd;--none-cell-line:#dccca9;--none-x:#b8a585;
  --water-cell:#d3dde3;--water-cell-line:#a9bccb;
  --shadow:rgba(46,28,16,.3)}
`;
  var CSS = THEMES + `
/* Form controls take the browser's own font and colour rather than inheriting,
   so every element gets them here, first, and nested elements need explicit
   rules: they never inherit size, weight or colour. Figures are lining, as
   some theme fonts default to old-style ones that rise and fall. */
.sov-panel,.sov-panel *{color:var(--text);background:transparent;font:14px/1.4 var(--font);font-variant-numeric:lining-nums}
.sov-panel strong,.sov-panel b{font-weight:700}
/* Lets a glyph's currentColor follow its button instead of the reset. */
.sov-panel .sov-glyph,.sov-panel .sov-glyph *{color:inherit}
.sov-glyph{flex:none;width:14px;height:14px}
/* Only the body scrolls; the header and tabs stay put. */
.sov-panel{position:fixed;top:0;right:0;width:420px;max-height:100vh;overflow:hidden;
  display:flex;flex-direction:column;z-index:99999;background:var(--bg);
  border-left:1px solid var(--line2);box-shadow:-2px 0 8px var(--shadow)}
.sov-panel h2{flex:none;margin:0;padding:8px 10px;font-size:14px;font-weight:600;
  color:var(--head-text);background:var(--head-bg);border-bottom:1px solid var(--head-rule);
  cursor:move;user-select:none}
.sov-panel h2 .sov-h2-inner{display:flex;align-items:center;gap:8px}
/* A display face may have no bold of its own; a faked one smears it. */
.sov-panel h2 .sov-title{min-width:0;font:600 15px/1.3 var(--font-display);font-synthesis:none;color:var(--head-text)}
.sov-panel h2 .sov-h2-actions{margin-left:auto;flex:none;display:flex;align-items:center;gap:12px}
.sov-panel.sov-dragging{cursor:grabbing}
.sov-panel.sov-dragging h2{cursor:grabbing}
.sov-panel h2 .sov-about{color:var(--head-icon);text-decoration:none;font-size:18px;line-height:1}
.sov-panel h2 .sov-about:hover{color:var(--head-icon-hi)}
/* Not <button>s, which the panel draws as filled buttons. */
.sov-panel h2 .sov-gear,.sov-panel h2 .sov-changelog{color:var(--head-icon);font-size:18px;line-height:1;cursor:pointer}
.sov-panel h2 .sov-gear:hover,.sov-panel h2 .sov-changelog:hover{color:var(--head-icon-hi)}
.sov-panel h2 .sov-gear:focus-visible,.sov-panel h2 .sov-changelog:focus-visible{outline:1px solid var(--focus)}
.sov-panel h2 .sov-changelog .sov-glyph{display:block;width:16px;height:16px}
.sov-panel h2 .sov-build{color:var(--head-muted);font-size:11px;font-weight:normal}
/* No pointer events, so the icon never takes the header's drag. */
.sov-panel h2 .sov-app-icon{flex:none;width:18px;height:18px;pointer-events:none}
/* Override the Ink colours APP_ICON_SVG carries for the Tampermonkey @icon. */
.sov-app-icon .sov-app-icon-tile-top{stop-color:var(--app-icon-tile-top)}
.sov-app-icon .sov-app-icon-tile-bottom{stop-color:var(--app-icon-tile-bottom)}
.sov-app-icon .sov-app-icon-rim{stroke:var(--app-icon-rim)}
.sov-app-icon .sov-app-icon-edge{stroke:var(--app-icon-edge)}
/* The header's popovers live outside the panel, so the panel's overflow cannot
   clip them, and need their own reset. */
.sov-menu,.sov-menu *{color:var(--text);background:transparent;font:14px/1.4 var(--font);font-variant-numeric:lining-nums}
.sov-menu{position:fixed;z-index:100000;width:260px;box-sizing:border-box;
  background:var(--bg);border:1px solid var(--line2);border-radius:8px;padding:8px 10px;
  box-shadow:0 4px 12px var(--shadow)}
.sov-menu h3{margin:0 0 6px;font:700 15px/1.3 var(--font-heading);color:var(--text-strong)}
.sov-menu .sov-remove-towns{width:100%;margin-top:8px;padding:5px 11px;border:0;border-radius:4px;
  background:var(--raised);cursor:pointer}
.sov-menu .sov-remove-towns:hover{filter:brightness(1.12)}
.sov-menu .sov-remove-towns[disabled]{background:var(--disabled-bg);color:var(--disabled);cursor:not-allowed;filter:none}
.sov-menu.sov-changelog-menu{width:320px}
/* Replaces the browser's own tooltip for every title in the panel and its
   popovers. Outside the panel for the same reason as the popovers. */
.sov-tip{position:fixed;z-index:100001;max-width:280px;box-sizing:border-box;padding:6px 8px;
  background:var(--card);border:1px solid var(--line2);border-radius:6px;
  box-shadow:0 4px 12px var(--shadow);pointer-events:none;white-space:pre-line;
  color:var(--text);font:13px/1.45 var(--font);font-variant-numeric:lining-nums}
/* A tooltip of several lines leads with what the thing is. */
.sov-tip.sov-tip-multi::first-line{font-weight:600;color:var(--text-strong)}
.sov-changelog-body{max-height:60vh;overflow:auto}
.sov-menu h4{margin:8px 0 2px;font-weight:600;color:var(--text-strong)}
.sov-menu .sov-changelog-date{margin-left:6px;color:var(--muted)}
.sov-menu ul{margin:0;padding:0 0 0 16px;list-style:disc}
.sov-menu li{margin:2px 0}
.sov-collapsed{width:auto;max-height:none;overflow:visible;border-left:0;
  background:transparent;box-shadow:none}
.sov-collapsed .sov-body,.sov-collapsed .sov-tabs{display:none}
/* The icon is its own tile, so the header shrinks to it; the radius matches the
   tile's so the shadow follows its corners. */
.sov-collapsed h2{padding:0;background:transparent;border-bottom:0;border-radius:13px;
  box-shadow:-2px 0 8px var(--shadow)}
.sov-collapsed h2 .sov-title,.sov-collapsed h2 .sov-h2-actions{display:none}
.sov-collapsed h2 .sov-app-icon{width:56px;height:56px;margin:0;vertical-align:middle}
/* A glint sweeps the crown once per hover. The sweep starts from the glint's
   resting translate in APP_ICON_SVG, and its px are the icon's own units. */
@keyframes sov-glint{from{transform:translateX(-46px)}to{transform:translateX(46px)}}
@media (prefers-reduced-motion:no-preference){
  .sov-collapsed h2:hover .sov-app-icon-glint{animation:sov-glint .85s ease-in-out}}

.sov-tabs{flex:none;display:flex;margin:0;padding:0 6px;background:var(--tabs-bg);
  border-bottom:1px solid var(--line2)}
.sov-panel .sov-tabs button{flex:1 1 auto;display:flex;align-items:center;justify-content:center;
  gap:5px;background:transparent;color:var(--tab-text);padding:7px 6px 6px;border-radius:0;
  border-bottom:2px solid transparent;white-space:nowrap}
.sov-panel .sov-tabs button:hover{color:var(--tab-on)}
.sov-panel .sov-tabs button.on{color:var(--tab-on);border-bottom-color:var(--tab-mark)}
/* min-height:0 lets the body shrink, rather than push the header off screen. */
.sov-body{flex:1 1 auto;min-height:0;overflow:auto;padding:10px}

.sov-panel button{display:inline-flex;align-items:center;gap:5px;background:var(--accent);
  color:var(--on-accent);border:0;border-radius:4px;padding:5px 11px;cursor:pointer;font-weight:600}
.sov-panel button:hover{filter:brightness(1.12)}
.sov-panel button.sec{background:var(--raised);color:var(--text);font-weight:normal}
.sov-panel button[disabled]{background:var(--disabled-bg);color:var(--disabled);cursor:not-allowed;filter:none}
.sov-panel button[aria-disabled=true]{background:var(--disabled-bg);color:var(--disabled);cursor:progress;filter:none}
.sov-panel button.sov-picking{background:var(--bad);color:var(--on-bad)}
.sov-run{margin:8px 0 4px}
.sov-panel .sov-run button{width:100%;justify-content:center;padding:7px 11px}
.sov-toolbar{display:flex;align-items:center;gap:6px;margin:0 0 8px}
.sov-scan-with{margin:-4px 0 8px}
.sov-panel button.sov-link{display:inline;padding:0;background:none;color:var(--link);
  font:inherit;text-decoration:underline}

.sov-panel input[type=number],.sov-panel select,.sov-menu select{background:var(--field);color:var(--text);
  border:1px solid var(--line2);border-radius:4px;padding:2px 5px;font:inherit;box-sizing:border-box}
.sov-panel input[type=number]:focus,.sov-panel select:focus{outline:none;border-color:var(--focus)}
.sov-panel input[type=number]::placeholder{color:var(--disabled)}
/* Tick-boxes drawn as switches, with gradients: not every browser paints
   pseudo-elements on an input. */
.sov-panel input[type=checkbox],.sov-menu input[type=checkbox]{-webkit-appearance:none;
  appearance:none;flex:none;box-sizing:border-box;width:28px;height:16px;margin:0;
  border:1px solid var(--line2);border-radius:8px;cursor:pointer;
  background:radial-gradient(circle at 7px 50%,var(--muted) 4.5px,transparent 5px) var(--raised);
  transition:background-color .12s}
.sov-panel input[type=checkbox]:checked,.sov-menu input[type=checkbox]:checked{
  border-color:var(--accent);
  background:radial-gradient(circle at 19px 50%,var(--on-accent) 4.5px,transparent 5px) var(--accent)}
.sov-panel input[type=checkbox]:focus-visible,.sov-menu input[type=checkbox]:focus-visible{
  outline:1px solid var(--focus);outline-offset:1px}
.sov-panel input:disabled,.sov-panel select:disabled{cursor:not-allowed}

.sov-f{display:flex;align-items:center;justify-content:space-between;gap:8px;
  min-height:24px;margin:1px 0}
.sov-f>span{flex:1}
/* The label is only as wide as its text, so a click in the gap toggles nothing. */
.sov-f>label{cursor:pointer;min-width:0;color:var(--text-2)}
.sov-f input[type=number]{width:70px;text-align:right}
.sov-f select{max-width:180px}
.sov-gated{opacity:.4}
.sov-profile-bar{display:flex;align-items:center;gap:8px}
.sov-profile-bar>.sov-f{flex:1}
.sov-to-check{display:flex;align-items:center;gap:8px;margin:4px 0;padding:6px 9px;border-radius:6px;
  background:var(--warn-soft);color:var(--warn-text);font-size:12px}
.sov-to-check>span{flex:1}
.sov-unchecked{background:var(--warn-soft);box-shadow:-3px 0 0 var(--warn-text)}
.sov-import-open{margin:2px 0 4px}
.sov-import{margin:0 0 6px;padding:6px 9px;background:var(--card);border:1px solid var(--line);
  border-radius:6px}
.sov-import-row>.sov-hint{margin:0 0 4px}
.sov-import .sov-toolbar{margin:6px 0 0}

.sov-sec{margin:0 0 6px;background:var(--card);border:1px solid var(--line);border-radius:6px}
.sov-sec>summary{display:flex;align-items:center;gap:8px;padding:6px 9px;cursor:pointer;
  list-style:none;user-select:none;border-radius:6px}
.sov-sec>summary::-webkit-details-marker{display:none}
.sov-sec>summary:hover{background:var(--card-hi)}
.sov-sec[open]>summary{border-bottom:1px solid var(--line);border-radius:6px 6px 0 0}
/* A fixed width, so section names line up whatever the icons. */
.sov-sec-ico{flex:none;width:40px;display:flex;align-items:center;justify-content:center}
.sov-panel .sov-sec-ico img{width:22px;height:22px;margin:0;image-rendering:pixelated}
.sov-panel .sov-sec-ico img:not(:only-child){width:16px;height:16px}
.sov-panel .sov-sec-ico img+img{margin-left:-8px}
.sov-panel .sov-sec-name{flex:none;font:700 15px/1.3 var(--font-heading);color:var(--text-strong)}
.sov-sum{margin-left:auto;min-width:0;display:flex;align-items:center;justify-content:flex-end;
  gap:3px;color:var(--muted);font-size:12px;white-space:nowrap;overflow:hidden}
.sov-panel .sov-sum *{font-size:12px;color:inherit}
.sov-panel .sov-sum img{width:12px;height:12px;margin:0 0 0 4px;image-rendering:pixelated}
.sov-panel .sov-sum .sov-bad{color:var(--bad);font-weight:700}
.sov-chev{flex:none;display:flex;color:var(--faint);transition:transform .12s}
.sov-sec[open]>summary .sov-chev{transform:rotate(90deg)}
.sov-sec-body{padding:6px 9px 8px}
.sov-card{margin:0 0 6px;padding:6px 9px;background:var(--card);border:1px solid var(--line);
  border-radius:6px}

.sov-panel img.sov-ico{width:12px;height:12px;vertical-align:-2px;margin-right:4px;
  image-rendering:pixelated}
.sov-plot-fields{display:flex;gap:4px;margin:2px 0}
.sov-plot{flex:1;text-align:center}
.sov-plot-fields label{display:block;font-size:12px;color:var(--text-2);cursor:pointer}
.sov-plot-fields label .sov-ico{display:block;width:18px;height:18px;margin:0 auto 1px}
.sov-panel .sov-plot-fields input{width:100%;text-align:center}
.sov-plotbar{display:flex;gap:1px;height:7px;margin:5px 0 3px}
.sov-plotbar>i{flex:1;border-radius:1px;background:var(--bar-track)}
.sov-plotbar>i.sov-p-wood{background:var(--res-wood)}
.sov-plotbar>i.sov-p-clay{background:var(--res-clay)}
.sov-plotbar>i.sov-p-iron{background:var(--res-iron)}
.sov-plotbar>i.sov-p-stone{background:var(--res-stone)}
.sov-plotbar>i.sov-p-food{background:var(--res-food)}
.sov-plotbar>i.sov-p-over{background:var(--bad)}
.sov-plot-sum{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 6px}
.sov-plot-sum .sov-plot-total{font-size:12px}
.sov-panel .sov-plot-sum button{padding:3px 8px;font-size:12px;white-space:nowrap}
.sov-bad{color:var(--bad);font-weight:bold}
.sov-ok{color:var(--ok)}

.sov-chip{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:10px;
  background:var(--raised);border:1px solid var(--line2);font-size:12px;white-space:nowrap}
.sov-panel .sov-chip img{width:12px;height:12px;margin:0;image-rendering:pixelated}
.sov-panel .sov-chip b{font-size:12px}
.sov-chip.sov-on{color:var(--accent-text);border-color:var(--accent-line);background:var(--accent-soft)}
.sov-chip.sov-off{color:var(--faint)}
.sov-derived{display:flex;flex-wrap:wrap;gap:4px;margin:6px 0 0}
.sov-derived-food{margin:6px 0 0;color:var(--accent-text);font-size:12px}

.sov-panel table.sov-matrix{width:100%;border-collapse:collapse}
.sov-panel .sov-matrix th{padding:2px 4px 4px;border-bottom:1px solid var(--line2);
  font-size:12px;font-weight:600;color:var(--muted);text-align:center;white-space:normal;cursor:help}
.sov-panel .sov-matrix td{padding:3px 4px;border-bottom:1px solid var(--line-soft);text-align:center}
.sov-panel .sov-matrix th:first-child,.sov-panel .sov-matrix td:first-child{text-align:left;white-space:nowrap}
.sov-panel .sov-matrix tr:last-child td{border-bottom:0}
.sov-panel .sov-matrix input[type=number]{width:58px;text-align:right}
.sov-matrix .sov-none{color:var(--disabled)}

.sov-heading{display:flex;align-items:center;gap:6px;margin:10px 0 2px;padding-bottom:3px;
  border-bottom:1px solid var(--line);color:var(--accent-text);font-weight:600}
.sov-heading:first-child{margin-top:0}
.sov-panel .sov-heading img{width:18px;height:18px;image-rendering:pixelated}
.sov-subheading{margin:10px 0 3px;color:var(--muted);font-size:12px;font-weight:600;
  text-transform:uppercase;letter-spacing:.06em}
.sov-f>.sov-uses{flex:none;display:inline-flex;gap:3px;margin-left:auto;cursor:help}
.sov-panel .sov-uses img{width:12px;height:12px;image-rendering:pixelated}
.sov-panel [data-upkeep-row] input[type=number]{width:52px}
.sov-panel .sov-has>label{color:var(--text-strong);font-weight:600}
.sov-panel .sov-by{color:var(--muted);font-size:12px}
.sov-craft-pick{display:flex;align-items:center;gap:6px}
.sov-panel .sov-f>.sov-craft-pick{flex:none}
.sov-craft-pick>label{cursor:pointer}
.sov-panel [data-craft-row] select{padding:1px 3px}
.sov-panel [data-craft-row]>.sov-uses{align-items:center;gap:2px;color:var(--text-2);font-size:12px;white-space:nowrap}
.sov-panel [data-craft-row]>.sov-uses img:not(:first-child){margin-left:4px}
.sov-f[data-key="gnomeBrew"]{padding-left:14px}
.sov-panel .sov-craft-keep :is(th,td):not(:first-child){text-align:right}
.sov-panel .sov-craft-keep td:last-child{color:var(--text-strong);font-weight:700}
/* The size of the box it stands in for, dashed as it cannot be typed in. */
.sov-panel .sov-auto-keep{display:inline-block;box-sizing:border-box;width:58px;padding:2px 5px;
  border:1px dashed var(--line2);border-radius:4px;color:var(--accent-text);text-align:right;cursor:help}
.sov-terrains{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}
/* Plains alone, then each Small beside its Large. */
.sov-terrains>:nth-child(2){grid-column:1}

/* Framed in red even when empty, as a warning that a reading here overrides
   the settings above. */
.sov-panel fieldset.sov-override{border:1px solid var(--bad-line);border-radius:6px;background:var(--bad-soft);
  margin:6px 0 2px;padding:2px 8px 6px}
.sov-panel fieldset.sov-override.sov-override-on{border-color:var(--bad)}
.sov-panel .sov-override>legend{padding:0 4px;color:var(--bad);font-weight:600;font-size:12px}

.sov-form-foot{display:flex;align-items:center;gap:8px;margin:10px 0 0}

.sov-hint{color:var(--muted);font-size:12px;margin:3px 0}
.sov-note{color:var(--text-2);font-size:12px;margin:3px 0}
.sov-warn{color:var(--bad);font-weight:bold;font-size:12px;margin:3px 0}
.sov-flag{color:var(--flag)}
.sov-legend{color:var(--muted);font-size:12px;margin:3px 0}
.sov-meta{display:flex;align-items:center;gap:6px;margin:0 0 4px;color:var(--text-2);font-size:12px}
.sov-meta .sov-glyph{color:var(--muted)}

.sov-panel table{width:100%;border-collapse:collapse}
.sov-panel th,.sov-panel td{padding:3px 4px;border-bottom:1px solid var(--line-soft);text-align:right}
.sov-panel th{font-size:12px;font-weight:600;color:var(--muted);border-bottom-color:var(--line2)}
.sov-panel th:first-child,.sov-panel td:first-child{text-align:left}
.sov-panel .sov-results td{font-size:13px;font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-dash{color:var(--faint)}
.sov-panel .sov-results th img{width:14px;height:14px;vertical-align:-3px;image-rendering:pixelated}
.sov-panel .sov-results td.sov-at{text-align:left;white-space:nowrap}
.sov-row{cursor:pointer}
.sov-row:hover>td{background:var(--row-hover)}
.sov-selected>td,.sov-selected:hover>td{background:var(--selected)}
.sov-panel td.sov-tax-cell,.sov-panel td.sov-mil-cell{white-space:nowrap}
.sov-panel .sov-tax-cell b{font-size:13px;color:var(--text-strong)}
.sov-panel th{white-space:nowrap}
.sov-panel .sov-mil-v{font-size:13px;color:var(--mil)}
.sov-panel .sov-pill img{width:11px;height:11px;margin-right:3px;vertical-align:-2px;image-rendering:pixelated}
.sov-panel .sov-tax-cell img{width:12px;height:12px;margin-left:4px;vertical-align:-2px;
  image-rendering:pixelated}
.sov-panel .sov-cap{margin-left:4px;font-size:11px;color:var(--muted)}
/* Styled like the numbered markers on the World Map. */
.sov-rank{display:inline-block;box-sizing:border-box;min-width:18px;height:18px;margin-right:6px;
  border-radius:9px;text-align:center;font-size:11px;line-height:16px;font-weight:700;color:var(--faint)}
.sov-rank.sov-rank-top{border:2px solid var(--map-ring);background:var(--map-disc);color:var(--map-text);
  line-height:14px}
.sov-pill{display:inline-block;margin:1px 0 1px 2px;padding:0 6px;border-radius:8px;font-size:11px;
  line-height:15px;white-space:nowrap;background:var(--raised);color:var(--text-2);cursor:help}
.sov-pill.sov-pill-warn{background:var(--warn-soft);color:var(--warn-text)}
.sov-pill.sov-pill-bad{background:var(--bad-soft);color:var(--bad)}
.sov-panel tr.sov-detail>td{background:var(--detail);padding:8px;border-bottom:2px solid var(--line2);
  text-align:left}
.sov-detail-actions{margin:0 0 6px}
.sov-panel .sov-detail-actions button{padding:4px 9px}

.sov-xy{display:flex;align-items:center;gap:4px}
.sov-panel .sov-xy input{width:58px;text-align:right}
.sov-panel .sov-xy button{padding:3px 8px;white-space:nowrap}
.sov-xy .sov-or{color:var(--faint);font-size:12px}
.sov-no-map .sov-map-only{display:none}
.sov-panel a.sov-map-centre{color:var(--link);text-decoration:underline}

.sov-result-h{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:10px 0 4px;
  padding-top:10px;border-top:1px solid var(--line)}
.sov-panel .sov-xy-big{margin-right:4px;font:700 22px/1.2 var(--font-heading);color:var(--text-strong)}

.sov-tax{display:flex;align-items:center;gap:8px;margin:2px 0 6px;padding:6px 8px;
  background:var(--card);border-radius:6px;--thumb-edge:var(--accent);--thumb-fill:var(--thumb)}
.sov-panel .sov-tax-loss{--thumb-edge:var(--bad);--thumb-fill:var(--bad)}
.sov-panel .sov-tax-label{font-weight:600}
/* The track is drawn by taxTrack, whose stops are inset by half of --thumb. */
.sov-panel .sov-tax input.sov-tax-range{--thumb:14px;
  -webkit-appearance:none;appearance:none;flex:1;min-width:0;height:6px;margin:0;
  border-radius:3px;background:var(--track)}
.sov-panel .sov-tax-range::-moz-range-track{background:transparent}
.sov-panel .sov-tax-range::-webkit-slider-thumb{-webkit-appearance:none;box-sizing:border-box;
  width:var(--thumb);height:var(--thumb);border:2px solid var(--thumb-edge);border-radius:50%;
  background:var(--thumb-fill);cursor:pointer}
.sov-panel .sov-tax-range::-moz-range-thumb{box-sizing:border-box;width:var(--thumb);height:var(--thumb);
  border:2px solid var(--thumb-edge);border-radius:50%;background:var(--thumb-fill);cursor:pointer}
.sov-panel .sov-tax output{min-width:42px;text-align:right;font:700 18px/1.4 var(--font);
  color:var(--accent-text);font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-tax-loss output{color:var(--bad)}
.sov-short{display:flex;flex-wrap:wrap;gap:4px 12px;margin:0 0 6px}
.sov-short span{font-variant-numeric:tabular-nums lining-nums}
.sov-panel table.sov-balance{margin:4px 0}
.sov-panel .sov-balance th,.sov-panel .sov-balance td{padding:3px 3px}
.sov-panel .sov-balance td{font-size:13px;font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-balance td.sov-use{width:46%;text-align:left}
.sov-panel .sov-balance .sov-use-txt{display:block;font-size:11px;color:var(--faint);line-height:1.2}
.sov-bar{position:relative;height:6px;margin-top:2px;border-radius:3px;background:var(--bar-track);overflow:hidden}
.sov-bar>i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--bar)}
.sov-bar.sov-bar-full>i{background:var(--bar-full)}
.sov-bar.sov-bar-over>i{background:var(--bad)}
.sov-mil{margin:6px 0;padding:5px 8px;background:var(--mil-soft);border:1px solid var(--mil-soft-line);border-radius:4px}
.sov-panel .sov-mil .sov-mil-bonus{font:700 17px/1.4 var(--font);color:var(--mil);
  font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-mil .sov-mil-what{color:var(--mil)}
.sov-mil .sov-hint{display:block;margin:1px 0 0}

/* The claim grid. Selectors are qualified to outrank the panel's own table and
   td rules. */
.sov-grid-wrap{overflow-x:auto;margin:6px 0}
.sov-panel table.sov-grid{width:auto;border-collapse:separate;border-spacing:2px}
.sov-panel .sov-grid th{padding:0 2px;border:0;text-align:center;font-size:11px;font-weight:400;
  color:var(--faint);font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-grid td{width:46px;height:38px;padding:1px;border:1px solid var(--cell-line);
  border-radius:3px;text-align:center;vertical-align:middle;background:var(--cell)}
.sov-grid img{width:12px;height:12px;vertical-align:-2px;image-rendering:pixelated}
.sov-lv{display:block;font-size:13px;font-weight:700;letter-spacing:.5px;color:var(--cell-lv)}
.sov-cv{display:block;font-size:12px;font-variant-numeric:tabular-nums lining-nums}
.sov-panel .sov-grid .sov-cell-town{background:var(--town-cell);border-color:var(--town-cell-line)}
.sov-grid .sov-cell-town .sov-lv{color:var(--town-cell-text)}
.sov-panel .sov-grid .sov-cell-food{background:var(--food-cell);border-color:var(--food-cell-line)}
.sov-grid .sov-cell-food .sov-lv{color:var(--food-cell-text)}
.sov-panel .sov-grid .sov-cell-mil{background:var(--mil-soft);border-color:var(--mil-line)}
.sov-grid .sov-cell-mil .sov-lv{color:var(--mil)}
.sov-grid .sov-cell-free .sov-cv{color:var(--cell-free)}
.sov-panel .sov-grid .sov-cell-water{background:var(--water-cell);border-color:var(--water-cell-line)}
.sov-panel .sov-grid .sov-cell-kept{background:var(--kept-cell);border-color:var(--kept-cell-line);
  border-style:dashed}
.sov-grid .sov-cell-kept .sov-lv{color:var(--kept-cell-text)}
.sov-grid .sov-cell-kept .sov-cv{color:var(--kept-cell-sub)}
.sov-panel .sov-grid .sov-cell-out{background:var(--out-cell);border-color:var(--out-cell-line)}
.sov-grid .sov-cell-out .sov-x{color:var(--bad)}
.sov-panel .sov-grid .sov-cell-none{background:var(--none-cell);border-color:var(--none-cell-line)}
.sov-grid .sov-cell-none .sov-x{color:var(--none-x)}
.sov-x{display:block;font-size:13px;line-height:1.3}
.sov-grid .sov-pick{cursor:pointer}
.sov-grid .sov-pick:hover{outline:1px solid var(--focus)}
.sov-panel .sov-row:focus-visible,.sov-grid .sov-pick:focus-visible{outline:2px solid var(--focus);outline-offset:-2px}
.sov-panel :is(button,a,summary,input[type=range]):focus-visible{outline:2px solid var(--focus);outline-offset:1px}
.sov-keys{display:flex;flex-wrap:wrap;gap:3px 10px;margin:2px 0}
.sov-keys>span{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--text-2)}
.sov-sw{display:inline-block;box-sizing:border-box;width:11px;height:11px;border:1px solid;
  border-radius:2px;font-size:9px;line-height:9px;text-align:center}
.sov-sw.sov-sw-food{background:var(--food-cell);border-color:var(--food-cell-line)}
.sov-sw.sov-sw-mil{background:var(--mil-soft);border-color:var(--mil-line)}
.sov-sw.sov-sw-kept{background:var(--kept-cell);border-color:var(--kept-cell-line);border-style:dashed}
.sov-sw.sov-sw-free{background:var(--cell);border-color:var(--line2)}
.sov-sw.sov-sw-out{background:var(--out-cell);border-color:var(--out-cell-line);color:var(--bad)}
.sov-seg{display:flex;margin:0 0 8px;border:1px solid var(--line2);border-radius:4px;overflow:hidden}
.sov-panel .sov-seg button{flex:1;justify-content:center;border-radius:0;background:transparent;
  color:var(--muted);font-weight:normal}
.sov-panel .sov-seg button.on{background:var(--accent);color:var(--on-accent);font-weight:600}
.sov-swatch{display:inline-block;flex:none;width:9px;height:9px;border-radius:2px;margin-right:5px}
.sov-together-row{display:grid;grid-template-columns:28px 14px minmax(0,1fr) 104px 44px 64px 20px;
  align-items:center;gap:4px;min-height:24px}
.sov-together-row>label{cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sov-together-head{min-height:0;font-size:12px;font-weight:600;color:var(--muted)}
.sov-together-head>span[title]{cursor:help}
.sov-together-keep{grid-column:span 2}
.sov-together-unit{font-size:11px;line-height:1.15;color:var(--muted)}
.sov-panel .sov-together-row input[type=number]{width:44px;text-align:right;
  -moz-appearance:textfield;appearance:textfield}
.sov-panel .sov-together-row input[type=number]::-webkit-inner-spin-button,
.sov-panel .sov-together-row input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
.sov-together-default{color:var(--muted)}
.sov-together-default+.sov-together-row:not(.sov-together-default){margin-top:4px;padding-top:4px;
  border-top:1px solid var(--line2)}
.sov-together-blank{grid-column:1/4}
.sov-together-blank[title]{cursor:help}
.sov-panel .sov-together-row select{width:104px}
.sov-panel .sov-together-drop{padding:0 5px}
.sov-panel table.sov-together-table{width:100%;border-collapse:collapse;margin:2px 0 4px}
.sov-panel .sov-together-table th{padding:2px 4px 4px;border-bottom:1px solid var(--line2);
  font-size:12px;font-weight:600;color:var(--muted);text-align:right;cursor:help}
.sov-panel .sov-together-table td{padding:3px 4px;border-bottom:1px solid var(--line-soft);text-align:right}
.sov-panel .sov-together-table th:first-child,.sov-panel .sov-together-table td:first-child{text-align:left}
.sov-together-plan{margin:0 0 6px;background:var(--card);border:1px solid var(--line);border-radius:6px}
.sov-together-plan>summary{display:flex;align-items:center;gap:4px;padding:6px 9px;cursor:pointer}
.sov-together-plan>.sov-plan-block{padding:0 9px 6px}

/* Several Towns while it plans. It fades in late, so a quick plan shows no flash. */
.sov-planning{margin:8px 0;padding:10px 12px;border:1px solid var(--line2);border-radius:6px;
  background:var(--card);animation:sov-appear .25s .15s both}
.sov-planning-h{display:flex;align-items:center;justify-content:space-between;gap:8px}
.sov-panel .sov-planning-h button{padding:3px 8px;font-size:12px}
.sov-planning-tiles{display:flex;flex-wrap:wrap;gap:3px;min-height:12px;margin:10px 0}
.sov-planning-tiles i{width:12px;height:12px;border-radius:3px;transition:background .3s}
.sov-planning-bar{height:4px;border-radius:2px;background:var(--bar-track);overflow:hidden}
.sov-planning-bar::after{content:'';display:block;width:35%;height:100%;border-radius:2px;
  background:var(--accent);animation:sov-sweep 1.4s ease-in-out infinite}
.sov-panel .sov-planning-text{margin:8px 0 0}
.sov-spinner{width:12px;height:12px;box-sizing:border-box;border:2px solid currentColor;
  border-top-color:transparent;border-radius:50%;animation:sov-spin .8s linear infinite}
@keyframes sov-appear{from{opacity:0}}
@keyframes sov-spin{to{transform:rotate(1turn)}}
@keyframes sov-sweep{from{transform:translateX(-100%)}to{transform:translateX(290%)}}
@media (prefers-reduced-motion:reduce){
  .sov-spinner{animation:none}
  .sov-planning-bar::after{width:100%;animation:none;opacity:.5}
}
/* !important, as any display rule above beats the browser's own [hidden]. */
[hidden]{display:none!important}
`;

  // src/ui/fonts/source-sans-3.woff2
  var source_sans_3_default = "data:font/woff2;base64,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";

  // src/ui/fonts/alegreya-sans-400.woff2
  var alegreya_sans_400_default = "data:font/woff2;base64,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";

  // src/ui/fonts/alegreya-sans-700.woff2
  var alegreya_sans_700_default = "data:font/woff2;base64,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";

  // src/ui/fonts/alegreya-sc-700.woff2
  var alegreya_sc_700_default = "data:font/woff2;base64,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";

  // src/ui/fonts/almendra-sc-400.woff2
  var almendra_sc_400_default = "data:font/woff2;base64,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";

  // src/ui/fonts.js
  var face = (family, weight, url) => `@font-face{font-family:'${family}';font-weight:${weight};font-display:swap;src:url(${url}) format('woff2')}`;
  var FONT_FACES = [
    face("Source Sans 3", "400 700", source_sans_3_default),
    face("Alegreya Sans", 400, alegreya_sans_400_default),
    face("Alegreya Sans", 700, alegreya_sans_700_default),
    face("Alegreya SC", 700, alegreya_sc_700_default),
    face("Almendra SC", 400, almendra_sc_400_default)
  ].join("\n");

  // src/ui/layout.js
  var PANEL_POSITION_KEY = "illyriad-sov-scanner.panel-position";
  var PANEL_COLLAPSED_KEY = "illyriad-sov-scanner.panel-collapsed";
  var OPEN_SECTIONS_KEY = "illyriad-sov-scanner.open-sections";
  function clampPanelPosition(x, y, panelWidth, panelHeight, viewportWidth, viewportHeight) {
    const maxX = Math.max(0, viewportWidth - panelWidth);
    const maxY = Math.max(0, viewportHeight - panelHeight);
    return {
      x: Math.min(maxX, Math.max(0, Number.isFinite(x) ? x : 0)),
      y: Math.min(maxY, Math.max(0, Number.isFinite(y) ? y : 0))
    };
  }
  function loadPanelPosition() {
    try {
      const raw = globalThis.localStorage?.getItem(PANEL_POSITION_KEY);
      if (!raw) return null;
      const position = JSON.parse(raw);
      return Number.isFinite(position?.x) && Number.isFinite(position?.y) ? position : null;
    } catch {
      return null;
    }
  }
  function savePanelPosition(position) {
    try {
      globalThis.localStorage?.setItem(PANEL_POSITION_KEY, JSON.stringify(position));
    } catch {
    }
  }
  function loadOpenSections() {
    try {
      const names = JSON.parse(globalThis.localStorage?.getItem(OPEN_SECTIONS_KEY) ?? "[]");
      return Array.isArray(names) ? names : [];
    } catch {
      return [];
    }
  }
  function saveOpenSections(names) {
    try {
      globalThis.localStorage?.setItem(OPEN_SECTIONS_KEY, JSON.stringify(names));
    } catch {
    }
  }
  function loadPanelCollapsed() {
    try {
      return globalThis.localStorage?.getItem(PANEL_COLLAPSED_KEY) === "1";
    } catch {
      return false;
    }
  }
  function savePanelCollapsed(collapsed) {
    try {
      globalThis.localStorage?.setItem(PANEL_COLLAPSED_KEY, collapsed ? "1" : "0");
    } catch {
    }
  }
  function installDrag(root, header) {
    let anchor = loadPanelPosition();
    let dragged = false;
    let dragPointerId = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    function positionPanel(x, y) {
      const viewportHeight = window.innerHeight;
      if (root.classList.contains("sov-collapsed")) {
        root.style.maxHeight = "";
      } else {
        const minVisible = header.offsetHeight || 34;
        const top = Math.min(
          Math.max(0, Number.isFinite(y) ? y : 0),
          Math.max(0, viewportHeight - minVisible)
        );
        root.style.maxHeight = `${viewportHeight - top}px`;
      }
      const position = clampPanelPosition(
        x,
        y,
        root.offsetWidth,
        root.offsetHeight,
        window.innerWidth,
        viewportHeight
      );
      root.style.left = `${position.x}px`;
      root.style.top = `${position.y}px`;
      root.style.right = "auto";
    }
    function placeAtAnchor() {
      if (anchor) positionPanel(anchor.x, anchor.y);
    }
    header.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".sov-about,.sov-gear,.sov-changelog") || e.button !== 0) return;
      const rect = root.getBoundingClientRect();
      dragPointerId = e.pointerId;
      dragOffsetX = e.clientX - rect.left;
      dragOffsetY = e.clientY - rect.top;
      dragged = false;
      header.setPointerCapture?.(e.pointerId);
    });
    header.addEventListener("pointermove", (e) => {
      if (e.pointerId !== dragPointerId) return;
      const rect = root.getBoundingClientRect();
      if (!dragged && Math.hypot(
        e.clientX - (rect.left + dragOffsetX),
        e.clientY - (rect.top + dragOffsetY)
      ) < 3) return;
      dragged = true;
      root.classList.add("sov-dragging");
      e.preventDefault();
      positionPanel(e.clientX - dragOffsetX, e.clientY - dragOffsetY);
    });
    function finishDrag(e) {
      if (e.pointerId !== dragPointerId) return;
      if (dragged) {
        const rect = root.getBoundingClientRect();
        anchor = { x: rect.left, y: rect.top };
        savePanelPosition(anchor);
      }
      root.classList.remove("sov-dragging");
      dragPointerId = null;
    }
    header.addEventListener("pointerup", finishDrag);
    header.addEventListener("pointercancel", finishDrag);
    window.addEventListener("resize", placeAtAnchor);
    return {
      placeAtAnchor,
      takeDrag() {
        const was = dragged;
        dragged = false;
        return was;
      }
    };
  }

  // src/ui/tooltips.js
  function tipPosition(rect, size, view, gap = 6) {
    const centred = rect.left + rect.width / 2 - size.width / 2;
    const left = Math.max(gap, Math.min(centred, view.width - size.width - gap));
    const below = rect.bottom + gap;
    const top = below + size.height + gap <= view.height ? below : Math.max(gap, rect.top - gap - size.height);
    return { left, top };
  }
  var TIP_DELAY_MS = 250;
  var innerTarget = (e) => e.composedPath()[0];
  function installTooltips(shadow) {
    const box = document.createElement("div");
    box.className = "sov-tip";
    box.setAttribute("role", "tooltip");
    box.hidden = true;
    shadow.appendChild(box);
    let shownFor = null;
    let timer = 0;
    const hide = () => {
      clearTimeout(timer);
      shownFor = null;
      box.hidden = true;
    };
    const show = (el) => {
      shownFor = el;
      box.textContent = el.dataset.sovTip;
      box.classList.toggle("sov-tip-multi", box.textContent.includes("\n"));
      box.hidden = false;
      const { left, top } = tipPosition(
        el.getBoundingClientRect(),
        { width: box.offsetWidth, height: box.offsetHeight },
        { width: window.innerWidth, height: window.innerHeight }
      );
      box.style.left = `${left}px`;
      box.style.top = `${top}px`;
    };
    document.addEventListener("pointerover", (e) => {
      const el = innerTarget(e).closest?.(".sov-panel [title], .sov-menu [title], [data-sov-tip]");
      if (!el) {
        hide();
        return;
      }
      if (el === shownFor) return;
      if (el.hasAttribute("title")) {
        el.dataset.sovTip = el.title;
        el.setAttribute("aria-description", el.title);
        el.removeAttribute("title");
      }
      clearTimeout(timer);
      if (shownFor) show(el);
      else timer = setTimeout(() => show(el), TIP_DELAY_MS);
    });
    document.addEventListener("pointerout", (e) => {
      if (!e.relatedTarget) hide();
    });
    for (const type of ["pointerdown", "keydown", "wheel"]) {
      document.addEventListener(type, hide, true);
    }
    for (const target of [document, shadow]) target.addEventListener("scroll", hide, true);
  }

  // src/game-icons.js
  var PNG = "data:image/png;base64,";
  var ICONS = {
    wood: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAACFElEQVR4Xu3TT0hUURTH8TfmWFSDzNDMq5waQbAWak3qSBKljWHUGIhaKIabEGZsIaYmObgZBAuNXBQEE4YWsxIiNy+wFhpofzBX7Wwl4qqIgXZ6PL+L5zJPKypctvhyuYv7OecxahDRjvYftLeydIc2+3fwcW8BIY8ry+Bo824bgDt6+uTh78HB7tq2tkge3eu7tA5IwNWVpV0A5f5H4NlTbgeA8uLD1N5yRjBdKJh/bSuYmkj+GrzfFbbqqvIVlLvPUOfHyRuEjePRkB5wsepYsuh4IAiwp6djO/jgVk0jR9cjgTQe41G0uUQDfp+TKoOmDNAbd7SUWqUh/7nFD3dzuWzOwSlwilOAz51NFSdMAizAlXAhMD0AQ/tiYQ3jR/r0fugVY1kCfmu6cKhbfc5pr+0xwJH+OkAyQOMVJ33AVPOzifTsm4HvDOcA1MjNqwFAGjQ9Tsrz5tgG4Gy9fIRqK730bDz2lbf6khqPyaarAJeBul3ORUCSPK6vPqhBv7kXn6w/9fNCr2puJqG3BZgAKPncu0cFOF9+gNobjuoB1WUehXv2O+jlZJdGeENsh4YBDmSC8reIU5IBkvWik2am4wp79zaxjpM/PcWnARDFuEcZ4E8H+M09VFTgsm322uqPMzYKjDcU0B4DBgO4JzMGrMm2z8eiPwAyEAEkyX8KHv9VAHgrJ07e0rCmbuOOFLijbQAdponiH+6yGAAAAABJRU5ErkJggg==",
    clay: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAEaklEQVR4XqzOz0tUURjH4e977jn3znWcMWfUQAWNARMlSt2ILYLoxzYiCCKCMNy4adnCCFr0B0QEEUGt2rRw3yIocNOi0tBIUcqZ0XGU7ozO3HvuPfec7qZoEHe98Nk+75eMMfifRw+vTB0JaBXhwdysDeBMUiFpy2gNYuw9AI2wgQ8fF1Hf/Alu2wAAfhR2/95MDsB8UiZpNAkJJrSOsbmyVA0Df39oYlJOTpx+/vVg/dnY5esOgMahhQlExpgnAKaJ6M9TS6kIpdVvCBoHyOa60N0/YCzOSZtYq4Yn1f6WlTo+fPHQwgTjcaxn/ECSY9Ga1DjplUvwyt9RKW7h3LWb2KvuIPB9Ygm3vbG6u770OR9KaTmphSl6fPt8C/hlsThS6GSfMizW3BAX2uJgwJv1ALfGOqDCCHsqgi8VuvLt6OuwDTFQT1c7vHpQ4U9fLreAl852vnAQ2m1GGMUMWQBM0k7NQ6ki0J3iUEzDERZK2zWMFE6YlE3IpW14Nb+T7RqJf2sGUWGh2EDKVeSmAEqSrkE+I1CVMboHssi0CdiCkHE5bNth+Q4XBoQ4NoK/ezXdsnDu0WtnvMeFjiyUQwt96RiCBGSowAlQkYawCGEINMMYwuYAMfKaGsJxKjwOVAvoS12dX65mZyd60dseQ8UGv6SC50coNyW0YCAiMEbgSWlhUNwJsVauo8eNR+lU/+BfbHFzAzfGh9+u/KhcUDqCLdIIlQYgQQRkUhwGBJcDg7ksyvUmlDEY6j2Gu3euwqr/rqpsWqKKwgD8nHOPd+bO1x1ThwzRKClrY7mIqBZGrdq0MWgT0Y9oGbXsH7TxDwTupCCQNmVIhIqFpBGTluPHfOrcuXPvzL3nNAVC7Z7Vw8v78PL+mFcXxlwAXr5fZfbZXbHn69mbZ9O3T7s2m5U2SekQRg4fdg+xlUU+ncK2bcYKkjtXCvTnHIbPTHCy4PLtZ3BDLS1WefJ0KgN4gDyTjx+7tiLvKK6NZFBWjnw+ZrHkMT7s8nB6hO1Si063Q63iMXwig+2XqG7scFStJ2VP5gBve9PVjGFl+8BzkkpiEFj2ELE5pNZsI4QgZSs2NivU6k0qdZ/gTyhLIIUBIXtRbEcCs8AU0C8EE2M5tduJDJawaTuK5Xo/oUr1ZGmchM3cWotsPk0cazDQiWN6SBSD3wqQwC3AAgDU6GC6gxH4fozbw6vnJc1YEGv+rmHm+iBuNkkqoYi0IZuykRL2qh0SmSwKSP97yk5CNapeyD5tvqyGZnzAFjuHAX5Yp9XK0yhXWdcGYzRCQKx1jw3FA48jv6sVII5lQLTw1X8xOWjuh5EWGaHFfj0CbbCkZO5TkalTGUZdmz5LAbC25bGwVmSr3CKK9DsJXAaeAzuAmnkw+SpKJleaXVM2QphAyHC7GTU6MWWDKC6XvKOlX61miAq+Ryp+/blMI+hGUvJoaMCZ/u8F9Er3HTMggRgwgC6+WTXzm3UA7l0cIIg0G6HKXTpXUB/XdwMgAPRv7WwOEcvP1YYAAAAASUVORK5CYII=",
    iron: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAACUUlEQVR4Xq2SO2iTYRSG/2CLODgUHEQcpFpJrEmUguBlclAESRVbc782TWL+JmlKpEWUWqt0cBFxKcUhCCooiJcOVYJFqItLoYKIoOCNFlEQdc3rOQcPfJpY8DI8JN/7c57z53tjAfivSHDm0K6m1GamWcCfq4lVfyFU0V3H3IPb7bP37zyszdz79GHxHZiAbx9IDOMsPJmbZSRToYrWEdeIz0SdwOtXL8xBUyRyXXDrxlVcODssQpUNEN8eP6rh2dN5LL1/oyJ9I/NswqKfhReTe61y5dh4PuGvRw4fQKznILxbOpCZGkMq4EOoez+CxFbnRoSr4ypWVMbPPorQ6VhrdVaLsNNB2H1BFPrDcLs2gbNyJoISZfl4L/bs2PY7Iee8sEWEa6w2EVbycQwXUrCTfn74QxhGxU7ATgXQ5XGJsExnhYQq41KWRLhQrYjQQH9e08xEZVqMCOcnB1lo0TYW/SlajCBC9/oNIjTv5+XzBdno9boULkRzs3GzFIjw6G6vNX0pChXq3Sh6n8FkD2fLldImwstj3SBUqFLBFKbPH0fOjjUIjVLeypsZwmaosIHw5KmGUliospHlCnDTH93jccpdetxOzU2ZYE2N+hYJ2TiYj0sZN69f4UEWmWU0FKTlaCmECL+o8HQlh2JfEEPZCIrZqJYBuz+EXMIvwzu73JIVMhEtRWXwdm4W4VcVcgkTJ4rIxHrluwrPjQzgZCmN0aEsD0lWykVRSodUyDljsbCDmODgH7FECECggOWtBiuJFmIF4dABkyPb21t/zb4DoYVnQN+VdjQAAAAASUVORK5CYII=",
    stone: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAB00lEQVR4Xq3Sv0tyURjA8es17F6jXjLrRapbYkoO9lPIBLHBoMbeKRcHx6ApLOMdgmjRG84OLa+T/0JIS0iLLa6RtPQPtPVOT89z4DmcvBcxavhyOFzOh/PjagDwow0EVlcSerfb7WGg9C3Qh90zpjQ82L8YQVG5fCwrFovj2HCg3zTADa3X63B5ec5g6SvgGwG1Wo0ihEGJNhoNgtUcIGMjWIeP2AdyBFJDgR7sTgUpAo1Rn2gns00YN9QOn/t3GIsuQbPZlBUKBdB1XdZut0cwBiWmt1qtVxzVVxWg329CtVqVYCQSYZwj1MQ+gV7svxtoGqMESnQ3l4NKpcJXosIOEHCXDpDmjNEYi0YJZEzitm0vOEBGGaRFvybG1R3SvTGiJv5ZFTQYpA+BQAAsy4Lw4gLMhaYhPB8SY3zJgjG/6ZoE/139mcX2GFR389jpyIJTkzznCOI5nUhgF9gDBgyelk4oRikx1zSNjkYLZSsJed8SfMLADeRHoAjM5w8FeG3bfG8E0sgJ8C8GHINqjP6eCTI0EDzDbgeBfGS6L/oeX45BKrUlHyObzYpxcy0hQO4IO8V6hLiV2QjvI0jIO/aCO9JuLg6MbHrdSCaT3vSq5fkA0AumcNkRmm0AAAAASUVORK5CYII=",
    gold: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAE8klEQVR4XmXTaVBTVxyH4VMcREggGJYYSMISSEISwipVjIoJiwuoiKAomCqLYsARQS1DBKs2ihWndSuLVQvOyNTWKp3pVJ22Y9UK1qptFW0RtK2tioCAgiDe++tJBlMcP7wz98OZZ/5nuQQA+blhDWmuLyAPLheRjmvF5IeafDLYXkJePFhHmIclpPMXfzBPtYuZnll5bNey5ejK0uLxu0K2azGxdPH9ENK8W2O13gAfXSkiP9UX2b0cFDkP9U2pYHr1TX+efBtAnzX6bY3p0/2Bp7PLO1uUcrrWjvYm+G9TEem9W0LOVS+zP1blkT30zJ9hnsvA9i9Az9W5eAVTwIozg/4YeCzp7GwJinkDbKrLJ51XSwhQRn48lUTSdZ7nL+4XouVSMtgXHwLD+wHWAMv2wUjB9IZj+H4w7nw2AT2/FmS+Bt5q3EhavzZZxh77pCOyEkzxEWOa4O6ZUm+sinXB54eN+K7RhE8PrMSJg554ck2N7nPhGPwiGm17ZGg/EV/wGrivYBKpLdbarVsoTLvQ6Nf/961I3L6eA3OWEClhjjAmeSErQQBve4LZCh5ubqfIARW6j2nQVObReKXCT31zr+p/cLXOhRTE0hL4FbuW8LAj1wf7KlKwZUMctApXLIsXoyhdgTDROGRqXXG/KhA3KqRoOxzaYLllOh3n1cVYwaQwZzI33JlsSnE/+pFBgHemcJAY6Y6lCXJo5TxMU3ARp3FDmHgcpit5KM9Qo8EswGB3zj12uLTt2cOQgxRzsIE6JcdaZaZn4Y4lHi1pUc6YF8Vn06YK2KkyDib6OtG4mKVxwfelUlyqDUBvjxOAQrAvq9F+embvg4upk21gfDCXxKm5hE4XWZnhaUxQc8+unClkTJlyVq/iIcqPgxkKF1x4T4rbR/wxPMADw+bgxe+VGDg5ETcrpej5bXWcDTy4eR4py5pkAa2ZFnhItqZ5VuTFufeFi+0RIXFEQqgbkqMFiPRxgEbsgBy9G86b5eg9HobW6kC0NoRmUtDOClZvSiI1ZXNt4F9ny98K9bYfo1c53dIGONLtOkIr4yE6wAXTAjlIjnRF4Rx37MwOQG1uEAZa3cEMaaopyLeBNBvYXL9y7Ip4X3mwcMyNMyZfJIVyERPkjNkRbpgT4ozcWA+sXxQIc3YQru0OB9vtheF+VR0FuTbQVvl8snNVJJkfwfvWMJWHunwv5OldYYgTY9W8AISLHCBzt0dhvAs66tRorwpBf6v6+sPmwMW2M6SQHc2HZvi4NHHryb2G7HSdtOXKdl9kTxuP6TIn5Cb5ITdRihCvsVCJONi4UAJzjhJ7VgTgzqEoC2Y3GvSmHaexNBzZtgAZOgkOLBdgR7oAC6MnoCBVjsQoT8xUc+jUEuxdE4z1qUG4fMib/sv6PIo5jAaTaRipq96cejp5srBjcwofuTo+EiP41kuJkDjAEOOBL8vU2LxcgWP5GuAfEX3gwYcpJhsNGmmDtCHaI/qMvtleMOP82lmez6f4O2KpXsIuihGxxng3tjZPwl7+IAi7Vyjw1ScKsIz4zGC3eBfF+KNBf1ot7b4FrDJZt31vm1HfNknKtZ7fGrrlCPE4zAkfj5pCFUwZShwtDzw13C+ynJ8zjYwGLbnSfEdwDW3toS3zq3YVxpr3bEiYXrhIoZzo46iMC+ErizODlatTVcqaLMX4EcjWfzSxPIPprI33AAAAAElFTkSuQmCC",
    food: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAErUlEQVR4XlSMXUhTYRyHf7Wx2bRNWw7ywjboC+kmwehm1IJRQnfixbrIC8EwRmAoQRe7XSM9EIJiOecUUbQiQQQHogh+QfuwJa6Bis2jbmvLw+ZZbDu8nfe9iO2Fh9+fB94HhBCGg3ODxO0GGT11A+4PjfJN9ud6lulSJ29MJkpvRthu3Z541pGZa1PJVMqgLMg+xjprk5tvqugdm7IS5oI28sVxRym7XGTsoUgdJey2LNHlZ9uEnzPPPzn7nMrzKHmjIwIHlSLhXwqtUzExGWE+cfgbt4w1BQAV/lD8QnLrG/NanfoBxL+ou3dRe1KQvGYjf640WLX9fVfzqnUcfDR6Ox0pQqerYEHD3ZtsSTKOp68t6ONOsOgJoN58DchJ+OzyJZKn1QupTF2xNJi9fMPcfdV0Hf4QjyHXV6iUBC+avdibD8M9EmDR9y9n8db7BEHfFuYH/ei1TwN/hPaWznd5CSClQexMcmdqTaW+xqDf2ft1+t8f7KYhihI8XBDHggK9Ng/z6vwZ1E2t948ffVyg4rBQi7Jgg60LG4tr6bUfQksWmtTyKs/8/lGObfSoCGujFpeMV5gXTY+bGxSBFbvFV+gfHqaKBf/VSX4hTa5xHP++893cnM39ac5CDQzH2rQ61CFbnrSGbWXuUAZlRp0DWhBE0IVddKCCgpSoi8O5iILWRWSlRVkklhyPJZpaVuryVOpmUrZ8nZvbXO7P2/MMV+2iD3z4vVcffs/7PAkUmIzITgm+LtRJ9co0cQSE3hef4HSHQOnrGoYmMwPWqu22MmuAMx1eL0T63zhkfZkQTGAsIEZj17RLKGItvqgI58+YaS3273ZVrA4V/bZ0XLs28gcCU93wSObwtoYHkEGjDH2DlNq9WsRJnQ2C4pr0M6PTTJTz+HG/qwpwTAGKFEAYQBzO4W9RLZLshyDLAYBhMY/Tuwg/YhCO4uS/HF+aI0Hjha0oLbgUm5/+n5l+N+SUYx5T9dpNiGS0OyMbU5cw977f8uKl+gQpZ8uzhHSWH7hHY7F5s75D9OxNaIepOo95rz0qbr3YCSRNZC8R1x8BwHw7cvu5CiQC3L7RsgyAXSji+cHxWYYe293dxitytQEIolmtthH3ULpFVrlqwiPXaPg3vi0KAX7Cx9H+FTTm9flR11DJXK4zghKVswySxVIv5w+SG4bO1ewdGnOfAsB0251h9tKJ3xcCmCQuIOqIe4g7B3s+anz+AIo3GOBqt+O/ERWKYEc4hQVSlJDlKAM0MqffBUXSkBsEjWx2H3PxuJUFkERsIpZgnqeNLdhWtgzcDIM45iI50tfrwb3qgWr5r6A8eGzILpBf5QD8Q7xKYzLitXhssPkJ6GZ5BjVUailuN/Xi9HEjrjW8RX9fGPmwk+8P2H2wA6xT0LHZjDFgJQOP5M/4ww4SHfgBGlOq1ai/bv8WKylTYmDYjThq3TqE2ZBx4uEATtyysLWtq5LcY52gR84E8BdxA1FLRH7aFI3FNj1WY8ad+89RsSMXdwdSQbHm+WIbS3W/gPJFXcyyfJAHEKUbSonNRBvxJNHV71HCYCnEmvJNaGh9/cg/JwojEVs8RmCSP7dFaIyIr/smFw1aipoHAAAAAElFTkSuQmCC",
    research: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAErUlEQVR4XpXTe0xTZxjH8d+hpy20ZSAXnYBcJSiKMOs2p5s4jEMUjWEbbmoVFXU3pmFzU7yMhbGFocKEwZBRdV5AcUEEtIIXFPCC3AIRBRXQFiZ0RS6WUlrOs40UwkhYss/fb7553jx5MFp43gJZiSqfoi+G09HCFDqXG+eOcdSXn5dgjIRA23+/L1Vmyh70VVBeayp9JV/BVV84HIpx1N04ufLW1WOym6V5oS2N111hwgJAVqxMrJ03ISS/6Upix/X9eHd2JFipNZNVU5BacilJSH39eq1ONyCxkNQQAzIX8F6/1tybSi+HTHBieDhyvns9gBYMS45a5nymNol2Fa8gAFiU5E7d+lbK/eNX+rn8a668q4CuNZ7gotJXcQCwO+0wl/egm1TKOmqoK6BLhSrN/t/yZcr6azIzALCfYIf7LRWwkLjgH1cimphHzxqRWZwOxoGYfGU6Yu8kMjOXzGB2pMaR7yvBjJ+dFt2sEaylHWqetNpYingJYDAE2T9udE6/tJGiSz8nmBSWHSWM8cnRA3Tw7B0623iWqnoqKa9GTi2qHnp7j4JT1l2UAcDQhBwRNgfKmZdcjRim6iZEHfpsJLo3JZPshD6YJL0PZ2c3HLsTDw/7efgio75zr79mfXfvi7KRpYCALxWL6OmTZvyUnEDSoCXos3WE2HshCpZGUv2jdmjQhxkeTXCw90JuXSYWTw9Dsrwd7/u1fhyweM0ZACgvTBMPBfkiAem1gK9xO6ZsdMepphPoa2qDWv8AA4NP4TTZF0GiMLww56O+9S48bfxQlUNo87qHN3ymVsDktXe2aoe+zDNjzFyMm0g8ywnyezvhbe6IcLc1kFrOxrxJweD1WKNInYnmF7XgGabBUD0bD7vayEek4Hp6+udglKFgi47mCn2DcfX5/r9jUnzqsRne1l6Y7GAJt4meENvoYSHm4V57FVw1/jhzu6gzaiHWB0mCwlLUSd/Vl2SJMSw3aSu7LyGmI/5xLS26/CpdVhdTN3WSov8IfasOpxh1GGX3ptKpdjkFXPajHVlaijocKYNJZcXxtZVX5c4wYVmBQCASetloButgLZyIQdaAWNUWmAmMYBgOLMNCxVVjplUwWIjhPb0DiuoBPUz4/fwc4oNGgnYOzlaCLgumXaOGuu05SvkVKGq+CcNgPwwDHCbbWmNATxjwmgJtFwfx1F60POvAsFlvfqDFKKzRYFAbe5s0AVZL7cueJOLk71lQdqlhsDAAfKDhcRegAiZtr8LMt5aB67IHT8gJMQ6z+SFRRjfesy1Vtc+xenk4HP0BO1crML6AvYctJnraQzxXAPNZEgROC+tMPFGybrVOqD+ZHjEFJrcVKSKMdiNrNxNxMLoxXdHMxTRk0KZby8nzFwuaf8qT5hQ5kX+ZD2Uoq7kNx2vXjZxhRKBLWsJHrgXZca6l5w85YqwrmTslIft2yHadPvdnWqWSO3Q/h8toPs1933CcDjxs1Ejj82W2gWvd8X/t+WazeMM2mcuqhOSVH2YXh86JjZO5rV4eCpOAUF92zZYFYownfrEdGyEVMfgPeUd2sRgjJ20be/fCAVHk1vdEcXHxIp1OJ/ohJtr1L6hfG9aIaew8AAAAAElFTkSuQmCC",
    swords: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAADH0lEQVR4Xq3RX2yTVRzG8e9pu/eta9nYSuuKrJEBYcP5h2iC1H+4mRFDvCEGRaOJjj8JJqKGmImJw0RFM80g0WDUYFSUiBdCBl6AimhwIbqJEJW4NXF09s+6ytrVtX3fnve4LbvoBd174yd5bp885/yEUor/k4synzzlptyp31Xs4Q3VwfCGGgp5i68+SO/QPY4DlHm0J1e5MGMKyk1MSX/vpzkaW6qIRrMcOSf3S4uDQLGz3bJfGApIyk3mVeMK2bb97Weu2RO+1fu4tI4MAEWAktO+kM5XA5RrvTGRsJbk2vVYiiuZ0A5gLXOCqW6uxkGZcf6eSwK0NKXRhcHU5eQaZSnMkrxtvX99E3OGLl2cyfyFfYdf4cQXB/j+0GLGDYWllOefZEaLp5KoWaycLuX4wPUs77qZVd1N8xeO/JVgZCRO/6DB8Z4iCmEaUilMAyHEdPAgBLFBP0bKnMn8f1ju3KDPmS6UDGnBuII7qnQTaQxhw8FVPPiQu2nSyBd3764aPNNfnf/5Qh2PvPyrO9Rx/ny85kxh/2sXG06e2Gd/Zc1dQ3v4oyYgsm2nj51Pxxo+PybUOy/q7HrLFJP/Srp2BfSWVXq8YKqw4mg/7Ku88LODb7g7t4xGentSNPidy5UiM+Fd88eTewyuu73zN8BIjhmPvffuONu2j57dunX0HrsnF3w1ohfpbd+4KRoRgoUZTW/Q6oO03NL6PqB/+PHEoeE/iysWuMWbehUDtkdJZ9Vz6WyaOVhKaIua7yPcujr7JbNITljDpuT5Ckep7Ka7mwGmBwbw1no3mxIOH7tAoFYA2B/lha4bACgUHaxcGqjb/PpUTAiHdsU0yU5kOk6eGlBgipd6jlJX34jtwjjPzkZc283GvSqay03diWWOhXw6CxZpfb9cirQBamloCd/+9PVM5l9omGMAOJV0KUWtq9onlSw6h6NDGGpKX9287DQg+n74zuHWNMt24dpgPW0hPznP4hIgmSUceQku01JnExEAHrhrnQVgW9jasYVl9z7BpnX3A7C3wyOkcDpN5cKUllvmS/yYukzf6W+o5D/rnFzC6H0WsgAAAABJRU5ErkJggg==",
    bows: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAACcElEQVR4Xp2UXUgUYRSGZ3LT2igohMyNNFApMTf6MUNQC3+y3bAyAiNIKDBykTarzVmXblLJIAzS3dZwkaAuJBYJKm+iG7EQusir8CooqIsuiigptq/3xDnL9PEV1MVzcc6cec4358yMdSt2oGG201KDwcoszetyc5glwAaWoJQSKKb7bXeOEumUs/cRSae7C14jniOpDvIloAYUIiaZCZuEDiidCpcOkjQRbT6NuBFsAbeBApk/NKkTuZyYhD0gcaOryEPC8bP+5dIR+ZVgKceS6wBvgN7AIqRg8sVQCc1LHdm0bBXPwwhEXjAA0mAUTUj2ShqSsB3MXTxcnktCsO0vshUgBZyR3v0NXE8n++IWtoH3V05We1nYBCxBNgmKeDyTnFeJviCd9Lo8sgh3A7oYJSHj0YQ7wVfwWGo4vwFSmZ8SYQF4Cn6EmsrCLExiQT7I8mPHdhRCJI+ktEb54LsuJIr5lJ/kBBCSWOgXmSb0AMr/LsRmLd6cA/rj0WBqordORdr8iy5pBNgGaeZaaM8aXUhb1AsXuXsW1HkNws9xJ1BmEopoGLwUCeIPdy7VdNMIQIVB+DYRDdYahRBdBnEWebjBDGZ7FbmPYJ9JiOsHWWi7Z3gcTBs2OQXeUb7Fl3fXMJpWMCbvomy5dmyg/TmKSWZrwpsgk53j5tX3h87Un0Lu6KgTKOYnG6c6klJQDuZJll545jecIA9sHz7X+LCnteKbiAX88mbvRapmktGWCRGGQIxEmsz0zm29cKgy3FG9Pnmiyveks943z8uCeO2CCGUp/wTusUHOr2+8L/CApG7hf4P/KDk2jpzf1UXSn7PdTrLoj8i+AAAAAElFTkSuQmCC",
    troops: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAB3RJTUUH2wIFDhY3V4jYzAAAAAlwSFlzAAAewQAAHsEBw2lUUwAAAARnQU1BAACxjwv8YQUAAAOdSURBVHjarZRNaFxVFMfPfffjzZuZ9+bbzGOGNBiTtkRQTI0fVcSNqIsEERdSqRuDVYJLwZ0gCFLRRTalSIvahRUVwaoLS6MoBJM2rYba2DQmOk1mrJmZN+/7zfu4vgiVUNNx07M6XO7/x//cc84FuMWB/nOAMeJhyLfyscfG3/3pt9UHRQ3cbF7kaoXiar6y0WpqJ2e+Pf3Z1h1CKQp8n98UeD0OvTw13erYU7flGaDIh6YWQceyoWv5PIhclyXhlG46B2dnZtztOrwT7PlDLz09PDj89v57R+CR/f0goCaolQEgTAEecuT5DvWjYCQjy/zypaWZ7VrhRtjExHg5Q9lhtVzWhob6WwnR97teHZISsYuFfChKJC6L88ALIQyiA3ePjio9gYqS7av295cLhYJVrgx0maTqg4MPO3t2jzWQkOCO7QClFFKxO0LY7X1q5antenIj0A/AzOSKDcP2SFvT3UZ9o9QNqaWZXWqYJlFKMgjxszpOAExkkEWI9QSO3TMwfOeeXXIyUWr195VJp26RUOyiakXVwpGus3DRFhfWm8JWW0XMQJKI3BOYTNiPO9pC8exCM1wsV/B6fYlJoi801oTyUDURjd8vRbXlSFgzEOREERjBYk9gLpeXv/ryY2Co2reyOgunjp+BJ57bB19fO5q+Iw8wsnsvYLwXlHQJUqk0MBzxnsBWJ79019gUFAtKE1kXIrd9pjT5wgFtRX8lWfv1HLuy3IBGG4FcxCAyBkwIoScwRAK2PRc2dSebNDdDGo8+D6jxl5Gilq8ypqRA0GsgCMI/3WZY6O0w8IIwRBhQ6OJIc7AVAJiuTXHsJIhC8HkEOIYB35rGCALOac85jIBfy1UKnXSWWEJg84x8Hzi6K7AI2YSKUVKSoKBkIRc7zcQ5QVTuCfQh2BcPt7OrXN1wu1ZgdhzQNy9lU6IWEUl04+2AePXA9GxwLBdEkJ554/V3Ht2x5Nm5k89quvFiCht2e+WceHZ5neLSQ/ra2qJSwlcKnq3A7406r/2xjlQ1C6HMwegGGa1juDs6dAxvDvv+hwRr+Pz8d7lfzrePgW+p3Eh831icJ8isERRsIhVdBdm6DObVRVhd+uHVI0dPzF5n7Ph9TU8fHhV0e+LH+Z/f+uDzT61vPnnvgQunj51IqkNpzwto5MGfGSl9UUwV3j/42ptfbNfe9D/8t4REHkduK/zo+JEKZ7Sax91qaJC5Jycna/+nvSXxN0d7l8xJ6no6AAAAAElFTkSuQmCC",
    horses: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAADeklEQVR4Xs3UWWhcZRjH4f+cOdvsS2Yms57Z4jTJnJROtpqENkmb2QxtCtFQ0YymUDGU0tRoA0rFqsVas4hWS4uiNiK1aBG1xSpSW1HUC0WkV4IXXtQmRajLhYLk9ftOmGEMiDe9cODHO3zwPec9czEgopvazQenK9H6cGAihr07Q+hrk/DAeBSTt4fwxL4mjA25sDCTxcxEFKcXNmJ0wCUUO1Xz+G0NpqP7U0JzAEJl2Cv+G1jboFL21YNsgTBen+2Szx0fQLlbFe8tenHqKR1bNyjy3WWPisN7U7UOTSZr0NLZEi2fL9L1jwr086d5Gu61JRafzNmvnS7T8vvs/EKRzsy10/K5ItIBIBbE6icUWM3vBTIa8MrTHdbLU5305cIW+u5Yga4xuIpe/7BAV98o0dU3i7T0Dpvv5enw/nXkDsh2FiSrCGSbJKN1SRHvPncXiZJAlya7DPCDo30G+PHJTXTpRD9dnB8wzq+8OkRXXhuiC8/0cIzGtscuO7ySjQW0ZSSj1rSEYl+UgzwDPPt4N710fztNdQeNObtzvQFePDJAP54p0A8ny9QYsZCzQaKoZuk1wEREhhZW0JmVYLeZDUzXHHxLjtTAhwsJmi5odGxMN9Av2LbfL+apJ+cjBpHTJ39lgGlNRiauYIo93eFeBTm8ISVzqNZm3UWjHT4aTIOmNwfp+I5W+uaxrXRfPkWOBg5KKy0ZxQ2TAGgRFTa7aEDVycsxdNt6F/U3WcnjECjMNjlSidNnz/aMP9gVprnSLTQzmCR/QCG7R/zVH1Im8MliL14+NCIbCMNgwi+JiFLZc2diX5smUi4uUTwg/GWzYMVqQWnp7ZL201tFE990qj1IL4600o5cIwfJ5ZFuYOGRVnP1tZwOobohnn+03duTUimuSQ/ZrVjxOEAMNDNQYgnBqJLp1ZVvOVzKWeb57+jySb/B5ZRWOHZ+d46yMTsB8DEUe+7wbOSgnhSzelx4gWF04uA2IwaaWLhVVwc5uKtgmXMH5K/dfvlzzI5k+twuieZHkxT2qfxCrZaYuYY0N+IPdvmUgda1qU39s3rG0BDYZuKB7Y2/7857aEuXOlwPRjSZ6gGXDTfWgjababa7RREZCB4HcU/JSbuG3PWX0d+h+tdcrn/lJpZJT4smABKH1oJmVpgfrI1tyed/1tksoyMj4f//j/032kXCk2YKR0MAAAAASUVORK5CYII=",
    siege: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAEh0lEQVR4Xq2Ue2yTZRjFz3frfStt13ZrM1rohlvLOsWBOhFkjAXkrlyVQESJI2AM4Q8zAhjAKKLLJPGCIBBiBk7FAGoiQQlzZoDbYBuwOBe2Qdvd3KV0vXzfvstr0wCJMZkx8fz55M3vOee8yUMRQvB/isW/qPat4gdvniaEvDOQ5tPfU7QuqxAIGXv7DoPFNwW7z/VkWG0AgHEdshTFfX9g45aoylJlbqkDFAJJryWhbB8l0zQmRgNgg72E0uAMMTOb29ML/6QxjpxG7ReqtraqET6B/vwigEGUjSVEV3uj7IwNKp7F5UJaoV8hApYzoq73hfU7L9LjRQ3cSyweMoowcSKiCiDOXmIgRooDIKlDnUr/L4cSmfM20s6XNoMxqyiaYWelIpvTNCmITABWEZni6T7XupUL6mSZcjz2VBlAs7jT9TvCw/2YohnBaEc9QChQLHC+k5IG5Qns82vXYaLbM8YCqWpAAKhoSp3tdCyblJ15sL8naM/IcoHh1GBZDj7/E5DEMRyorEJ7ywASkoKhe3HsP/Ae657kBkURdHW08imgLAhgWZozm81LtVrVTp2att+t/xlBDQtndg56RiKQwoOYs3AV3nh9K/bu5/FbfR0kSUJjQyOqq6uxaOF83uNx21IdvvnqbMx90pORLGFrOBKfGm69CjkaR1buNARCnQi11qKzrgbVBytSThYtKANN0yCE4MTxE7haf5V0B7pm7Nq+TUgBy2bma4djynZFlovnZCSgoxR4y5YhLduNcN9dDLdcRqxvGEM3ruDyhdPIMJuQk+OBLMsAAI5jFYlix/Yl60htObZn+RZ/rkN4ZnI62TbdSCo3LyCff7CNfLJjDakosSVnyXlROqmY6yQ1n+0j1Yc/JJVvVxDvZAdxWgxk0/rVypW6H1KslMMbHQNeRSEqi9UKS04eTLk+hEO30Xf9V/ARHiCA1mJC4cpNGBoJIxjsRrpBg2TnKCoqwo5du8Sm1puTAaSA0Gs4Sc0xSsdAFEbfDCSCbRj9owlClAcAmFwOeJdsgCyKOHnqW3AqNvUhOp0e71cdxJ3u23w4EuYeAu0WwymOpb9MCJJyvfY8gtcaEBkYhRAXkGa3IW/+BkxIT8ets8ehYwC1SoWar88mgVpcqbvAgwi2mUXT2h8CdTpmw9qFvtUuxwTSPSyDogAKgMmZmYxZjthwHy4deheJ0TgWrViFeDyOPE9WIt9laIgMddheXPOygPtij+1d9hyA13QaDo977fFLTT2x2jGdLc9qgrdkNfp6Amg7dxJajkNGySpIihzQ63U7rEamuiDXSuwFpThVU/q381UOgNA0RXLdFp7npZbmjhH/tV7RfPP4V5xeq0L+JD94rTnGcqpWSZQ/am67eToWjRJ/rhWzSlfggR5EbgUQAUCzDG151JtZunKex17sz+JEIYYEzw9muh/h9Vr1xSOHj71y9NOPa3768TthvAN7BMCzADwANBRF3TXo1U3Tp9pvOa2aQJwXu+SRdrWBJiH/lMyu5lvdGE/U0T1LAYC5D//H5o27z+C/6C8ohPDeWkjBBAAAAABJRU5ErkJggg==",
    plate: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAB+UlEQVR4XpXTv2tTURjG8ZMOXSyIuCimLa0/EAoOlkYRwYg6iOLQyxVRUeQOgpOxChpTIw7VqHRyilIJDUjiFjA45Q9QyC5xioOZdbqoHJ/z0AfO5V6tDl/eM5x8eO9NYqy1qVZvnx5funJ0zJ3f1M5zNlfC3OtHizl3bj+7MFaOjvGsVAo7cWivjeOYNZtNNjU1maherzPcUdmgu3zq8Q0bRZEdDAbCMvPBlVuLhUwQEIG7a6tEh8Mh0dFoJIhnYV4/X9w7e01gYjuhr961ieIyAUBKIPFKpWLz+bwy3mYEmXCgrLCwIJQTuTtEwzC0nU6H59bzy/cFCmK1Wi0FVqsPCCk9BbZyIOfNqyctQW0mVJVKJR9kQRAkQGH9fp8JZD42iUsTE1uICcRMgMYYOz9/0AeND7Lq9eNC7VLAKZCY3l2v1yPaaDSUEagMEPcvIKTK5bJttVqZYLFYVCYTVHcuzfF9AuTsdrsCGUD25P26D9L4JxAf3BSEsTnIL2fndoFC9ch/B19Wz+XQLEqAM9O7tOV/g2fQL/TUQV4CiSFiiBhQ44PCtm1gMRqiTwfm9vigthPCgJo/gVvRWw/9jj7s3zdjd89OEwHmfo/cWBgSlgJd42gH+og+ox8b+JcjhwvEfBAZJCgTdLjgi+gh+oa+omUHeQlL9Rtnl6VdvZBRqgAAAABJRU5ErkJggg==",
    diplomacy: PNG + "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAKPWlDQ1BpY2MAAHjanVNnVFPpFj333vRCS4iAlEtvUhUIIFJCi4BUaaISkgChhBgSQOyIqMCIoiKCFRkUccDREZCxIoqFQbH3AXkIKOPgKDZU3g/eGn2z5r03b/avvfY5Z53vnH0+AEZgsESahaoBZEoV8ogAHzw2Lh4ndwMKVCCBA4BAmC0LifSPAgDg+/Hw7IgAH/gCBODNbUAAAG7YBIbhOPx/UBfK5AoAJAwApovE2UIApBAAMnIVMgUAMgoA7KR0mQIAJQAAWx4bFw+AagEAO2WSTwMAdtIk9wIAtihTKgJAowBAJsoUiQDQDgBYl6MUiwCwYAAoypGIcwGwmwBgkqHMlABg7wCAnSkWZAMQGABgohALUwEI9gDAkEdF8AAIMwEojJSveNJXXCHOUwAA8LJki+WSlFQFbiG0xB1cXbl4oDg3Q6xQ2IQJhOkCuQjnZWXKBNLFAJMzAwCARnZEgA/O9+M5O7g6O9s42jp8taj/GvyLiI2L/5c/r8IBAQCE0/VF+7O8rBoA7hgAtvGLlrQdoGUNgNb9L5rJHgDVQoDmq1/Nw+H78fBUhULmZmeXm5trKxELbYWpX/X5nwl/AV/1s+X78fDf14P7ipMFygwFHhHggwuzMrKUcjxbJhCKcZs/HvHfLvzzd0yLECeL5WKpUIxHS8S5EmkKzsuSiiQKSZYUl0j/k4l/s+wPmLxrAGDVfgb2QltQu8oG7JcuILDogCXsAgDkd9+CqdEQBgAxBoOTdw8AMPmb/x1oGQCg2ZIUHACAFxGFC5XynMkYAQCACDRQBTZogz4YgwXYgCO4gDt4gR/MhlCIgjhYAEJIhUyQQy4shVVQBCWwEbZCFeyGWqiHRjgCLXACzsIFuALX4BY8gF4YgOcwCm9gHEEQMsJEWIg2YoCYItaII8JFZiF+SDASgcQhiUgKIkWUyFJkNVKClCNVyF6kHvkeOY6cRS4hPcg9pA8ZRn5DPqAYykDZqB5qhtqhXNQbDUKj0PloCroIzUcL0Q1oJVqDHkKb0bPoFfQW2os+R8cwwOgYBzPEbDAuxsNCsXgsGZNjy7FirAKrwRqxNqwTu4H1YiPYewKJwCLgBBuCOyGQMJcgJCwiLCeUEqoIBwjNhA7CDUIfYZTwmcgk6hKtiW5EPjGWmELMJRYRK4h1xGPE88RbxAHiGxKJxCGZk1xIgaQ4UhppCamUtJPURDpD6iH1k8bIZLI22ZrsQQ4lC8gKchF5O/kQ+TT5OnmA/I5CpxhQHCn+lHiKlFJAqaAcpJyiXKcMUsapalRTqhs1lCqiLqaWUWupbdSr1AHqOE2dZk7zoEXR0miraJW0Rtp52kPaKzqdbkR3pYfTJfSV9Er6YfpFeh/9PUODYcXgMRIYSsYGxn7GGcY9xismk2nG9GLGMxXMDcx65jnmY+Y7FZaKrQpfRaSyQqVapVnlusoLVaqqqaq36gLVfNUK1aOqV1VH1KhqZmo8NYHacrVqteNqd9TG1FnqDuqh6pnqpeoH1S+pD2mQNcw0/DREGoUa+zTOafSzMJYxi8cSslazalnnWQNsEtuczWensUvY37G72aOaGpozNKM18zSrNU9q9nIwjhmHz8nglHGOcG5zPkzRm+I9RTxl/ZTGKdenvNWaquWlJdYq1mrSuqX1QRvX9tNO196k3aL9SIegY6UTrpOrs0vnvM7IVPZU96nCqcVTj0y9r4vqWulG6C7R3afbpTump68XoCfT2653Tm9En6PvpZ+mv0X/lP6wActgloHEYIvBaYNnuCbujWfglXgHPmqoaxhoqDTca9htOG5kbjTXqMCoyeiRMc2Ya5xsvMW43XjUxMAkxGSpSYPJfVOqKdc01XSbaafpWzNzsxiztWYtZkPmWuZ883zzBvOHFkwLT4tFFjUWNy1JllzLdMudltesUCsnq1Sraqur1qi1s7XEeqd1zzTiNNdp0mk10+7YMGy8bXJsGmz6bDm2wbYFti22L+xM7OLtNtl12n22d7LPsK+1f+Cg4TDbocChzeE3RytHoWO1483pzOn+01dMb53+cob1DPGMXTPuOrGcQpzWOrU7fXJ2cZY7NzoPu5i4JLrscLnDZXPDuKXci65EVx/XFa4nXN+7Obsp3I64/epu457uftB9aKb5TPHM2pn9HkYeAo+9Hr2z8FmJs/bM6vU09BR41ng+8TL2EnnVeQ16W3qneR/yfuFj7yP3OebzlufGW8Y744v5BvgW+3b7afjN9avye+xv5J/i3+A/GuAUsCTgTCAxMChwU+Advh5fyK/nj852mb1sdkcQIygyqCroSbBVsDy4LQQNmR2yOeThHNM50jktoRDKD90c+ijMPGxR2I/hpPCw8OrwpxEOEUsjOiNZkQsjD0a+ifKJKot6MNdirnJue7RqdEJ0ffTbGN+Y8pjeWLvYZbFX4nTiJHGt8eT46Pi6+LF5fvO2zhtIcEooSrg933x+3vxLC3QWZCw4uVB1oWDh0URiYkziwcSPglBBjWAsiZ+0I2lUyBNuEz4XeYm2iIbFHuJy8WCyR3J58lCKR8rmlOFUz9SK1BEJT1IleZkWmLY77W16aPr+9ImMmIymTEpmYuZxqYY0XdqRpZ+Vl9Ujs5YVyXoXuS3aumhUHiSvy0ay52e3KtgKmaJLaaFco+zLmZVTnfMuNzr3aJ56njSva7HV4vWLB/P9879dQlgiXNK+1HDpqqV9y7yX7V2OLE9a3r7CeEXhioGVASsPrKKtSl/1U4F9QXnB69Uxq9sK9QpXFvavCVjTUKRSJC+6s9Z97e51hHWSdd3rp6/fvv5zsaj4col9SUXJx1Jh6eVvHL6p/GZiQ/KG7jLnsl0bSRulG29v8tx0oFy9PL+8f3PI5uYt+JbiLa+3Ltx6qWJGxe5ttG3Kbb2VwZWt2022b9z+sSq16la1T3XTDt0d63e83SnaeX2X167G3Xq7S3Z/2CPZc3dvwN7mGrOain2kfTn7ntZG13Z+y/22vk6nrqTu037p/t4DEQc66l3q6w/qHixrQBuUDcOHEg5d+873u9ZGm8a9TZymksNwWHn42feJ398+EnSk/Sj3aOMPpj/sOMY6VtyMNC9uHm1JbeltjWvtOT77eHube9uxH21/3H/C8ET1Sc2TZadopwpPTZzOPz12RnZm5GzK2f72he0PzsWeu9kR3tF9Puj8xQv+F851eneevuhx8cQlt0vHL3Mvt1xxvtLc5dR17Cenn451O3c3X3W52nrN9Vpbz8yeU9c9r5+94Xvjwk3+zSu35tzquT339t07CXd674ruDt3LuPfyfs798QcrHxIfFj9Se1TxWPdxzc+WPzf1Ovee7PPt63oS+eRBv7D/+T+y//FxoPAp82nFoMFg/ZDj0Ilh/+Frz+Y9G3guez4+UvSL+i87Xli8+OFXr1+7RmNHB17KX078VvpK+9X+1zNet4+FjT1+k/lm/G3xO+13B95z33d+iPkwOJ77kfyx8pPlp7bPQZ8fTmROTPwTA5jz/CVjM6IAAAAgY0hSTQAAeiUAAICDAAD5/wAAgOkAAHUwAADqYAAAOpgAABdvkl/FRgAAAAZiS0dEAAAAAAAA+UO7fwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAAl2cEFnAAAAGAAAABgAeEylpgAABR9JREFUSMetlVlsVGUUx393mc7WZWZaSmemC91o2QRCkTWSkrAogomg4BL1jWDQkKAJMcEXE42AaGI0RDRiIlEgCDHYqCGCKITdYoHWli7TWlo7bWemM70znZl7Px96ayqIuHCS8/bl/M75n+VTgI12u/09JGm+YRhOIAJEuUemAKtra2uf2LTlpTmpTM+qSCz+UCIWmYgwWu4VaNW6dWtjYS0h6jpj4plDF4Tv8S1CyfLUARP+R1xprAJteFhbtmTxYp+/qJiQmk2opIbB7o6yRFtDPXD1b4KoQBbgBaqAecBKSbU8KSmW1Rh6j5qRkdEdCASOHjp0cM722TWUZSqUu+3ES0uUs+AZF8wOTALKgDJFVUutzqxJtmxXoc2Vl2/15LstHq9DyvWq5BURar5C39E9VjWZTAKcPnHiu/CzLU2ucn8VU+OColmVNDjsi4a1+CfArGy3Z1vFlOlz/WUV7syC4gz7xEJseT5U9wSE08WI6mAYC1FdIpSGSNt1MPTfFDO73mg0VuNxu6pnzphOOAmlFRX0dQUqblxvcJZXVW99Y9fuRRu3bsssXbJacd23kNyKaWR5i7Fme5Ay7KSRGdEFWtpgoK2RvuMHEiM9HXvHAOlUKtXb1dX1cLHf63BN9NKruEgqGZa2C6fuf3PHzvzaNWul84MG/QkdqyywSAJJCASCtCFI6BDRErQeP0zLnu2B4ebLu4HPxgASoGqattRps/pHsr1cs3jp10bYMG+KvHb9BunH3hF0Q+CxKVhkCYssIYC4LojpEB5OcPnjHUbzp7vrkgM9m4CDQEKVZRnDMB4srax6a3JlRUVn3yDenAJKsxTKaqpZ6p9NpwZOi4TbqqKlDSRZQhICkNAFDPZ0c2H/+0brsf1H0lr0eaDvjzEzDMOW6c7d9PTLr1avWbEMf44Dt9OOVZUBGEoaONJpJtgUtLSBU5UJJw2SQkYzBC2Xz1C365X+YMvVj4xUchfQf+scFxd57NWWeJAzzZ0smjUDqw4ZCsgS5GTIGEKlNZpCkSQkGVRFprHxFy6d/JYzh/Z1BFsbtwJHAeOvlmWhz22/6cvNvjahpLxp4+vviu9vaiIQTQktZQghhDCEEJ2xlPhpMCXq2sNi8+4PhX/ytIAky+8ANXdbaSuwwFyiKa4C/8Utew+LowFNnAsmRcyERIc1sfODfWL5Y08lHVk5XwJz/sP1kABqPYWTrix9brP+2oE68U1HRPRG4yKZSokN69cL4G3zPPwjU8aHN709PhT+qvPn85XZxKriqoW23iBDrhL0eIzG+otyLBo9DfT+G4ACZAIuIBvQhEDNK/CvWDy1RMnyVdJ+s4+Z06bgm5jnv9HUNH8oEqkHum/V4FYfv2gORq+iFygA4pJhLHhx8wu57dcbOPX1MZY/up78Ah+FRYUF7TeaHwgNDPQAA6ZkmYCT0aNoB2yAMgYQ5oh5gFzzoRxPJHxD0djUY0e+iKcUqzx35SNyfzBIbn4+c+YvzG28Uj8/NNAfAHQTYAUsgGzGTI/vgc3MxGZKJum63n61oaE72N9/UotFvb6pM/NCoTC/trcS7L1JLBLOCbS2dAGXAI3RHzACDAExYEQaJ5HNlMkJ5JgwO6PLKAM1vvKqjf7Kan/TuR+CqUTiejI5Um/o+ufANSAJpM1q/tSU24bVLNNhQvLNxiuM7spcoAk4CzSaGYs7Tv5dpkwytc0ZV2WmCdOAkAmI3wlyN8D4d8KUa0y2lOm3yTLefgcK4SfxEzr3pQAAAABJRU5ErkJggg==",
    mana: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAFUElEQVR4XkzNW2wUVQDG8f85O7MzO9tpu+220m4LtLSNtrUoWlqwEG8UQzBBk0pNTITyookRSXzRBENMVBJj9AWCeIHwwoMJRAElaoSiQashWsVbmmDA3uhly/ay7c7MOce+mPBLvrcv3yeeeP5jbmdbmos/V0iDqdOacm3IABIoAHlgxshorKR09ub9Ky00kQEAOHV4N5LbjEzF/f5fyrpCZXaGShyI4ENpiRPER4/hDX4QxqaOKqGOYOTB2WxZ33e/F7WPTiWqQfA/CwAMQ8PJqtFpdyuIjUrSFrl/rbVdz9VxB7PQwOKC55swjlq6sUYj1ieLMo8S2WeHRhL9+QLfN2SWrgNGGmD5xVkeazfLxYKVbwzt821FbpubiHURy9+Bo+qJBesIco2gq2no7GA+n88sqPknjTA7R6bcjpFJtwxACiP5Z9xdbTCd2vObXX/0vs7HtyVKyzcjljKEuVLmpvspLk/yyHONPPDsZm4OxkFOkmz9okKJVBeIjusTzupsLkD+Pewmwkh2KSd4UMQut/s1Lf7KddtBe0xeG2Dx1jyF2WEKuQHqWkuIDVfiV9aysWcLc791o/DLQuLrg1DWfnLkTVdmZ+PlRkR1Ot2/KtOc9bwVjRQWoXv/DD2Ha3jsnVoEmtmJq9h33qCpd4zuFyvI1LXhie3ErRJhZPquuBWtBR6SQSSSkcg3iZn6ionBFsa+ucKXb53i5K6jCF3H8W13o4Cn3tjLgZoVTEyXcfrtCS6dnKc4rREqCwSpEJ0Bui1jRErYVoucX2MvzI+jon8JC3n0ck6//D4XXoVrF/fiV6V45WyBc6/9iuU340jF5PgPOFaAlagVSqj6fGClLaBSuqJGGBdhJ/H8JvIzVwm0ZCk7x7eX97GqNkXfpzlO7H0PY0AyQKDvRef/oGCV4MZXgGtV5YNYvQQioU2kwjFcfw3JdDtuTQ+O7bDr3A78tEdhKeLMgSOUllo4lQFqbozcyAWMVlheGmO5mMjEU16Qk8CMWmTa6BhecTm267FlTxV7PtuB51lU3XMQpTR/fv0CVy7to/ejHtxUI37NZuySDeBkEc55UNgxaY5LMENCWz/qBDS0FrHp6RiOf4tjvZ9zqOMMJZVFaK2obHqd5q2HsKI4D7/UxzPvbmLj7mqc4g5kYkPBGPUT8JU0wkxJ818V9c7aVBwAUPz8H7nNbW4bYm/6LrY+QRF0aRVRBAdRcBB0EZ10UJz8BE5ufgAHER0cfKA4OBQLleIg4rNPNU1LEo1papumNE1yH//rIgXPB/iNR08pp2Rm5lYYfwCPboyR6NYMnL7OtdGL5JoS4VjUCw2e3LxLeu9vpt9OEh/8wMhlRaWUqSpaPgFL2mBQ6AWxnq6btnICVcPdf4ZDZ1tpT+aZn9jgtnFRrX1EfpbNUpp757+DVMSS+7B7ysbR7QURyQyQlW6ygRDRZxWknnu1BvVGEbff4839HM9uveLplTmcGsjkCZS0sVp6SQ920da7DSOnjLfyczltyy+XRhbn22y/ro/saTKbV4u5JfuO9Lx2T2RP5qdXHamrCGsQYWd5PbqOMB5O5ymEjhGqauT7udBqCSpxUu+P7/o1cXBgdRNAbnqC3X31sCvVLErkQ9WsP9YyO6mdCrF4EeEEFL7OoOMGHBfpdGBkSehIfHTjzsvDO5ZfDA/9eRfXYQZg69haIReKdkdh2Rr2AzUUYS5EIuwPhd8Z0kgolapFYVB0YmQSMZM/trP8I6aDb61WMDayvRIC0X8ggBQIY5Q9W7BEec1KYVQ30AN0AFWgePVohgN9a11KRuPAxj9oq7+f2zKNI9gJJQAAAABJRU5ErkJggg==",
    caravan: PNG + "iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAEk0lEQVR4XpWUW0xUVxSG/3OZO3O9cK/CSEaNiG1TqQmJTYqkoU0DidGkiW3S1PSBtsa2D6ahpqTVl770ARFbtBYr0EJjA0QIBjRBtGUirVC0dUAdRxRERpnLmZkzZ86s7jE+UR7sl/zJPntnrfxrZa2DEydOTA4MDPSPjIz0lKxdk1hXWpphd39Go9HDPM/j/8J/2dS0+cOGhpra2totodAjoSAvl/vswIF1fr+/gOM4rILApGFa9REGvT6wacMGqtlRTfX19fT+3vdoW+VW6uzsvAjG00BN1vHo6GjX8ePHJ1uPHvW3t7f7zp492z82NtaRfcNTMDw8/IvRaAw3NjbSz93dtH//fqqpfpVaWlpmJyYmvu/q6rr47bFjN1qOHLldmJ8bffmFzbS98nnaWu4lT3EeOaw5ck9Pz3lVVZvA4GZnZ5urq6t3tra2FoDjcPnSJSwtLuDKxB9KPB5PrPeWWUxGI8LhMLQCBy6jQknJgKo8OS8shTA1e/fO9PV/+jwezz5OkqRDp0+f3iWnUl6Xy4WpySkgLcNmsyE3z41oJIL78/ex+GAR8VgUlE6B1DRi7D6tpJ7o79v3qe1Ux2BVVdVfvNls/txut9/zjfsQvBMESEUsGkWEBSiKggg7SzEJajoNvVYLu9UMs8kAjufAykRESsCgE7n6uroKp9P5mlj/5htIJpMmnVaEmpQQuHULWp0OJR4PIuEIWMMhCAKcdht4Upn5BCTmTk2rICKEIhJicRlFTktxWEoW82d6+3nmRC+FH2Nywofp69dYqbmwswRarQasj9CKPIx67RP30VgMgXvziDDXGTUDKSGnHkXjM3E5lc4QKSKAjNfrvfbpJxfWuBx2W5gFPAqF8GBhAaAMFDkJWVKQwxKGw8u4cTOAiWk/nst1wG3NQTKlPP59fPwyq2QSDBGMysrK2d6+vqHFxcW8PXv22Ofu3t1izTHCZNAhzhwl4hLmEwnMzS9AllOQUwol5RQHykAU+BzWkgyblF1YCRF9MTQ09OumjeuVve+8RR/tfZu2b3uJ8lyOpNlkvCHw/LWN69aQ1WxS9FqNVF5SQIVOC3V3d5932YxYlWAw+I3L6bhZV1tDO1/fQS+Wb6CTJ09eAeARBL6ztLiADHrdb729vYMOszHuLXJRc3PzLQAGMHiswO12x746dFhdYOUF5+6BRwZsp6m/v7/Z7bDX8TyH9lM/JioqKvyptLqcVjPQaDRJNmYHAYj/Sci24iCbp7ml0BLikgRSVUixmD0QCGy0sZ2JxRMZNrvRUChk4QAtz3H4oKEhPDMzkw9gLVbD5/P94LTmSJ5CN20qLSKDTnOd9elCtjS24/5z586dyX6b9FrFZTFR9m5qauo7AEUiVmF5edmiEwUdiMAcQRSEXOZqZvfu3fsApJmiV69efbfjp24ZjPLy8pmysrKPAahYgcjkbmtrmyxwWijfYSFPvpNsJkOkr69vAEAVUwmTcUX/V0XHVMb0SjaYlXdTIwiJskIXWYz6xODgYC8AKxOHZ0T/NGE1U022j+wnOq4RBV9HR8elhw8ffo1n4F/j3EdTZcPT+wAAAABJRU5ErkJggg==",
    sovereignty: PNG + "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"
  };
  var PRODUCTION_ICONS = {
    wood: ICONS.wood,
    clay: ICONS.clay,
    iron: ICONS.iron,
    stone: ICONS.stone,
    food: ICONS.food,
    research: ICONS.research,
    gold: ICONS.gold
  };
  var UPKEEP_GROUP_ICONS = {
    Military: ICONS.troops,
    Diplomacy: ICONS.diplomacy,
    Magic: ICONS.mana,
    Sovereignty: ICONS.sovereignty,
    Trade: ICONS.caravan
  };
  var STRUCTURE_ICONS = {
    trainingGround: ICONS.troops,
    targetRange: ICONS.troops,
    militaryAcademy: ICONS.troops,
    joustingYard: ICONS.troops,
    assemblyYard: ICONS.troops
  };

  // src/ui/format.js
  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }
  function attr(name, v) {
    return v === void 0 || v === null ? "" : ` ${name}="${escapeHtml(v)}"`;
  }
  var count = (v) => Number(v ?? 0).toLocaleString("en-GB");
  var plural = (n, one) => `${n} ${one}${n === 1 ? "" : "s"}`;
  function unitProductionText(structureKey) {
    const unit = SOV_STRUCTURE_BY_KEY[structureKey]?.unit;
    return unit ? `${unit.toLowerCase()} unit production` : "troop production";
  }
  function productionIcon(key) {
    const icon = PRODUCTION_ICONS[key];
    return icon ? `<img class="sov-ico" src="${icon}" alt="">` : "";
  }
  function productionLabel(key) {
    return `${productionIcon(key)}${PRODUCTION_LABEL[key] ?? key}`;
  }
  var BINDING_LABEL = {
    cap: "Tax cap",
    food: "Food",
    rp: "Research",
    res: "Resources"
  };
  function bindingLabel(binding) {
    return BINDING_LABEL[binding] ?? binding;
  }
  function limitHtml(r) {
    const label = bindingLabel(r.binding);
    const icon = r.binding === "res" ? PRODUCTION_ICONS[r.resBinding] ?? ICONS.stone : { food: ICONS.food, rp: ICONS.research }[r.binding];
    const title = `Limited by ${(r.binding === "res" && PRODUCTION_LABEL[r.resBinding] ? PRODUCTION_LABEL[r.resBinding] : label).toLowerCase()}`;
    return icon ? `<img src="${icon}" alt="${escapeHtml(label)}" title="${escapeHtml(title)}">` : `<span class="sov-cap" title="${escapeHtml(title)}">${escapeHtml(label.toLowerCase())}</span>`;
  }
  var MILSOV_BLOCKED_TEXT = {
    tiles: "every claimable tile went to the food plan",
    water: "every tile the food plan left over is water, which takes no Production Structure",
    slots: "the food plan used every building slot",
    upkeep: "the city produces too little wood, clay, iron or stone to run one",
    rp: "the food plan spent the research this site produces"
  };

  // src/ui/forms.js
  function fieldRowHtml({ id, label, control, row = "" }) {
    return `<div class="sov-f"${row}><label for="${id}">${label}</label>
    ${control}</div>`;
  }
  function checkboxRowHtml({ id, label, checked, hooks = "", row = "" }) {
    return fieldRowHtml({
      id,
      label,
      row,
      control: `<input type="checkbox"${hooks} id="${id}"${checked ? " checked" : ""}>`
    });
  }
  function numberInputHtml(f, hook, id, value) {
    return `<input type="number" ${hook}="${f.key}"${attr("min", f.min)}${attr("max", f.max)}
      step="${f.integer ? 1 : "any"}"${attr("value", value)} id="${id}">`;
  }
  function selectHtml(f, hook, id, value) {
    const opts = f.options.map((o) => optionHtml(o.value, o.label, String(o.value) === String(value)));
    return `<select ${hook}="${f.key}" id="${id}">${opts.join("")}</select>`;
  }
  function numberFieldHtml(f, value) {
    const id = `sov-in-${f.key}`;
    return fieldRowHtml({
      id,
      label: escapeHtml(f.label),
      row: ` data-key="${f.key}"${attr("title", f.hint)}`,
      control: numberInputHtml(f, "data-key", id, value)
    });
  }
  function selectFieldHtml(f, value) {
    const id = `sov-in-${f.key}`;
    return fieldRowHtml({
      id,
      label: escapeHtml(f.label),
      row: ` data-key="${f.key}"${attr("title", f.hint)}`,
      control: selectHtml(f, "data-key", id, value)
    });
  }
  function optionHtml(value, label, selected) {
    return `<option value="${escapeHtml(value)}"${selected ? " selected" : ""}>${escapeHtml(label)}</option>`;
  }
  function casterFieldHtml(f, value) {
    const id = `sov-in-${f.key}`;
    const chosen = value ? optionHtml(value, value, true) : "";
    return fieldRowHtml({
      id,
      label: escapeHtml(f.label),
      row: ` data-key="${f.key}"${attr("title", f.hint)}`,
      control: `<select data-key="${f.key}" id="${id}"><option value="">Set by hand</option>${chosen}</select>`
    });
  }
  function casterOptionsHtml(profiles, chosen) {
    const keys = new Set(Object.keys(profiles.towns ?? {}));
    if (townAt(profiles, chosen)) keys.add(chosen);
    const towns = [...keys].filter((key) => key === chosen || casterRetreats(profiles, key) > 0).map((key) => [key, profileLabel(profiles, key)]).sort((a, b) => a[1].localeCompare(b[1]));
    const option = (value, label) => optionHtml(value, label, value === (chosen ?? ""));
    return option("", "Set by hand") + towns.map(([key, label]) => {
      const n = casterRetreats(profiles, key);
      return option(key, `${label}: ${n} ${n === 1 ? "retreat" : "retreats"}`);
    }).join("");
  }
  function checkboxFieldHtml(f, value) {
    return checkboxRowHtml({
      id: `sov-cb-${f.key}`,
      label: escapeHtml(f.label),
      checked: value,
      hooks: ` data-key="${f.key}"`,
      row: ` data-key="${f.key}"${attr("title", f.hint)}`
    });
  }
  var PLOTS_TITLE = `How the settle tile's ${PLOT_TOTAL} plots are split. Terraforming applies to the settle tile only.`;
  function plotInputsHtml(hook, idPrefix, plots) {
    const fields = PLOT_KEYS.map((p) => {
      const id = `${idPrefix}-${p}`;
      return `<div class="sov-plot"><label for="${id}">${productionLabel(p)}</label>
      <input type="number" ${hook}="${p}" min="0" max="${PLOT_TOTAL}"
        step="1" value="${plots?.[p] ?? 0}" id="${id}"></div>`;
    }).join("");
    return `<div class="sov-plot-fields">${fields}</div>`;
  }
  function plotBarHtml(plots) {
    const cells = PLOT_KEYS.flatMap((p) => Array(plots?.[p] ?? 0).fill(p)).map((p, i) => `<i class="sov-p-${i < PLOT_TOTAL ? p : "over"}"></i>`);
    while (cells.length < PLOT_TOTAL) cells.push("<i></i>");
    return cells.join("");
  }
  function plotsFieldHtml(f, plots) {
    return `<div class="sov-f-block" data-key="${f.key}" title="${PLOTS_TITLE}">
      ${plotInputsHtml("data-plot", "sov-in-plot", plots)}
      <div class="sov-plotbar"></div>
      <div class="sov-plot-sum">
        <span class="sov-plot-total"></span>
        <button type="button" class="sov-prefill sec">Prefill from Selected Tile</button>
      </div>
      <p class="sov-hint sov-prefill-src"></p>
    </div>`;
  }
  function calibrationFieldHtml(f, cal) {
    return `<fieldset class="sov-f-block sov-override" data-key="${f.key}"
      title="Your city's research per hour as the game shows it, and the tax it was read at. Replaces the Library\u2019s estimate. Set the two tick-boxes above as your city has them: their bonuses are taken out of the reading.">
      <legend>Override \u2014 ${escapeHtml(f.label)}</legend>
      ${fieldRowHtml({
      id: "sov-in-cal-observedRpPerHour",
      label: "Observed research per hour",
      control: `<input type="number" data-cal="observedRpPerHour" min="0" step="any"
          placeholder="blank = off"${attr("value", cal?.observedRpPerHour)} id="sov-in-cal-observedRpPerHour">`
    })}
      ${fieldRowHtml({
      id: "sov-in-cal-atTax",
      label: "\u2026at this tax rate (%)",
      control: `<input type="number" data-cal="atTax" min="0" max="100" step="any"
          value="${cal?.atTax ?? 0}" id="sov-in-cal-atTax">`
    })}
      ${checkboxRowHtml({
      id: "sov-cb-cal-prestige",
      label: "\u2026with the Prestige boost running",
      checked: cal?.prestige,
      hooks: ' data-cal="prestige"'
    })}
      <p class="sov-hint sov-rp-read"></p>
    </fieldset>`;
  }
  function upkeepBuildingsFieldHtml(f, buildings) {
    const rows = UPKEEP_BUILDINGS.map((b, i) => {
      const id = `sov-in-upkeep-${b.key}`;
      const uses = Object.entries(b.consumes);
      const usesTitle = `Consumes ${uses.map(([res, n]) => `${count(n)} ${PRODUCTION_LABEL[res].toLowerCase()}`).join(", ")} an hour`;
      const icons = uses.map(([res]) => `<img src="${PRODUCTION_ICONS[res]}" alt="">`).join("");
      const heading = b.group !== UPKEEP_BUILDINGS[i - 1]?.group ? `<p class="sov-heading"><img src="${UPKEEP_GROUP_ICONS[b.group]}" alt="">${escapeHtml(b.group)}</p>` : "";
      return heading + fieldRowHtml({
        id,
        label: escapeHtml(b.name),
        row: ` data-upkeep-row="${b.key}"${attr("title", b.hint)}`,
        control: `<span class="sov-uses" title="${usesTitle}">${icons}</span>
        <input type="number" data-upkeep="${b.key}" min="0" step="1"
        value="${buildings?.[b.key] ?? 0}" id="${id}">`
      });
    }).join("");
    return `<div class="sov-f-block" data-key="${f.key}"
      title="Each copy consumes as much as the first. Their upkeep is paid before sovereignty, so the plan never spends it.">
      ${rows}
    </div>`;
  }
  function craftingNoteHtml(on) {
    return `${on ? "Keep per hour is set from Crafting, so plans always leave enough for it." : "Want to keep crafting going? The Crafting section can set Keep per hour, so plans always leave enough for it."}
    <button type="button" class="sov-link sov-to-crafting">Open Crafting</button>`;
  }
  function productionMatrixHtml(settings) {
    const {
      resourceBoosters: boosters,
      prestige,
      resourceMinimums: minimums,
      resourceImports: imports
    } = settings;
    const none = '<span class="sov-none">\u2014</span>';
    const rows = MINIMUM_KEYS.map((key) => {
      const name = PRODUCTION_LABEL[key];
      const boosterBox = (hook, building, bonus, on) => `<input type="checkbox" ${hook}${on ? " checked" : ""} aria-label="${building}" title="${building} (+${bonus}% ${name})">`;
      let booster = none;
      if (BASIC_RESOURCES.includes(key)) {
        booster = boosterBox(
          `data-booster="${key}"`,
          RESOURCE_BOOSTERS[key],
          RESOURCE_BOOSTER_BONUS,
          boosters?.[key]
        );
      } else if (key === "food") {
        booster = boosterBox('data-key="flourMill"', "Flourmill", FLOUR_MILL_L20, settings.flourMill);
      }
      const onPrestige = PRESTIGE_KEYS.includes(key) ? `<input type="checkbox" data-prestige="${key}"${prestige?.[key] ? " checked" : ""}
        aria-label="Prestige on ${name}">` : none;
      const brought = IMPORT_KEYS.includes(key) ? `<input type="number" data-import-of="${key}" min="0" step="1"
        value="${imports?.[key] ?? 0}" aria-label="${name} brought in per hour">` : none;
      return `<tr><td>${productionLabel(key)}</td><td>${booster}</td><td>${onPrestige}</td>
      <td><input type="number" data-minimum="${key}" min="0" step="1"
        value="${minimums?.[key] ?? 0}" aria-label="Keep at least this much ${name} per hour"><span
        class="sov-auto-keep" data-auto-keep="${key}" title="Set from Crafting" hidden></span></td>
      <td>${brought}</td></tr>`;
    }).join("");
    return `<p class="sov-note sov-craft-note">${craftingNoteHtml(settings.keepFromCrafting)}</p>
    <table class="sov-matrix"><thead><tr><th></th>
      <th data-key="resourceBoosters" title="A level 20 booster building (the Flourmill, for food) adds ${RESOURCE_BOOSTER_BONUS}% to its production.">Booster +${RESOURCE_BOOSTER_BONUS}%</th>
      <th data-key="prestige" title="The prestige boost adds ${PRESTIGE_PRODUCTION_BONUS}% to each production it runs on. Tick only what it is running on.">Prestige +${PRESTIGE_PRODUCTION_BONUS}%</th>
      <th data-key="resourceMinimums" title="What must stay free once the plan is paid for: resources after upkeep, food after the town eats, research after the claims, gold after upkeep. Zero spends it all.">Keep per hour</th>
      <th data-key="resourceImports" title="What reaches this city each hour by trade or from your other towns. It counts as production.">Brought in per hour</th>
    </tr></thead><tbody>${rows}</tbody></table>`;
  }
  var rate = (n) => n.toLocaleString("en-GB", { maximumFractionDigits: 2 });
  function itemUsesHtml(s, item) {
    const uses = Object.entries(itemUses(s, item));
    const exact = uses.map(([res, n]) => `${rate(n)} ${res}`).join(", ");
    const icons = uses.filter(([res]) => PRODUCTION_ICONS[res]).map(([res, n]) => `<img src="${PRODUCTION_ICONS[res]}" alt="">${count(Math.round(n))}`).join("");
    return `<span class="sov-uses" title="Makes ${rate(itemsPerHour(item))} an hour from ${exact}">${icons}</span>`;
  }
  function craftingShortText(s) {
    return CRAFTED_ITEMS.map((item) => {
      const used = craftingUse(s, item.key);
      const made = s.craftedItems?.[item.key] ? itemsPerHour(item) : 0;
      if (used <= made) return "";
      return `Uses ${rate(used)} ${item.key} an hour${made ? ` and makes ${rate(made)}. Bring in the other ${rate(used - made)}.` : ". Bring them in."}`;
    }).filter(Boolean).join(" ");
  }
  function craftedItemsHtml(settings) {
    const buildings = [...new Set(CRAFTED_ITEMS.map((i) => i.building))];
    const rows = buildings.map((building) => {
      const items = CRAFTED_ITEMS.filter((i) => i.building === building);
      const making = items.find((i) => settings.craftedItems?.[i.key]);
      const item = making ?? items[0];
      const id = `sov-cb-craft-${items[0].key}`;
      const by = `<span class="sov-by">${building}</span>`;
      const name = items.length > 1 ? `<span class="sov-craft-pick"><select data-craft-pick aria-label="What the ${building} makes">${items.map((i) => optionHtml(i.key, i.name, i === item)).join("")}</select>
        <label for="${id}">${by}</label></span>` : `<label for="${id}">${item.name} ${by}</label>`;
      return `<div class="sov-f" data-craft-row="${item.key}" data-building="${building}">${name}
      ${itemUsesHtml(settings, item)}
      <input type="checkbox" data-craft id="${id}"${making ? " checked" : ""}></div>${item.key === "beer" ? fieldHtml(fieldOf("gnomeBrew"), settings) : ""}`;
    }).join("");
    return `<div class="sov-f-block" data-key="craftedItems">${rows}</div>
    <button type="button" class="sov-link sov-unbuilt" hidden></button>
    <p class="sov-hint sov-craft-short"></p>`;
  }
  function craftingKeepHtml({ craftingExtra: extra }) {
    const rows = MINIMUM_KEYS.map((key) => {
      const inputs = ["amount", "percent"].map((as) => `<input type="number" data-extra-as="${as}"
        data-extra="${key}" min="0" step="1" value="${extra?.[as]?.[key] ?? 0}"
        aria-label="Extra ${PRODUCTION_LABEL[key]}, ${as}">`).join("");
      return `<tr><td>${productionLabel(key)}</td><td data-craft-use="${key}"></td><td>${inputs}</td>
      <td data-craft-keep="${key}"></td></tr>`;
    }).join("");
    return `<table class="sov-matrix sov-craft-keep"><thead><tr><th></th>
      <th title="What the ticked resources use per hour, rounded up.">Crafting uses</th>
      <th data-key="craftingExtra" title="Surplus to keep on top of what crafting uses.">Extra</th>
      <th title="What a sov plan must leave free per hour. Crafting is paid out of this, so only the extra builds up.">Keep</th>
    </tr></thead><tbody>${rows}</tbody></table>`;
  }
  function craftingHtml(settings) {
    return `<p class="sov-hint">Tick the resources in constant production. Costs are per hour at level 20.</p>
    ${craftedItemsHtml(settings)}
    <p class="sov-heading">Keep per Hour</p>
    ${fieldHtml(fieldOf("keepFromCrafting"), settings)}
    <p class="sov-hint sov-craft-off">Off: plans use Production\u2019s Keep per hour as typed.</p>
    <div class="sov-craft-on">${fieldHtml(fieldOf("craftingExtraAs"), settings)}
      ${craftingKeepHtml(settings)}</div>`;
  }
  function milsovFieldHtml(f, structure) {
    const opts = MILSOV_STRUCTURES.map((s) => `<option value="${s.key}"${s.key === structure ? " selected" : ""}>${s.unit}</option>`).join("");
    return `<div class="sov-f-block" data-key="${f.key}">
      ${fieldRowHtml({
      id: `sov-in-${f.key}`,
      label: escapeHtml(f.label),
      control: `<select data-key="${f.key}" id="sov-in-${f.key}"
          title="Built on the tiles the food plan leaves free, from what food leaves over, so it never costs tax.">
          <option value=""${structure ? "" : " selected"}>None \u2014 food only</option>${opts}</select>`
    })}
      <p class="sov-hint sov-milsov-building"></p>
    </div>`;
  }
  function terrainsFieldHtml(f, terrains, hook, idPrefix) {
    const rows = SETTLE_TERRAINS.map((t) => checkboxRowHtml({
      id: `${idPrefix}-${f.key}-${t.replaceAll(" ", "-")}`,
      label: escapeHtml(t),
      checked: terrains?.includes(t),
      hooks: ` ${hook}="${t}"`
    })).join("");
    return `<div class="sov-f-block" data-key="${f.key}"${attr("title", f.hint)}>
      <p class="sov-subheading">${escapeHtml(f.label)}</p>
      <div class="sov-terrains">${rows}</div>
    </div>`;
  }
  function subsectionHtml(f) {
    return f.subsection ? `<p class="sov-heading">${escapeHtml(f.subsection)}</p>` : "";
  }
  function mirrorFieldHtml(f, tab) {
    const id = `${f.type === "checkbox" ? "sov-cb" : "sov-in"}-${tab}-${f.key}`;
    const hook = "data-mirror-key";
    let control;
    if (f.type === "checkbox") control = `<input type="checkbox" ${hook}="${f.key}" id="${id}">`;
    else if (f.type === "select") control = selectHtml(f, hook, id);
    else control = numberInputHtml(f, hook, id);
    return fieldRowHtml({ id, label: escapeHtml(f.label), control, row: attr("title", f.hint) });
  }
  var fieldOf = (key) => SETTINGS_FIELDS.find((f) => f.key === key);
  function fieldHtml(f, settings) {
    const v = settings[f.key];
    switch (f.type) {
      case "checkbox":
        return checkboxFieldHtml(f, v);
      case "select":
        return selectFieldHtml(f, v);
      case "plots":
        return plotsFieldHtml(f, v);
      case "calibration":
        return calibrationFieldHtml(f, v);
      case "upkeepBuildings":
        return upkeepBuildingsFieldHtml(f, v);
      case "milsov":
        return milsovFieldHtml(f, v);
      case "caster":
        return casterFieldHtml(f, v);
      case "terrains":
        return terrainsFieldHtml(f, v, "data-terrain", "sov-cb-terrain");
      default:
        return numberFieldHtml(f, v ?? f.fallback);
    }
  }
  var SECTION_ICONS = {
    "Settle Tile": [ICONS.caravan],
    "City Food": [ICONS.food],
    Research: [ICONS.research],
    Production: BASIC_RESOURCES.map((res) => ICONS[res]),
    Crafting: [ICONS.bows, ICONS.swords],
    "City Buildings": [ICONS.troops, ICONS.mana],
    Sovereignty: [ICONS.sovereignty],
    "Site Filters": [ICONS.diplomacy]
  };
  function sectionHtml({ name, icons, sum, body }) {
    return `<details class="sov-sec" data-sec="${escapeHtml(name)}"><summary>
      <span class="sov-sec-ico">${icons.map((src) => `<img src="${src}" alt="">`).join("")}</span>
      <span class="sov-sec-name">${escapeHtml(name)}</span>
      <span class="sov-sum" data-sum="${escapeHtml(sum)}"></span>
      <span class="sov-chev">${GLYPHS.chevron}</span>
    </summary><div class="sov-sec-body">${body}</div></details>`;
  }
  function researchInUse(s) {
    return researchAt({ research: computeResearch(s), rpBonus: prestigeBonus(s, "research"), tax: 0 });
  }
  function sectionSummaryHtml(name, s) {
    switch (name) {
      case "Settle Tile": {
        const r = validatePlots(s.plots);
        return PLOT_KEYS.map((p) => `<img src="${PRODUCTION_ICONS[p]}" alt="">${r.plots[p]}`).join("") + (r.ok ? "" : ` <b class="sov-bad">${r.message}</b>`);
      }
      case "City Food": {
        const b = computeBOther(s);
        return `${b >= 0 ? "+" : ""}${b}% \xB7 eats ${count(s.cityConsumption)}/hr`;
      }
      case "Research":
        return `${count(Math.round(researchInUse(s)))}/hr${s.rpCalibration ? " \xB7 measured" : ""}`;
      case "Production": {
        const on = (o) => Object.values(o ?? {}).filter(Boolean).length;
        const [prestige, imports] = [s.prestige, s.resourceImports].map(on);
        const minimums = MINIMUM_KEYS.filter((k) => resourceMinimum(s, k)).length;
        const boosters = on(s.resourceBoosters) + (s.flourMill ? 1 : 0);
        return [
          boosters && plural(boosters, "booster"),
          prestige && `prestige \xD7${prestige}`,
          minimums && plural(minimums, "minimum"),
          imports && plural(imports, "import")
        ].filter(Boolean).join(" \xB7 ") || "none set";
      }
      case "City Buildings": {
        const n = Object.values(s.upkeepBuildings ?? {}).reduce((a, v) => a + v, 0);
        return n ? plural(n, "building") : "none";
      }
      case "Crafting": {
        const names = CRAFTED_ITEMS.filter((i) => s.craftedItems?.[i.key]).map((i) => i.name);
        return names.length > 3 ? `${names.length} resources` : names.join(", ") || "none";
      }
      case "Sovereignty": {
        const structure = MILSOV_STRUCTURES.find((m) => m.key === s.milsovStructure);
        return [
          `radius ${s.rClaim}`,
          escapeHtml(structure?.name ?? "food only")
        ].filter(Boolean).join(" \xB7 ");
      }
      case "Site Filters": {
        const terrains = (list) => list.length > 1 ? `${list.length} terrains` : list[0];
        const around = s.surroundTerrains ?? [];
        return [
          `tax \u2265 ${s.tMin}%`,
          s.milsovStructure && s.milsovMinBonus > 0 && `military \u2265 ${s.milsovMinBonus}%`,
          `apart ${s.dOther}/${s.dOwn}/${s.dAlliance}`,
          s.plotMatch === "all" && `plots ${PLOT_KEYS.map((p) => s.plots[p]).join("|")}`,
          s.plotMatch === "food" && plural(s.plots.food, "food plot"),
          terrains(s.siteTerrains ?? []),
          around.length && s.surroundMin > 0 && `${s.surroundMin}/8 around ${terrains(around)}`
        ].filter(Boolean).join(" \xB7 ");
      }
      default:
        return "";
    }
  }
  function profileBarHtml() {
    return `<div class="sov-profile-bar">
      ${fieldRowHtml({
      id: "sov-in-profile",
      label: "Configuring",
      control: '<select class="sov-profile" id="sov-in-profile"></select>'
    })}
      <button type="button" class="sov-profile-remove sec" hidden>Remove</button>
    </div>
    <p class="sov-hint sov-profile-hint"></p>
    <div class="sov-to-check" hidden><span></span>
      <button type="button" class="sov-checked sec">Looks Right</button></div>
    <button type="button" class="sov-import-open sec"
      title="Fill your towns\u2019 profiles from what the game has loaded: settle plots, booster buildings, the Flourmill and City Buildings. Nothing else in a profile you already have changes.">Read Towns from the Game</button>
    <div class="sov-import" hidden></div>
    <p class="sov-hint sov-import-note"></p>`;
  }
  function importListHtml(rows) {
    const items = rows.map((r) => {
      const what = r.changes === null ? "new profile" : r.changes.length ? r.changes.join(", ") : "no change";
      const id = `sov-cb-import-${r.key.replace("|", "_")}`;
      return `<div class="sov-import-row">${checkboxRowHtml({
        id,
        label: escapeHtml(r.label),
        checked: r.ticked,
        hooks: ` data-import="${escapeHtml(r.key)}"`
      })}<p class="sov-hint">${escapeHtml(what)}</p></div>`;
    }).join("");
    return `<p class="sov-heading">Read towns from the game</p>${items}
    <p class="sov-hint">Nothing else in a profile you already have changes. Number of Cities becomes ${rows.length}.</p>
    <div class="sov-toolbar"><button type="button" class="sov-import-go">Import Ticked Towns</button>
      <button type="button" class="sov-import-cancel sec">Cancel</button></div>`;
  }
  function profileOptionsHtml(profiles, gameTowns2 = []) {
    const option = (value, label) => optionHtml(value, label, value === (profiles.active ?? ""));
    const saved = Object.keys(profiles.towns ?? {}).map((key) => [key, profileLabel(profiles, key)]).sort((a, b) => a[1].localeCompare(b[1]));
    const unsaved2 = gameTowns2.filter((t) => !profiles.towns?.[t.key]);
    return [
      option("", profileLabel(profiles, null)),
      saved.length ? `<optgroup label="Your towns">${saved.map(([key, label]) => option(key, label)).join("")}</optgroup>` : "",
      unsaved2.length ? `<optgroup label="As the game has them">${unsaved2.map((t) => option(t.key, `${t.name} (${t.key})`)).join("")}</optgroup>` : ""
    ].join("");
  }
  function profileHintText(profiles) {
    if (profiles.towns?.[profiles.active]) {
      return "This town\u2019s own settings. Number of Cities and Treat Your Own Claims as Available are shared.";
    }
    return townAt(profiles, profiles.active) ? "Read from the game as the town is now. Nothing is saved for it until you change something here." : "Used by Site Search, and by Optimal Sovereignty for any tile that is not one of your towns. Pick a town above to configure it.";
  }
  function toCheckText(keys) {
    const names = keys.map(fieldOf).map((f) => f.short ?? f.label.replace(/ \(.*/, ""));
    return names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names.join("");
  }
  function calculatedFoodText(town, consumption) {
    if (!town) return "";
    const left = [...new Set(town.uncounted)].map((name) => `${town.uncounted.filter((n) => n === name).length} ${name}`);
    return `Calculated population with current buildings at level 20${town.population === consumption ? "" : `: ${count(town.population)}`}.${left.length ? ` Slots not counted: ${left.join(", ")}.` : ""}`;
  }
  var POPULATION_NOTE = '<p class="sov-hint sov-calc-note"></p><p class="sov-hint sov-pop-note" hidden title="The population now, from the game\u2019s Taxation, Resources or Castle page. Plans are for the grown city, so Food Consumed per Hour stays as you set it."></p>';
  var GROUP_HTML = { Production: productionMatrixHtml, Crafting: craftingHtml };
  function settingsFormHtml(settings) {
    const groups = [];
    for (const f of SETTINGS_FIELDS) {
      if (f.menu) continue;
      if (!groups.length || groups.at(-1).name !== f.group) groups.push({ name: f.group, fields: [] });
      groups.at(-1).fields.push(f);
    }
    const body = groups.map((g) => {
      const fields = GROUP_HTML[g.name]?.(settings) ?? g.fields.map((f) => subsectionHtml(f) + fieldHtml(f, settings) + (f.key === "cityConsumption" ? POPULATION_NOTE : "")).join("");
      const extra = g.fields.some((f) => f.key === "isCapital") ? '<div class="sov-derived"></div><p class="sov-derived-food"></p>' : "";
      return sectionHtml({
        name: g.name,
        icons: SECTION_ICONS[g.name] ?? [],
        sum: g.name,
        body: fields + extra
      });
    }).join("");
    return `<form class="sov-form" autocomplete="off">
      ${body}
      <div class="sov-form-foot"><button type="button" class="sov-reset sec">Reset to Defaults</button>
        <span class="sov-hint">Saved in this browser as you edit.</span></div>
      <p class="sov-hint sov-store-note"></p>
    </form>`;
  }
  function settingsMenuHtml(settings) {
    const fields = SETTINGS_FIELDS.filter((f) => f.menu);
    const rows = fields.map((f) => fieldHtml(f, settings)).join("");
    return `<h3>Settings</h3><form class="sov-menu-form" autocomplete="off">${rows}</form>
    <button type="button" class="sov-remove-towns"
      title="Clears every town\u2019s City Configuration, so you can read your towns from the game afresh. Site Search keeps its settings.">Remove All Town Profiles</button>`;
  }
  function changelogHtml(entries) {
    const versions = entries.map((v) => {
      const date = v.date ? `<span class="sov-changelog-date">${escapeHtml(v.date)}</span>` : "";
      const changes = v.changes.map((c) => `<li>${escapeHtml(c)}</li>`).join("");
      return `<h4>${escapeHtml(v.version)}${date}</h4><ul>${changes}</ul>`;
    }).join("");
    return `<h3>Changelog</h3><div class="sov-changelog-body">${versions}</div>`;
  }
  function focusRadiusTitle(rClaim) {
    return `How far out sovereignty may be placed. Blank follows City Configuration, currently ${rClaim}.`;
  }
  function floorHtml({ goal, value, placeholder, hooks, label }) {
    const military = goal === "military";
    return `<input type="number" ${hooks} min="0" max="${military ? 100 : 1e3}" step="1"
        placeholder="${escapeHtml(placeholder ?? "\u2014")}"${attr("value", value)} aria-label="Least ${military ? "tax" : "troop production bonus"} for ${escapeHtml(label)}">
      ${military ? '<span class="sov-together-unit">% tax</span>' : '<span class="sov-together-unit" title="The bonus military sovereignty gives the speed a town trains troops">% troop production</span>'}`;
  }
  function togetherTownsHtml(rows, defaults) {
    if (!rows.length) {
      return '<p class="sov-hint">None of your towns is on screen. Move the map, or add a tile from it.</p>';
    }
    const blanks = [["tax", "Most Tax"], ["military", "Most Military"]].map(([goal, name], i) => `
    <div class="sov-together-row sov-together-default">
      <span class="sov-together-blank"${i ? "" : ' title="Each figure applies to the towns of that goal whose own box is blank."'}>${i ? "" : "Blank boxes"}</span><span>${name}</span>
      ${floorHtml({
      goal,
      value: defaults[goal],
      hooks: `data-together-default="${goal}"`,
      label: `${name} towns left blank`
    })}
    </div>`).join("");
    const items = rows.map((r) => {
      const id = `sov-cb-together-${r.key.replace("|", "_")}`;
      const goal = (value, label) => optionHtml(value, label, r.goal === value);
      return `<div class="sov-together-row" data-town="${escapeHtml(r.key)}">
      <input type="checkbox" data-together="ticked" id="${id}"${r.ticked ? " checked" : ""}>
      <i class="sov-swatch" style="background:var(${r.colour})"></i>
      <label for="${id}" title="${escapeHtml(r.key)}">${escapeHtml(r.label)}</label>
      <select data-together="goal" aria-label="Goal for ${escapeHtml(r.label)}">${goal("tax", "Most Tax")}${goal("military", "Most Military")}</select>
      ${floorHtml({
        goal: r.goal,
        value: r.floor,
        placeholder: defaults[r.goal],
        hooks: 'data-together="floor"',
        label: r.label
      })}
      ${r.added ? `<button type="button" class="sov-together-drop sec" aria-label="Take ${escapeHtml(r.label)} off the list">\xD7</button>` : '<span class="sov-together-drop"></span>'}
    </div>`;
    }).join("");
    return `<div class="sov-together-row sov-together-head"><span></span><span></span>
      <span title="Your towns in the map's current view, then tiles added from the map. Untick a town to leave it out.">Towns</span>
      <span title="Where the town's ground goes once it keeps its minimum: to the most tax, or to the most troop production.">Goal</span>
      <span class="sov-together-keep" title="Kept before the goal takes the rest: a Most Tax town keeps this troop production bonus, a Most Military town this tax.">Keep at Least</span><span></span></div>${blanks}${items}`;
  }
  function togetherRunHtml(busy) {
    return busy ? '<i class="sov-spinner"></i>Planning\u2026' : `${GLYPHS.target}Plan Together`;
  }
  function focusFormHtml(focus, settings) {
    const f = { ...DEFAULT_FOCUS, ...focus };
    const rClaim = Math.round(settings?.rClaim ?? DEFAULT_SETTINGS.rClaim);
    return `<form class="sov-focus-form" autocomplete="off">
      <div class="sov-seg" role="group" aria-label="What to plan">
        <button type="button" data-mode="one" class="on" aria-pressed="true">One Town</button>
        <button type="button" data-mode="several" aria-pressed="false"
          title="Plan towns close enough to share ground together, so no tile is planned twice.">Several Towns</button>
      </div>
      <div class="sov-card">
        <div data-only="one">
        ${fieldRowHtml({
      id: "sov-in-town-pick",
      label: "One of Your Towns",
      control: '<select class="sov-town-pick" id="sov-in-town-pick"><option value="">\u2014</option></select>',
      row: ' title="Fills the coordinates from a town of yours on the map."'
    })}
        <div class="sov-f"><span>Coordinates</span>
          <span class="sov-xy">
            <input type="number" data-focus="x" step="1" placeholder="x" aria-label="x"${attr("value", f.x)}>
            <input type="number" data-focus="y" step="1" placeholder="y" aria-label="y"${attr("value", f.y)}>
            <span class="sov-or sov-map-only">or</span>
            <button type="button" class="sov-map-pick sov-map-only sec"
              title="Then click a tile on the World Map to fill these in and optimise it."
              data-label="Pick on map">Pick on map</button>
          </span></div>
        </div>
        <div data-only="several" hidden>
          <div class="sov-together-towns"></div>
          <p class="sov-hint">Each town plans on its own profile, keeps its minimum first, and
            gives the rest to its goal.</p>
          <p class="sov-map-only"><button type="button" class="sov-map-pick sec"
            title="Then click a tile on the World Map to plan a town there alongside yours."
            data-label="Add a Tile from the Map">Add a Tile from the Map</button></p>
        </div>
        ${fieldRowHtml({
      id: "sov-in-focus-radius",
      label: "Sovereignty Radius",
      control: `<input type="number" data-focus="radius" min="1" max="6" step="1"
            placeholder="${rClaim}"${attr("value", f.radius)} id="sov-in-focus-radius">`,
      row: ` data-radius-row title="${focusRadiusTitle(rClaim)}"`
    })}
        ${checkboxRowHtml({
      id: "sov-cb-focus-preserveSovereignty",
      label: "Preserve Existing Sovereignty",
      checked: f.preserveSovereignty,
      hooks: ' data-focus="preserveSovereignty"',
      row: ' title="On: the town here keeps its claims, and the plan pays only to raise them. Off: they are laid out afresh at full price."'
    })}
      </div>
      ${sectionHtml({
      name: "City Configuration",
      icons: SECTION_ICONS["Settle Tile"],
      sum: "Settle Tile",
      body: `${checkboxRowHtml({
        id: "sov-cb-focus-useConfiguredPlots",
        label: "Use the Plot Allocation from City Configuration",
        checked: f.useConfiguredPlots,
        hooks: ' data-focus="useConfiguredPlots"',
        row: ` title="On: plan on the allocation below, the tile as you will terraform it. Off: plan on the tile's ratings as they are today."`
      })}
        <div data-only="one">
        <div class="sov-f-block" title="${PLOTS_TITLE}">
          ${plotInputsHtml("data-mirror-plot", "sov-in-focus-plot", settings?.plots)}
          <div class="sov-plotbar"></div>
          <div class="sov-plot-sum"><span class="sov-plot-total"></span></div>
        </div>
        ${mirrorFieldHtml(SETTINGS_FIELDS.find((s) => s.key === "ownClaimsAvailable"), "focus")}
        <p class="sov-hint">Shared with City Configuration, like everything else the plan uses.</p>
        </div>`
    })}
      <div class="sov-run"><button type="button" class="sov-focus-run" data-only="one">${GLYPHS.target}Optimise</button><button type="button" class="sov-together-run" data-only="several"
        hidden>${togetherRunHtml(false)}</button></div>
    </form>
    <p class="sov-legend sov-map-note"></p>
    <div class="sov-focus-status"></div>
    <div class="sov-focus-out"></div>`;
  }
  function scanFormHtml() {
    const body = SETTINGS_FIELDS.filter((f) => f.group === "Site Filters").map((f) => subsectionHtml(f) + (f.type === "terrains" ? terrainsFieldHtml(f, [], "data-mirror-terrain", "sov-cb-scan-terrain") : mirrorFieldHtml(f, "scan"))).join("");
    return `<form class="sov-scan-form" autocomplete="off">${sectionHtml({
      name: "Site Filters",
      icons: SECTION_ICONS["Site Filters"],
      sum: "Site Filters",
      body: `${body}<p class="sov-hint">Shared with City Configuration.</p>`
    })}</form>`;
  }
  function capitalDerivedHtml(s) {
    return [
      ["Famine Management", FAMINE_MANAGEMENT, FAMINE_MANAGEMENT_CITIES],
      ["Soil Enrichment", SOIL_ENRICHMENT, SOIL_ENRICHMENT_CITIES]
    ].map(([name, bonus, need]) => {
      const active = s.isCapital && (s.cityCount ?? 1) >= need;
      const why = !s.isCapital ? "capital only" : `needs ${need} cities`;
      return `<span class="sov-chip ${active ? "sov-on" : "sov-off"}" title="${active ? "Active" : `Inactive: ${why}`}">${name} +${bonus}%</span>`;
    }).join("");
  }

  // src/ui/results.js
  function scanSummaryText(scan) {
    return `Centred on ${scan.x}|${scan.y} \xB7 ${count(scan.scanned)} tiles checked \xB7 ${count(scan.candidates)} site${scan.candidates === 1 ? "" : "s"} found`;
  }
  function militaryCellHtml(r) {
    const why = r.milsovBlocked ? `No military sovereignty fits here for free: ${MILSOV_BLOCKED_TEXT[r.milsovBlocked] ?? "nothing was left over"}.` : null;
    const bonus = r.milsovBonus ? `<b class="sov-mil-v">+${r.milsovBonus}%</b>` : `<span class="sov-dash"${attr("title", why)}>\u2013</span>`;
    const min = r.milsovMinTax == null ? "" : `<span class="sov-pill sov-pill-warn" title="${escapeHtml(`This site reaches your minimum military bonus (+${r.milsovMinBonusAt}%) at ${r.milsovMinTax.toFixed(0)}% tax, against the ${r.tMax.toFixed(0)}% it holds on food alone. Open the row and drag the tax slider to see the trade.`)}"><img src="${ICONS.troops}" alt="">min at ${r.milsovMinTax.toFixed(0)}%</span>`;
    return bonus + min;
  }
  function resultsHtml(results, summary, structure) {
    const head = `<p class="sov-meta">${GLYPHS.target}${summary}</p>
    <p class="sov-warn sov-stale" hidden>Settings changed since this scan. Scan again to update.</p>`;
    if (!results?.length) return `${head}<p class="sov-note">No available sites matched your settings.</p>`;
    const rows = results.slice(0, 200).map((r, n) => `
        <tr class="sov-row" data-n="${n}" tabindex="${n ? -1 : 0}">
          <td class="sov-at"><span class="sov-rank${n < 10 ? " sov-rank-top" : ""}">${n + 1}</span>${r.x}|${r.y}</td>
          <td class="sov-tax-cell"${Number.isFinite(r.tMaxExact) ? ` title="${r.tMaxExact.toFixed(2)}% before rounding down: tax is set in whole numbers."` : ""}><b>${Number.isFinite(r.tMax) ? r.tMax.toFixed(0) : r.tMax}%</b>${limitHtml(r)}</td>
          <td>${r.surplus ? count(Math.round(r.surplus.food)) : ""}</td>
          <td>${r.uRp.toFixed(0)}</td>
          <td>${count(Math.round(r.goldNet))}</td>
          <td class="sov-mil-cell">${militaryCellHtml(r)}</td>
        </tr>`).join("");
    return `
        ${head}
        <p class="sov-legend sov-map-note"></p>
        <table>
          <thead><tr><th>Site</th>
            <th title="The highest tax this site holds on food alone, and the icon of what stops it going higher">Max Tax</th>
            <th title="Spare food per hour at that tax">Food</th>
            <th title="Research per hour the claims cost">Research</th>
            <th title="Gold per hour after claim upkeep">Gold/hr</th>
            <th title="Bonus to ${unitProductionText(structure)}. It costs this site no tax.">Military</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`;
  }
  function skippedHtml({ incomplete, milsovShort }, settings) {
    return [
      incomplete && `${plural(incomplete, "site")} skipped: their claims run off screen. Zoom out
      and scan again.`,
      milsovShort && `${plural(milsovShort, "site")} hidden: no tax down to ${settings.tMin}% reaches
      your Minimum Military Bonus of ${settings.milsovMinBonus}%.`
    ].filter(Boolean).map((line) => `<p class="sov-hint">${line}</p>`).join("");
  }

  // src/ui/grid.js
  var FOOD_ICON = `<img src="${ICONS.food}" alt="food">`;
  var CROSS = '<span class="sov-x">\u2715</span>';
  function gridCell({ cls, title, level, body, dx, dy, pick }) {
    return `<td class="sov-cell ${cls}${pick ? " sov-pick" : ""}"${pick ? ` data-dx="${dx}" data-dy="${dy}" tabindex="-1"` : ""} title="${escapeHtml(title)}">${level ? `<span class="sov-lv">${level}</span>` : ""}${body ? `<span class="sov-cv">${body}</span>` : ""}</td>`;
  }
  function descriptorText(tile) {
    if (typeof tile?.i !== "number" && !tile?.descriptor) return "";
    const d = tile?.descriptor ?? descriptorFor(tile.i);
    if (!d) return `Terrain ${tile.i} \u2014 unidentified`;
    const varies = d.nodeClass ? " (rating varies; not a fixed terrain)" : "";
    if (d.bonusUnread) return `${d.name}${varies} \u2014 bonus not read yet`;
    if (d.nodeClass) return `${d.name}${varies}`;
    if (!d.building) return `${d.name} \u2014 no sovereignty bonus`;
    return `${d.name}: +${d.bonus}% ${d.product} per level of ${d.building}`;
  }
  function claimCostText(t) {
    const held = t.held ?? 0;
    const rp = t.rp.toFixed(0);
    if (held > 0 && t.rp > 0) return `+${rp} RP/hr, raised from Sov ${roman(held)}`;
    if (held > 0) return "Already held at this level, no extra RP";
    return `${rp} RP/hr`;
  }
  function tip(head, ...lines) {
    return [head, ...lines].filter(Boolean).join("\n");
  }
  function planGridHtml(plan, geom) {
    const r = Math.max(1, Math.round(geom?.radius ?? 0) || spanOf(plan));
    const cx = geom?.x;
    const cy = geom?.y;
    const excluded = geom?.excluded ?? /* @__PURE__ */ new Set();
    const kept = new Map((geom?.kept ?? []).map((k) => [cellKey(k.dx, k.dy), k]));
    const pickable = !!geom?.pickable;
    const absolute = Number.isFinite(cx) && Number.isFinite(cy);
    const xLabel = (dx) => absolute ? String(cx + dx) : signed(dx);
    const yLabel = (dy) => absolute ? String(cy + dy) : signed(dy);
    const name = (dx, dy) => absolute ? `${cx + dx}|${cy + dy}` : `${signed(dx)},${signed(dy)}`;
    const specs = /* @__PURE__ */ new Map();
    let anyKept = false;
    const place = (t) => `${t.water ? "Water \xB7 food" : "Food"} ${t.food} \xB7 distance ${t.d.toFixed(2)}`;
    for (const t of plan.free ?? []) {
      const held = t.held ?? 0;
      if (held > 0) anyKept = true;
      specs.set(cellKey(t.dx, t.dy), held > 0 ? {
        cls: "sov-cell-kept",
        title: tip(
          `${name(t.dx, t.dy)} \u2014 Sov ${roman(held)} claim, kept as it is`,
          place(t),
          descriptorText(t)
        ),
        level: roman(held),
        body: "kept"
      } : {
        cls: t.water ? "sov-cell-free sov-cell-water" : "sov-cell-free",
        title: tip(
          `${name(t.dx, t.dy)} \u2014 ${t.relaid ? "Claimed, not used in this plan" : "Unclaimed"}`,
          place(t),
          descriptorText(t)
        ),
        body: `${FOOD_ICON} ${t.food}`
      });
    }
    for (const t of plan.tiles ?? []) {
      specs.set(cellKey(t.dx, t.dy), {
        cls: "sov-cell-food",
        title: tip(
          `${name(t.dx, t.dy)} \u2014 Sov ${roman(t.level)} food claim`,
          place(t),
          claimCostText(t),
          descriptorText(t)
        ),
        level: roman(t.level),
        body: `${FOOD_ICON} ${t.food}`
      });
    }
    for (const m of plan.milsov ?? []) {
      const structure = sovStructure(m);
      const icon = STRUCTURE_ICONS[structure.key];
      specs.set(cellKey(m.dx, m.dy), {
        cls: "sov-cell-mil",
        title: tip(
          `${name(m.dx, m.dy)} \u2014 Sov ${roman(m.sovLevel)} ${structure.military ? "military" : structure.name} claim`,
          `Level ${m.buildingLevel} ${structure.name} \xB7 ${count(structureUpkeep(m))}/hr upkeep`,
          `Distance ${m.d.toFixed(2)} \xB7 ${claimCostText(m)}`,
          descriptorText(m)
        ),
        level: roman(m.sovLevel),
        body: `${icon ? `<img src="${icon}" alt="${escapeHtml(structure.name)}">` : ""} L${m.buildingLevel}`
      });
    }
    const cell = (dx, dy) => {
      if (dx === 0 && dy === 0) {
        return gridCell({ cls: "sov-cell-town", title: `${name(0, 0)} \u2014 The town`, level: "TOWN" });
      }
      if (excluded.has(cellKey(dx, dy))) {
        return gridCell({
          cls: "sov-cell-out",
          title: tip(`${name(dx, dy)} \u2014 Crossed out`, pickable && "Click to put it back"),
          body: CROSS,
          dx,
          dy,
          pick: pickable
        });
      }
      const spec = specs.get(cellKey(dx, dy));
      if (!spec) {
        const k = kept.get(cellKey(dx, dy));
        if (k) {
          anyKept = true;
          return gridCell({
            cls: "sov-cell-kept",
            title: tip(
              `${name(dx, dy)} \u2014 Sov ${roman(k.level)} claim, kept as it is`,
              `Distance ${k.d.toFixed(2)} \xB7 ${k.rp.toFixed(0)} RP/hr`
            ),
            level: roman(k.level),
            body: "kept"
          });
        }
        return gridCell({ cls: "sov-cell-none", title: `${name(dx, dy)} \u2014 Not claimable`, body: CROSS });
      }
      return gridCell({ ...spec, dx, dy, pick: pickable });
    };
    const head = `<tr><th></th>${range(r).map((dx) => `<th>${xLabel(dx)}</th>`).join("")}</tr>`;
    const body = range(r).slice().reverse().map((dy) => `<tr><th>${yLabel(dy)}</th>${range(r).map((dx) => cell(dx, dy)).join("")}</tr>`).join("");
    return `<div class="sov-grid-wrap"><table class="sov-grid">
      <thead>${head}</thead><tbody>${body}</tbody></table></div>
    <div class="sov-keys">
      <span><i class="sov-sw sov-sw-food"></i>Food claim</span>
      <span><i class="sov-sw sov-sw-mil"></i>Military claim</span>${anyKept ? '<span><i class="sov-sw sov-sw-kept"></i>Kept claim</span>' : ""}
      <span><i class="sov-sw sov-sw-free"></i>Unclaimed</span>
      <span><i class="sov-sw sov-sw-out">\u2715</i>Unavailable</span>
    </div>
    <p class="sov-legend">I\u2013V claim level \xB7 L building level.${pickable ? " Click a tile to cross it out." : ""} Hover a tile for its terrain bonus.</p>`;
  }
  function range(r) {
    return Array.from({ length: 2 * r + 1 }, (_, i) => i - r);
  }
  function signed(v) {
    return `${v >= 0 ? "+" : ""}${v}`;
  }
  function spanOf(plan) {
    let span = 1;
    for (const t of [...plan.free ?? [], ...plan.tiles ?? [], ...plan.milsov ?? []]) {
      span = Math.max(span, Math.abs(t.dx), Math.abs(t.dy));
    }
    return span;
  }

  // src/ui/plan.js
  function milsovSplitText(plan) {
    const counts = /* @__PURE__ */ new Map();
    for (const m of plan.milsov) counts.set(m.buildingLevel, (counts.get(m.buildingLevel) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[0] - a[0]).map(([level, n]) => `${n}\xD7 Sov ${SOV_LEVEL_ROMAN[level - 1]}`).join(" + ");
  }
  function upkeepLimitHtml(plan) {
    if (plan?.resImpossible) {
      return `<p class="sov-flag">The settle allocation has no ${plan.resBinding} plots, so this
        upkeep cannot be paid at any tax.</p>`;
    }
    if (!Number.isFinite(plan?.resCeiling) || !(plan.resCeiling < plan.tMax)) return "";
    return `<p class="sov-hint">Upkeep limit: ${plan.resCeiling.toFixed(1)}% tax \u2014 above that, ${plan.resBinding} production no longer covers it.</p>`;
  }
  function milsovPlanHtml(plan) {
    if (!plan?.milsov?.length) return "";
    return `<p class="sov-mil"><b class="sov-mil-bonus">+${plan.milsovBonus}%</b>
    <span class="sov-mil-what">${unitProductionText(plan.milsov[0].structure)}</span>
    <span class="sov-hint">${escapeHtml(milsovSplitText(plan))}, upkeep ${count(plan.milsovUpkeep)}/hr of wood, clay, iron and stone.</span></p>`;
  }
  function surplusRows(surplus, binding, resBinding) {
    if (!surplus) return [];
    const rows = [
      { key: "food", icon: "food", label: PRODUCTION_LABEL.food },
      { key: "rp", icon: "research", label: PRODUCTION_LABEL.research },
      { key: "gold", icon: "gold", label: PRODUCTION_LABEL.gold },
      ...BASIC_RESOURCES.map((res) => ({
        key: res,
        icon: res,
        label: PRODUCTION_LABEL[res],
        basic: true
      }))
    ];
    return rows.map((r) => {
      const value = surplus[r.key] ?? 0;
      const base = surplus.base?.[r.key];
      const notes = [];
      if (binding === r.key || binding === "res" && r.key === resBinding) notes.push("binds");
      if (value < 0) notes.push("deficit");
      return {
        ...r,
        value,
        base,
        spent: Number.isFinite(base) ? base - value : void 0,
        note: notes.join(", ")
      };
    });
  }
  function taxTrack(runs) {
    const at = (tax) => `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${tax / 100})`;
    const stops = [];
    let from = 0;
    for (let t = 1; t <= runs.length; t++) {
      if (t < runs.length && runs[t] === runs[from]) continue;
      const colour = runs[from] ? "var(--tax-run)" : "var(--tax-loss)";
      stops.push(`${colour} ${at(from - 0.5)} ${at(t - 0.5)}`);
      from = t;
    }
    return `linear-gradient(90deg,${stops.join(",")})`;
  }
  function planBlockHtml({ base, plan, runs, geom }) {
    const slider = runs ? `<div class="sov-tax${plan.runs ? "" : " sov-tax-loss"}"
        title="Drag to trade tax for sovereignty. Green: the city pays its way. Red: something runs short.">
        <span class="sov-tax-label">Tax</span>
        <input type="range" class="sov-tax-range" min="0" max="100" step="1" value="${plan.tax}"
          aria-label="Tax" style="--track:${taxTrack(runs)}">
        <output class="sov-tax-at">${plan.tax.toFixed(0)}%</output>
      </div>` : "";
    return `${slider}<div class="sov-body-at">${detailBodyHtml(plan, base, geom)}</div>`;
  }
  function keptNote(r) {
    if (!r?.preserving) {
      if (!r?.released) return null;
      const one = r.released === 1;
      return {
        text: `${r.homeTown}\u2019s ${r.released} claim${one ? "" : "s"} here ${one ? "is" : "are"} planned afresh at full price.`,
        title: "Preserve Existing Sovereignty is off. Turn it on to plan around them."
      };
    }
    if (!r.preserveTown) {
      return { text: "No town here, so there is no sovereignty to preserve." };
    }
    const kept = r.kept;
    const parts = [];
    if (kept.claims.length) {
      parts.push(`Keeps ${r.preserveTown}\u2019s ${kept.claims.length} claim${kept.claims.length === 1 ? "" : "s"}: ${count(Math.round(kept.rp))} research and ${count(Math.round(kept.rp * CLAIM_GOLD_PER_RP))} gold an hour.`);
    }
    if (kept.unknownLevel) {
      parts.push(`${kept.unknownLevel} more, of a level that could not be read, are planned as bare ground.`);
    }
    if (kept.otherTown) {
      const one = kept.otherTown === 1;
      parts.push(`${kept.otherTown} claim${one ? "" : "s"} here belong${one ? "s" : ""} to another of your towns, and count as taken.`);
    }
    return {
      text: parts.join(" "),
      title: kept.claims.length ? "Their cost comes off the top, and their buildings stay, counted in the building cap and upkeep. The plan may raise a food claim to Sov V or a building of the military structure it plans, or build on an empty claim, paying only for the levels it adds." : void 0
    };
  }
  function claimHolderText(rd) {
    const holder = {
      Yours: "One of your towns",
      Alliance: "An alliance member",
      Confed: "A confederate"
    }[String(rd ?? "").trim()] ?? "Another player";
    return `${holder} holds sovereignty on this tile.`;
  }
  function focusResultHtml(r) {
    const notes = [r.plotNote && { text: r.plotNote }, keptNote(r)].filter((n) => n?.text);
    const warnings = [];
    if (!r.centre.isTown) {
      if (!r.centre.settleable) {
        warnings.push("This tile cannot be settled, so the plan below is for analysis only.");
      }
      if (r.centre.claimedBy) warnings.push(claimHolderText(r.centre.claimedBy));
    }
    const ceiling = r.holdsNoTax ? `<p class="sov-warn">This tile holds no tax \u2014 its ceiling is ${r.base.tMax.toFixed(0)}%, limited by ${escapeHtml(bindingLabel(r.base.binding).toLowerCase())}.</p>` : "";
    const chips = [
      r.holdsNoTax ? "" : `<span class="sov-chip" title="Highest tax this tile holds on food alone">max <b>${r.base.tMax.toFixed(0)}%</b>${limitHtml(r.base)}</span>`,
      `<span class="sov-chip" title="${r.radiusFromConfig ? "From City Configuration" : "As set above"}">radius ${r.radius}</span>`,
      `<span class="sov-chip" title="How many of the ${r.ring} surrounding tiles are claimable">${r.claimable}/${r.ring} claimable</span>`
    ].join("");
    return `<div class="sov-result-h"><span class="sov-xy-big">${r.x}|${r.y}</span>${chips}</div>
    ${warnings.map((w) => `<p class="sov-warn">${escapeHtml(w)}</p>`).join("")}
    ${ceiling}${notes.map((n) => `<p class="sov-note"${attr("title", n.title)}>${escapeHtml(n.text)}</p>`).join("")}
    <div class="sov-plan-block"></div>`;
  }
  var NOTE_PILLS = {
    binds: ["limit", "sov-pill-warn", "The ceiling that sets the tax: this production runs out first"],
    deficit: ["deficit", "sov-pill-bad", "The plan spends more than the city makes"]
  };
  function notePills(note) {
    return note.split(", ").filter((n) => NOTE_PILLS[n]).map((n) => {
      const [text, cls, title] = NOTE_PILLS[n];
      return ` <span class="sov-pill ${cls}" title="${title}">${text}</span>`;
    }).join("");
  }
  function useCellHtml(r) {
    if (!Number.isFinite(r.base)) return '<td class="sov-use"></td>';
    const share = r.base > 0 ? Math.min(1, Math.max(0, r.spent / r.base)) : 0;
    const cls = r.value < 0 ? " sov-bar-over" : share >= 0.95 ? " sov-bar-full" : "";
    return `<td class="sov-use"><div class="sov-bar${cls}"><i style="width:${(share * 100).toFixed(1)}%"></i></div>
    <span class="sov-use-txt">${count(Math.round(r.spent))} of ${count(Math.round(r.base))}</span></td>`;
  }
  function lossHtml(rows) {
    const short = rows.filter((r) => r.value < 0).map((r) => `<span class="sov-bad">${productionIcon(r.icon)}\u2212${count(Math.ceil(-r.value))} ${r.label.toLowerCase()}/hr</span>`);
    return `<p class="sov-short">${short.length ? short.join("") : '<span class="sov-bad">Below Keep per hour</span>'}</p>`;
  }
  function detailBodyHtml(plan, base, geom) {
    const atCeiling = plan.tax >= base.tMax;
    const rows = surplusRows(plan.surplus, atCeiling ? plan.binding : null, plan.resBinding);
    const num = (v) => Number.isFinite(v) ? count(Math.round(v)) : "";
    const balance = rows.length ? `<table class="sov-balance"><thead><tr><th>At ${plan.tax.toFixed(0)}% Tax</th>
        <th class="sov-use" title="What the plan and your buildings spend, against what the city produces">Spent of produced</th>
        <th>Net</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${productionLabel(r.icon)}${notePills(r.note)}</td>${useCellHtml(r)}
        <td class="${r.value < 0 ? "sov-bad" : "sov-ok"}">${num(r.value)}</td></tr>`).join("")}</tbody></table>` : "";
    const buildings = BASIC_RESOURCES.filter((res2) => plan.surplus?.buildingUpkeep?.[res2] > 0).map((res2) => `${num(plan.surplus.buildingUpkeep[res2])} ${PRODUCTION_LABEL[res2].toLowerCase()}`);
    const buildingNote = buildings.length ? `<p class="sov-hint">Spent includes ${buildings.join(", ")} per hour for your city's buildings.</p>` : "";
    const milPlan = plan.milsov.length ? milsovPlanHtml(plan) : plan.milsovBlocked ? `<p class="sov-flag">No military sovereignty fits at this tax \u2014 ${escapeHtml(MILSOV_BLOCKED_TEXT[plan.milsovBlocked] ?? "nothing was left over")}.</p>` : "";
    const res = upkeepLimitHtml(plan);
    const claimDelta = plan.tiles.length - base.tiles.length;
    const goldDelta = Math.round(plan.goldNet - base.goldNet);
    const delta = (v) => `${v >= 0 ? "+" : ""}${count(v)}`;
    const trade = plan.tax < base.tMax - 0.05 ? `<p class="sov-hint">Against the ${base.tMax.toFixed(1)}% ceiling, which fits ${base.milsovBonus ? `+${base.milsovBonus}%` : "no military bonus"}: ${delta(claimDelta)} food claims, ${delta(goldDelta)} gold/hr.</p>` : "";
    const short = plan.runs === false ? lossHtml(rows) : "";
    return `${short}${balance}${buildingNote}${milPlan}${res}${trade}${planGridHtml(plan, geom)}`;
  }
  function scoreCell(s) {
    if (!s.holds && !Number.isFinite(s.short)) {
      return '<span title="No tax keeps its minimums and pays its upkeep">runs at no tax</span>';
    }
    const figures = `${s.tax}% tax, +${s.milsovBonus}% ${unitProductionText(s.structure)}, ${count(s.goldNet)} gold/hr after claims`;
    if (!s.holds) {
      const of = s.goal === "military" ? "tax" : `${unitProductionText(s.structure)} bonus`;
      return `<span title="Short of its minimum ${of}. Closest plan: ${figures}">${Math.ceil(s.short)}% short</span>`;
    }
    return `<span title="${figures}">${s.goal === "military" ? `+${s.milsovBonus}%` : `${s.tax}%`}</span>`;
  }
  function cellRank(s) {
    if (!s.holds) return [0, -Math.ceil(s.short)];
    return [1, s.goal === "military" ? s.milsovBonus : s.tax];
  }
  function compareCells(a, b) {
    const [ra, rb] = [cellRank(a), cellRank(b)];
    for (let i = 0; i < ra.length; i++) {
      if (Math.abs(ra[i] - rb[i]) > 1e-9) return ra[i] > rb[i] ? 1 : -1;
    }
    return 0;
  }
  function togetherProgressHtml(towns) {
    return `<div class="sov-planning">
      <div class="sov-planning-h"><b>Planning ${towns} towns together</b>
        <button type="button" class="sov-planning-cancel sec">Cancel</button></div>
      <div class="sov-planning-tiles" title="The tiles more than one town could claim, each in the colour of the town holding it in the best split so far."></div>
      <div class="sov-planning-bar"></div>
      <p class="sov-hint sov-planning-text">Reading the map\u2026</p>
    </div>`;
  }
  function togetherProgressText(tried, shared) {
    return `Sharing out ${plural(shared, "tile")}: ${plural(tried, "split")} tried.`;
  }
  function togetherResultHtml(r, towns) {
    const moved = r.contested.filter((c) => c.to !== null && c.to !== c.nearest).length;
    const rows = r.towns.map((t, i) => {
      const c = compareCells(t.score, t.split);
      const vs = c > 0 ? ' class="sov-ok"' : c < 0 ? ' class="sov-bad"' : "";
      return `<tr><td><i class="sov-swatch" style="background:var(${towns[i].colour})"></i>${escapeHtml(towns[i].label)}</td><td>${scoreCell(t.alone)}</td><td>${scoreCell(t.split)}</td><td${vs}>${scoreCell(t.score)}</td></tr>`;
    }).join("");
    const folds = r.towns.map((t, i) => `<details class="sov-together-plan" data-i="${i}">
      <summary><i class="sov-swatch" style="background:var(${towns[i].colour})"></i><b>${escapeHtml(towns[i].label)}</b> ${t.x}|${t.y}</summary>
      <div class="sov-plan-block"></div></details>`).join("");
    return `<div class="sov-result-h"><span class="sov-chip">${plural(r.towns.length, "town")}</span>
      <span class="sov-chip" title="Tiles more than one of the towns could claim">${plural(r.contested.length, "shared tile")}</span>
      <span class="sov-chip" title="Shared tiles claimed by a town other than the nearest">${moved} moved</span></div>
    <table class="sov-together-table"><thead><tr><th>Town</th>
      <th title="Planned on its own, counting tiles another town may also claim">Alone</th>
      <th title="Each shared tile with the nearest town">Nearest</th>
      <th title="Shared tiles where they do the towns most good: first to towns short of their minimum, then to the weakest town. This is the plan on the map.">Together</th>
    </tr></thead><tbody>${rows}</tbody></table>
    <p class="sov-hint" title="A Most Military town shows its troop production bonus, and a town that cannot keep its minimum how far short it falls.">Open a town for its plan on its share of the ground. Its tax slider never takes tiles from the others.</p>
    ${folds}`;
  }

  // src/ui/plan-block.js
  function bindPlanBlock(scope, ctx, base, geom, onPlan) {
    const range2 = scope.querySelector(".sov-tax-range");
    if (!range2) return;
    const bar = scope.querySelector(".sov-tax");
    const at = scope.querySelector(".sov-tax-at");
    const body = scope.querySelector(".sov-body-at");
    range2.addEventListener("input", () => {
      const tax = Number(range2.value);
      at.textContent = `${tax.toFixed(0)}%`;
      const plan = planSiteAt(ctx, tax, { bestEffort: true });
      bar.classList.toggle("sov-tax-loss", !plan.runs);
      body.innerHTML = detailBodyHtml(plan, base, geom);
      onPlan(tax, plan);
    });
  }
  function mountPlanBlock(scope, state) {
    const excluded = /* @__PURE__ */ new Set();
    let tax = state.tax;
    let home = null;
    const keyOf = (cell) => cellKey(Number(cell.dataset.dx), Number(cell.dataset.dy));
    const picks = () => [...scope.querySelectorAll(".sov-pick")];
    const rove = () => {
      const cells = picks();
      (cells.find((c) => keyOf(c) === home) ?? cells[0])?.setAttribute("tabindex", "0");
    };
    const render = () => {
      let ctx = state.ctx;
      let base = state.base;
      if (excluded.size) {
        const usable = state.neighbours.filter((n) => !excluded.has(cellKey(n.dx, n.dy)));
        ctx = usable.length ? prepareSite({ neighbours: usable, settings: state.settings }) : null;
        base = ctx ? scoreSiteFrom(ctx) : null;
      }
      const geom = { ...state.geom, excluded, pickable: !!state.neighbours };
      if (!base) {
        const none = { tiles: [], free: [], milsov: [] };
        scope.innerHTML = `<p class="sov-flag">No plan holds with those tiles crossed out.</p>${planGridHtml(none, geom)}`;
        state.onPlan?.(none, geom);
        return;
      }
      let plan = base;
      let runs = null;
      if (ctx) {
        plan = planSiteAt(ctx, tax, { bestEffort: true });
        runs = taxesThatRun(ctx);
      }
      scope.innerHTML = planBlockHtml({ base, plan, runs, geom });
      bindPlanBlock(scope, ctx, base, geom, (t, p) => {
        tax = t;
        rove();
        state.onPlan?.(p, geom);
      });
      state.onPlan?.(plan, geom);
    };
    const draw = () => {
      render();
      rove();
    };
    const toggle = (cell) => {
      home = keyOf(cell);
      if (!excluded.delete(home)) excluded.add(home);
      draw();
      picks().find((c) => keyOf(c) === home)?.focus({ preventScroll: true });
    };
    scope.addEventListener("click", (e) => {
      const cell = e.target.closest(".sov-pick");
      if (cell && scope.contains(cell)) toggle(cell);
    });
    scope.addEventListener("focusin", (e) => {
      if (!e.target.classList.contains("sov-pick")) return;
      home = keyOf(e.target);
      for (const c of picks()) c.tabIndex = c === e.target ? 0 : -1;
    });
    scope.addEventListener("keydown", (e) => {
      const cell = e.target;
      if (!cell.classList.contains("sov-pick")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle(cell);
        return;
      }
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
      if (!step) return;
      e.preventDefault();
      const cells = picks();
      const span = Math.max(...cells.map((c) => Math.max(Math.abs(c.dataset.dx), Math.abs(c.dataset.dy))));
      let dx = Number(cell.dataset.dx);
      let dy = Number(cell.dataset.dy);
      while (Math.abs(dx) <= span && Math.abs(dy) <= span) {
        dx += step[0];
        dy += step[1];
        const to = cells.find((c) => keyOf(c) === cellKey(dx, dy));
        if (to) {
          to.focus();
          return;
        }
      }
    });
    draw();
  }
  function toggleDetail(row, result, scanSettings, onOptimise) {
    const next = row.nextElementSibling;
    if (next && next.classList.contains("sov-detail")) {
      next.remove();
      return;
    }
    const tr = document.createElement("tr");
    tr.className = "sov-detail";
    const settings = sitePlanSettings(scanSettings, result.rs);
    const ctx = result.neighbours ? prepareSite({ neighbours: result.neighbours, settings }) : null;
    const cell = document.createElement("td");
    cell.colSpan = 6;
    const actions = document.createElement("p");
    actions.className = "sov-detail-actions";
    actions.innerHTML = `<button type="button" class="sov-optimise sec">${GLYPHS.target}Optimise ${result.x}|${result.y} \u2192</button>`;
    actions.querySelector(".sov-optimise").addEventListener("click", () => onOptimise?.(result));
    const block = document.createElement("div");
    cell.append(actions, block);
    tr.append(cell);
    row.after(tr);
    mountPlanBlock(block, {
      neighbours: result.neighbours ?? null,
      settings,
      ctx,
      base: result,
      geom: { radius: Math.round(settings.rClaim), x: result.x, y: result.y },
      tax: result.tax
    });
  }

  // src/ui/focus-pane.js
  var TOWN_COLOURS = Array.from({ length: 8 }, (_, i) => `--town-${i + 1}`);
  function createFocusPane({
    pane,
    readSettings,
    settingsAt,
    townSettings,
    getPayload,
    whenViewLoaded: whenViewLoaded2,
    onFocusPlan,
    onPickOnMap,
    planTowns
  }) {
    const focusForm = pane.querySelector(".sov-focus-form");
    const status = pane.querySelector(".sov-focus-status");
    const out = pane.querySelector(".sov-focus-out");
    const townPick = focusForm.querySelector(".sov-town-pick");
    const townList = focusForm.querySelector(".sov-together-towns");
    const togetherRun = focusForm.querySelector(".sov-together-run");
    let refusedView = null;
    let stopWaiting = null;
    let stopFollowing = null;
    let stopPlanning = null;
    let mode = "one";
    const together = /* @__PURE__ */ new Map();
    const defaults = { tax: null, military: null };
    function syncFocusRadiusHint() {
      const { settings: s } = readSettings();
      const rClaim = Math.round(s.rClaim);
      focusForm.querySelector('[data-focus="radius"]').placeholder = String(rClaim);
      focusForm.querySelector("[data-radius-row]").title = focusRadiusTitle(rClaim);
      syncTownPicker();
    }
    function syncTownPicker() {
      const was = townPick.value;
      const payload = getPayload?.();
      const towns = payload ? ownTowns(payload) : [];
      townPick.innerHTML = towns.length ? `<option value="">\u2014</option>${towns.map((t) => `<option value="${t.x}|${t.y}">${escapeHtml(t.label)}</option>`).join("")}` : `<option value="">${payload ? "none on screen" : "no map data yet"}</option>`;
      if (was && towns.some((t) => `${t.x}|${t.y}` === was)) townPick.value = was;
    }
    function readFocus() {
      const raw = {};
      for (const key of ["x", "y", "radius"]) {
        raw[key] = focusForm.querySelector(`[data-focus="${key}"]`).value;
      }
      for (const key of ["useConfiguredPlots", "preserveSovereignty"]) {
        raw[key] = focusForm.querySelector(`[data-focus="${key}"]`).checked;
      }
      return raw;
    }
    function onRefusedMove() {
      const { x, y } = refusedView;
      stopWaiting?.();
      stopWaiting = location.hash === mapHash(refusedView) ? whenViewLoaded2?.(refusedView, () => planAt(x, y)) : null;
      if (!stopWaiting) window.removeEventListener("hashchange", onRefusedMove);
      status.textContent = stopWaiting ? `Centring the map on ${x}|${y}; it is optimised once the map has loaded.` : `The map has moved. Optimise again to check ${x}|${y} on this view.`;
    }
    function stopRefusal() {
      window.removeEventListener("hashchange", onRefusedMove);
      stopWaiting?.();
      stopWaiting = null;
    }
    function fail2(message) {
      status.textContent = message;
      out.innerHTML = "";
      onFocusPlan?.(null);
    }
    const geomOf = (r) => ({ radius: r.radius, x: r.x, y: r.y, kept: r.kept?.claims });
    function mountResult(block, r, onPlan) {
      mountPlanBlock(block, {
        neighbours: r.neighbours,
        // The settings the plan was made with, which can differ from the form's.
        settings: r.settings,
        ctx: r.ctx,
        base: r.base,
        geom: geomOf(r),
        tax: r.plan.tax,
        onPlan
      });
    }
    function runFocus({ takeFocus = false } = {}) {
      stopRefusal();
      const { focus, errors } = parseFocus(readFocus());
      if (errors.length) {
        fail2(errors.join(" "));
        return;
      }
      const read = settingsAt(focus.x, focus.y);
      if (read.errors.length) {
        fail2(read.errors.join(" "));
        return;
      }
      const payload = getPayload?.();
      const result = focusSite({ payload, focus, settings: read.settings });
      if (!result.ok) {
        fail2(result.message);
        if (result.reason === "centre-missing" || result.reason === "incomplete") {
          const radius = focusRadius(focus, read.settings);
          refusedView = centredView(focus.x, focus.y, payload.zoom, radius);
          window.addEventListener("hashchange", onRefusedMove);
          status.insertAdjacentHTML("beforeend", `<p class="sov-map-only"><a class="sov-map-centre"
          href="${mapHash(refusedView)}">Centre the map on ${focus.x}|${focus.y}</a></p>`);
        }
        return;
      }
      status.textContent = `Planned on the ${read.label} profile.${read.toCheck ? ` Check its ${read.toCheck} in City Configuration.` : ""}`;
      out.innerHTML = focusResultHtml(result);
      mountResult(
        out.querySelector(".sov-plan-block"),
        result,
        (plan, geom) => onFocusPlan?.([{ plan, geom, colour: TOWN_COLOURS[0] }])
      );
      if (takeFocus) out.querySelector(".sov-tax-range")?.focus();
    }
    function list(x, y, label, added = false) {
      const key = `${x}|${y}`;
      if (!together.has(key)) {
        together.set(key, { key, x, y, label, ticked: true, goal: "tax", floor: null, added });
      }
    }
    function togetherRows() {
      const payload = getPayload?.();
      const onScreen2 = /* @__PURE__ */ new Set();
      for (const t of payload ? ownTowns(payload) : []) {
        onScreen2.add(`${t.x}|${t.y}`);
        list(t.x, t.y, t.name || `${t.x}|${t.y}`);
      }
      const rows = [...together.values()].filter((r) => r.added || onScreen2.has(r.key));
      const own = rows.filter((r) => !r.added).sort((a, b) => a.label.localeCompare(b.label));
      return [...own, ...rows.filter((r) => r.added)].map((r, i) => ({ ...r, colour: TOWN_COLOURS[i % TOWN_COLOURS.length] }));
    }
    function syncTogetherTowns() {
      townList.innerHTML = togetherTownsHtml(togetherRows(), defaults);
    }
    window.addEventListener("hashchange", () => {
      stopFollowing?.();
      stopFollowing = null;
      const view = hashView(location.hash);
      if (mode !== "several" || !view) return;
      const shown = getPayload?.();
      if (shown?.x === view.x && shown.y === view.y && shown.zoom === view.zoom) {
        syncTogetherTowns();
        return;
      }
      stopFollowing = whenViewLoaded2?.(view, () => {
        stopFollowing = null;
        syncTogetherTowns();
      }) ?? null;
    });
    function readFloor(el) {
      const v = clampNumber(el.value, { min: 0, max: Number(el.max), integer: true, fallback: null });
      el.value = v ?? "";
      return v;
    }
    function setMode(next) {
      mode = next;
      for (const b of focusForm.querySelectorAll("[data-mode]")) {
        const on = b.dataset.mode === next;
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", String(on));
      }
      for (const el of focusForm.querySelectorAll("[data-only]")) el.hidden = el.dataset.only !== next;
      if (next === "several") syncTogetherTowns();
      stopRefusal();
      endPlanning();
      fail2("");
    }
    function setPlanning(busy) {
      togetherRun.setAttribute("aria-disabled", String(busy));
      togetherRun.innerHTML = togetherRunHtml(busy);
    }
    function endPlanning() {
      if (!stopPlanning) return;
      stopPlanning();
      stopPlanning = null;
      setPlanning(false);
    }
    function showProgress({ tried, holders }, rows) {
      out.querySelector(".sov-planning-text").textContent = togetherProgressText(tried, holders.length);
      const strip = out.querySelector(".sov-planning-tiles");
      while (strip.childElementCount < holders.length) strip.append(document.createElement("i"));
      holders.forEach((i, n) => {
        strip.children[n].style.background = `var(${rows[i].colour})`;
      });
    }
    function runTogether2() {
      if (stopPlanning) return;
      const { focus } = parseFocus({ ...readFocus(), x: 0, y: 0 });
      const rows = togetherRows().filter((r) => r.ticked);
      if (rows.length < 2) {
        fail2("Tick at least two towns to plan together.");
        return;
      }
      const towns = [];
      const toCheck = [];
      for (const r of rows) {
        const read = townSettings(r.x, r.y);
        if (read.errors.length) {
          fail2(`${r.label} (${read.label} profile): ${read.errors.join(" ")}`);
          return;
        }
        const floor = r.floor ?? defaults[r.goal];
        if ((r.goal === "military" || floor) && !read.settings.milsovStructure) {
          fail2(`${r.label} needs a troop production bonus, but the ${read.label} profile places no military structure. Choose one under Sovereignty in City Configuration.`);
          return;
        }
        if (read.toCheck) toCheck.push(r.label);
        towns.push({ x: r.x, y: r.y, goal: r.goal, floor, settings: read.settings });
      }
      fail2("");
      out.innerHTML = togetherProgressHtml(rows.length);
      setPlanning(true);
      const onDone = (result) => {
        const takeFocus = togetherRun.matches(":focus");
        endPlanning();
        if (!result.ok) {
          fail2(result.message);
          return;
        }
        status.textContent = `Each town is planned on its own profile.${toCheck.length ? ` Bonuses to check in City Configuration: ${toCheck.join(", ")}.` : ""}`;
        out.innerHTML = togetherResultHtml(result, rows);
        const drawn = result.towns.map((t, i) => ({
          plan: t.plan,
          geom: geomOf(t),
          colour: rows[i].colour
        }));
        onFocusPlan?.(drawn);
        for (const fold of out.querySelectorAll(".sov-together-plan")) {
          fold.addEventListener("toggle", () => {
            const i = Number(fold.dataset.i);
            const block = fold.querySelector(".sov-plan-block");
            if (!fold.open || block.childElementCount) return;
            mountResult(block, result.towns[i], (plan, geom) => {
              drawn[i] = { ...drawn[i], plan, geom };
              onFocusPlan?.(drawn);
            });
          });
        }
        if (takeFocus) out.querySelector(".sov-together-plan summary")?.focus();
      };
      stopPlanning = planTowns({ payload: getPayload?.(), towns, focus }, {
        onProgress: (progress) => showProgress(progress, rows),
        onDone,
        onError: () => {
          endPlanning();
          fail2("The planning failed. The browser console has the error.");
        }
      });
    }
    out.addEventListener("click", (e) => {
      if (!e.target.closest(".sov-planning-cancel")) return;
      endPlanning();
      fail2("Planning cancelled.");
      togetherRun.focus();
    });
    function planAt(x, y, { takeFocus = false, ownPlots = false } = {}) {
      if (mode !== "one") setMode("one");
      if (ownPlots) focusForm.querySelector('[data-focus="useConfiguredPlots"]').checked = false;
      focusForm.querySelector('[data-focus="x"]').value = x;
      focusForm.querySelector('[data-focus="y"]').value = y;
      townPick.value = "";
      runFocus({ takeFocus });
    }
    townPick.addEventListener("pointerdown", syncTownPicker);
    townPick.addEventListener("focus", syncTownPicker);
    focusForm.addEventListener("change", (e) => {
      const el = e.target;
      const blank = el.dataset.togetherDefault;
      if (blank) {
        defaults[blank] = readFloor(el);
        for (const r of townList.querySelectorAll("[data-town]")) {
          if (together.get(r.dataset.town).goal !== blank) continue;
          r.querySelector('[data-together="floor"]').placeholder = defaults[blank] ?? "\u2014";
        }
        return;
      }
      const row = el.closest("[data-town]");
      if (row) {
        const town = together.get(row.dataset.town);
        const field = el.dataset.together;
        if (field === "ticked") town.ticked = el.checked;
        else if (field === "goal") {
          town.goal = el.value;
          town.floor = null;
          syncTogetherTowns();
          townList.querySelector(`[data-town="${town.key}"] [data-together="goal"]`).focus();
        } else if (field === "floor") {
          town.floor = readFloor(el);
        }
        return;
      }
      if (el.dataset.focus === "x" || el.dataset.focus === "y") {
        townPick.value = "";
        return;
      }
      if (!el.closest(".sov-town-pick") || !el.value) return;
      const [x, y] = el.value.split("|");
      focusForm.querySelector('[data-focus="x"]').value = x;
      focusForm.querySelector('[data-focus="y"]').value = y;
    });
    townList.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.target.type !== "number") return;
      e.preventDefault();
      const boxes = [...townList.querySelectorAll("input[type=number]")];
      const next = boxes[boxes.indexOf(e.target) + 1];
      if (next) {
        next.focus();
        next.select();
      } else {
        e.target.blur();
      }
    });
    focusForm.addEventListener("submit", (e) => e.preventDefault());
    focusForm.addEventListener("click", (e) => {
      const modeButton = e.target.closest("[data-mode]");
      const drop = e.target.closest("button.sov-together-drop");
      if (modeButton) {
        if (modeButton.dataset.mode !== mode) setMode(modeButton.dataset.mode);
      } else if (drop) {
        together.delete(drop.closest("[data-town]").dataset.town);
        syncTogetherTowns();
      } else if (e.target.closest(".sov-focus-run")) runFocus({ takeFocus: true });
      else if (e.target.closest(".sov-together-run")) runTogether2();
      else if (e.target.closest(".sov-map-pick")) onPickOnMap?.();
    });
    return {
      /** Bring the pane up to date as it is opened. */
      sync() {
        syncFocusRadiusHint();
        if (mode === "several") syncTogetherTowns();
      },
      planAt,
      /** A tile picked on the map: planned in One Town, added to the list in Several Towns. */
      pickAt(x, y) {
        if (mode === "one") {
          planAt(x, y);
          return;
        }
        list(x, y, `${x}|${y}`, true);
        syncTogetherTowns();
      },
      /** While a pick is armed, the pick buttons become its cancel button. */
      setPicking(armed) {
        for (const button of focusForm.querySelectorAll(".sov-map-pick")) {
          button.classList.toggle("sov-picking", armed);
          button.textContent = armed ? "Click a tile \xB7 Cancel" : button.dataset.label;
        }
      }
    };
  }

  // src/ui/panel.js
  var ABOUT_TIP = "Unofficial fan tool. Illyriad, its game data and the game\u2019s icon art are the intellectual property of Illyriad Games Limited \u2014 click for the licence and full copyright notice.";
  function createPanel({
    onScan,
    initialSettings,
    initialTowns,
    initialActive,
    onSettingsChange,
    getPayload,
    getGameTowns,
    whenViewLoaded: whenViewLoaded2,
    onSelect,
    onPaneShown,
    onFocusPlan,
    onPickOnMap,
    planTowns
  }) {
    const fonts = document.createElement("style");
    fonts.textContent = FONT_FACES;
    document.head.appendChild(fonts);
    const host = document.createElement("sov-scanner");
    host.style.setProperty("all", "initial", "important");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.appendChild(host);
    const style = document.createElement("style");
    style.textContent = CSS;
    shadow.appendChild(style);
    const root = document.createElement("div");
    root.className = "sov-panel";
    let profiles = {
      settings: initialSettings ?? DEFAULT_SETTINGS,
      towns: initialTowns ?? {},
      active: initialTowns?.[initialActive] ? initialActive : null
    };
    const opening = profileSettings(profiles);
    root.innerHTML = `
    <h2 title="Sovereignty Site Scanner \u2014 drag to move, click to collapse"><span
        class="sov-h2-inner">${APP_ICON_SVG}<span
        class="sov-title">Sovereignty Site Scanner <span class="sov-build"></span></span><span
      class="sov-h2-actions"><span class="sov-changelog" role="button" tabindex="0"
      title="Changelog" aria-label="Changelog" aria-expanded="false">${GLYPHS.changelog}</span><span
      class="sov-gear" role="button" tabindex="0"
      title="Settings" aria-label="Settings" aria-expanded="false">\u2699</span><a class="sov-about"
      href="https://github.com/Norris-A/Illyriad-Epic-Town-Scanner/blob/main/LICENSE"
      target="_blank" rel="noopener" title="${ABOUT_TIP}">\u24D8</a></span></span></h2>
    <nav class="sov-tabs">
      <button type="button" data-tab="scan" class="on">${GLYPHS.search}Site Search</button>
      <button type="button" data-tab="focus">${GLYPHS.target}Optimal Sovereignty</button>
      <button type="button" data-tab="config">${GLYPHS.city}City Configuration</button>
    </nav>
    <div class="sov-body">
      <section data-pane="scan">
        ${scanFormHtml()}
        <div class="sov-toolbar"><button class="sov-scan"
            title="Rank every tile on screen you could settle">${GLYPHS.search}Scan</button></div>
        <p class="sov-hint sov-scan-with">Scans with your <button type="button"
          class="sov-link sov-scan-settings">Site Search settings</button>.</p>
        <div class="sov-status"></div>
        <div class="sov-results"></div>
        <div class="sov-diagnostics"></div>
      </section>
      <section data-pane="focus" hidden>${focusFormHtml(DEFAULT_FOCUS, opening)}</section>
      <section data-pane="config" hidden>${profileBarHtml()}${settingsFormHtml(opening)}</section>
    </div>`;
    root.querySelector(".sov-build").textContent = false ? "dev" : "3.3.0";
    shadow.appendChild(root);
    const openSections = new Set(loadOpenSections());
    for (const sec of root.querySelectorAll(".sov-sec")) sec.open = openSections.has(sec.dataset.sec);
    root.addEventListener("toggle", (e) => {
      if (!e.target.classList?.contains("sov-sec")) return;
      if (e.target.open) openSections.add(e.target.dataset.sec);
      else openSections.delete(e.target.dataset.sec);
      saveOpenSections([...openSections]);
    }, true);
    const header = root.querySelector("h2");
    const { placeAtAnchor, takeDrag } = installDrag(root, header);
    let manualCollapsed = loadPanelCollapsed();
    let offMapExpandOverride = false;
    let paneShown2;
    const autoMinimizeOn = () => !!readSettings().settings.autoMinimizeOffMap;
    const currentlyOnMap = () => isWorldMapHash(globalThis.location?.hash);
    function shouldCollapse() {
      if (autoMinimizeOn() && !currentlyOnMap()) return !offMapExpandOverride;
      return manualCollapsed;
    }
    function applyCollapsed() {
      const collapsed = shouldCollapse();
      root.classList.toggle("sov-collapsed", collapsed);
      if (collapsed) closePopovers();
      placeAtAnchor();
      reportPane();
    }
    function reportPane() {
      const shown = root.classList.contains("sov-collapsed") ? null : root.querySelector("[data-pane]:not([hidden])").dataset.pane;
      if (shown === paneShown2) return;
      paneShown2 = shown;
      onPaneShown?.(shown);
    }
    function toggleCollapsed() {
      const next = !root.classList.contains("sov-collapsed");
      if (autoMinimizeOn() && !currentlyOnMap()) {
        offMapExpandOverride = !next;
      } else {
        manualCollapsed = next;
        savePanelCollapsed(next);
      }
      applyCollapsed();
    }
    window.addEventListener("hashchange", () => {
      offMapExpandOverride = false;
      applyCollapsed();
    });
    const $ = (sel) => root.querySelector(sel);
    const form = $(".sov-form");
    const populations = /* @__PURE__ */ new Map();
    const scanBtn = $(".sov-scan");
    function addPopover(className, html) {
      const el = document.createElement("div");
      el.className = className;
      el.hidden = true;
      el.innerHTML = html;
      shadow.appendChild(el);
      return el;
    }
    const gear = $(".sov-gear");
    const menu = addPopover("sov-menu", settingsMenuHtml(opening));
    const removeTowns = menu.querySelector(".sov-remove-towns");
    const changelog = addPopover("sov-menu sov-changelog-menu", changelogHtml(CHANGELOG));
    const popovers = [[gear, menu], [$(".sov-changelog"), changelog]];
    installTooltips(shadow);
    const containerFor = (f) => f.menu ? menu : form;
    let rendered = [];
    let scanSettings = null;
    let selected = null;
    header.addEventListener("click", (e) => {
      if (e.target.closest(".sov-about") || takeDrag()) return;
      toggleCollapsed();
    });
    scanBtn.addEventListener("click", onScan);
    const resultsEl = $(".sov-results");
    resultsEl.addEventListener("focusin", (e) => {
      if (!e.target.classList.contains("sov-row")) return;
      for (const r of resultsEl.querySelectorAll(".sov-row")) r.tabIndex = r === e.target ? 0 : -1;
    });
    resultsEl.addEventListener("keydown", (e) => {
      const row = e.target;
      if (e.key === "Escape") {
        const detail = row.closest(".sov-detail") ?? (row.nextElementSibling?.classList.contains("sov-detail") ? row.nextElementSibling : null);
        if (!detail) return;
        const owner = detail.previousElementSibling;
        detail.remove();
        owner.focus();
        return;
      }
      if (!row.classList.contains("sov-row")) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        row.click();
        return;
      }
      const rows = [...resultsEl.querySelectorAll(".sov-row")];
      const i = rows.indexOf(row);
      const to = rows[{ ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: rows.length - 1 }[e.key]];
      if (!to) return;
      e.preventDefault();
      to.focus();
    });
    function showTab(name) {
      root.querySelectorAll(".sov-tabs button").forEach((t) => {
        t.classList.toggle("on", t.dataset.tab === name);
      });
      root.querySelectorAll("[data-pane]").forEach((p) => {
        p.hidden = p.dataset.pane !== name;
      });
      if (name === "focus") focusPane.sync();
      reportPane();
    }
    root.querySelectorAll(".sov-tabs button").forEach((tab) => {
      tab.addEventListener("click", () => showTab(tab.dataset.tab));
    });
    function plotInputs() {
      const raw = {};
      for (const p of PLOT_KEYS) raw[p] = form.querySelector(`[data-plot="${p}"]`).value;
      return raw;
    }
    function plotErrors(plots) {
      const r = validatePlots(plots);
      return r.ok ? [] : [`Settle plots total ${r.total}, must be ${PLOT_TOTAL} (${r.message}).`];
    }
    function readSettings() {
      const errors = [];
      const out = {};
      for (const f of SETTINGS_FIELDS) {
        switch (f.type) {
          case "checkbox":
            out[f.key] = containerFor(f).querySelector(`input[data-key="${f.key}"]`).checked;
            break;
          case "select": {
            const v = containerFor(f).querySelector(`select[data-key="${f.key}"]`).value;
            out[f.key] = f.parse === "number" ? Number(v) : v;
            break;
          }
          case "plots": {
            const raw = plotInputs();
            out.plots = validatePlots(raw).plots;
            errors.push(...plotErrors(raw));
            break;
          }
          case "milsov":
            out.milsovStructure = parseMilsovStructure(
              form.querySelector(`select[data-key="${f.key}"]`).value
            );
            break;
          case "caster":
            out[f.key] = parseCaster(form.querySelector(`select[data-key="${f.key}"]`).value);
            break;
          case "calibration":
            out.rpCalibration = parseRpCalibration(
              form.querySelector('[data-cal="observedRpPerHour"]').value,
              form.querySelector('[data-cal="atTax"]').value,
              form.querySelector('[data-cal="prestige"]').checked
            );
            break;
          case "boosters": {
            const raw = {};
            for (const res of BASIC_RESOURCES) {
              raw[res] = form.querySelector(`[data-booster="${res}"]`).checked;
            }
            out.resourceBoosters = parseResourceBoosters(raw);
            break;
          }
          case "upkeepBuildings": {
            const raw = {};
            for (const el of form.querySelectorAll("[data-upkeep]")) {
              raw[el.dataset.upkeep] = el.value;
            }
            out.upkeepBuildings = parseUpkeepBuildings(raw);
            break;
          }
          case "prestige": {
            const raw = {};
            for (const key of PRESTIGE_KEYS) {
              raw[key] = form.querySelector(`[data-prestige="${key}"]`).checked;
            }
            out.prestige = parsePrestige(raw);
            break;
          }
          case "minimums": {
            const raw = {};
            for (const key of MINIMUM_KEYS) {
              raw[key] = form.querySelector(`[data-minimum="${key}"]`).value;
            }
            out.resourceMinimums = parseResourceMinimums(raw);
            break;
          }
          case "craftedItems": {
            const raw = {};
            for (const row of craftRows()) raw[craftRowItem(row)] = row.querySelector("[data-craft]").checked;
            out.craftedItems = parseCraftedItems(raw);
            break;
          }
          case "craftingExtra": {
            const raw = { amount: {}, percent: {} };
            for (const el of form.querySelectorAll("[data-extra]")) {
              raw[el.dataset.extraAs][el.dataset.extra] = el.value;
            }
            out.craftingExtra = parseCraftingExtra(raw);
            break;
          }
          case "imports": {
            const raw = {};
            for (const key of IMPORT_KEYS) {
              raw[key] = form.querySelector(`[data-import-of="${key}"]`).value;
            }
            out.resourceImports = parseResourceImports(raw);
            break;
          }
          case "terrains":
            out[f.key] = parseTerrains([...terrainInputs(f.key)].filter((el) => el.checked).map((el) => el.dataset.terrain));
            break;
          default:
            out[f.key] = clampNumber(containerFor(f).querySelector(`input[data-key="${f.key}"]`).value, f);
        }
      }
      return { settings: out, errors };
    }
    function writeSettings(s, { save = true } = {}) {
      for (const f of SETTINGS_FIELDS) {
        const v = s[f.key];
        switch (f.type) {
          case "checkbox":
            containerFor(f).querySelector(`input[data-key="${f.key}"]`).checked = !!v;
            break;
          case "select":
            containerFor(f).querySelector(`select[data-key="${f.key}"]`).value = String(v);
            break;
          case "plots":
            writePlots(v);
            break;
          case "milsov":
            form.querySelector(`select[data-key="${f.key}"]`).value = v ?? "";
            break;
          case "caster":
            syncCaster(v);
            break;
          case "calibration":
            form.querySelector('[data-cal="observedRpPerHour"]').value = v?.observedRpPerHour ?? "";
            form.querySelector('[data-cal="atTax"]').value = v?.atTax ?? 0;
            form.querySelector('[data-cal="prestige"]').checked = !!v?.prestige;
            break;
          case "boosters":
            for (const res of BASIC_RESOURCES) {
              form.querySelector(`[data-booster="${res}"]`).checked = !!v?.[res];
            }
            break;
          case "upkeepBuildings":
            for (const el of form.querySelectorAll("[data-upkeep]")) {
              el.value = v?.[el.dataset.upkeep] ?? 0;
            }
            break;
          case "prestige":
            for (const key of PRESTIGE_KEYS) {
              form.querySelector(`[data-prestige="${key}"]`).checked = !!v?.[key];
            }
            break;
          case "minimums":
            for (const key of MINIMUM_KEYS) {
              form.querySelector(`[data-minimum="${key}"]`).value = v?.[key] ?? 0;
            }
            break;
          case "craftedItems":
            for (const row of craftRows()) {
              const pick = row.querySelector("[data-craft-pick]");
              if (pick) ([...pick.options].find((o) => v?.[o.value]) ?? pick.options[0]).selected = true;
              row.querySelector("[data-craft]").checked = !!v?.[craftRowItem(row)];
            }
            break;
          case "craftingExtra":
            for (const el of form.querySelectorAll("[data-extra]")) {
              el.value = v?.[el.dataset.extraAs]?.[el.dataset.extra] ?? 0;
            }
            break;
          case "imports":
            for (const key of IMPORT_KEYS) {
              form.querySelector(`[data-import-of="${key}"]`).value = v?.[key] ?? 0;
            }
            break;
          case "terrains":
            for (const el of terrainInputs(f.key)) {
              el.checked = !!v?.includes(el.dataset.terrain);
            }
            break;
          default:
            containerFor(f).querySelector(`input[data-key="${f.key}"]`).value = v ?? f.fallback ?? "";
        }
      }
      refresh({ save });
      applyCollapsed();
    }
    function terrainInputs(key) {
      return form.querySelectorAll(`.sov-f-block[data-key="${key}"] [data-terrain]`);
    }
    const craftRows = () => form.querySelectorAll("[data-craft-row]");
    function craftRowItem(row) {
      return row.querySelector("[data-craft-pick]")?.value ?? row.dataset.craftRow;
    }
    let showUnbuilt = false;
    function syncCraftedItems(s, built) {
      let unbuilt = 0;
      for (const row of craftRows()) {
        const item = CRAFTED_ITEMS.find((i) => i.key === craftRowItem(row));
        const making = s.craftedItems[item.key];
        const missing = !!built && !making && !built.includes(row.dataset.building);
        if (missing) unbuilt++;
        row.hidden = missing && !showUnbuilt;
        row.classList.toggle("sov-has", making);
        row.querySelector(".sov-uses").outerHTML = itemUsesHtml(s, item);
      }
      form.querySelector('.sov-f[data-key="gnomeBrew"]').hidden = !s.craftedItems.beer;
      const more = form.querySelector(".sov-unbuilt");
      more.hidden = !unbuilt;
      more.textContent = `${showUnbuilt ? "Hide" : "Show"} ${unbuilt} not built in this town`;
      form.querySelector(".sov-craft-short").textContent = craftingShortText(s);
    }
    function syncCraftingKeep(s) {
      const on = s.keepFromCrafting;
      form.querySelector(".sov-craft-off").hidden = on;
      form.querySelector(".sov-craft-on").hidden = !on;
      form.querySelector(".sov-craft-note").innerHTML = craftingNoteHtml(on);
      form.querySelector('th[data-key="craftingExtra"]').textContent = s.craftingExtraAs === "percent" ? "Extra %" : "Extra";
      for (const el of form.querySelectorAll("[data-extra]")) {
        el.hidden = el.dataset.extraAs !== s.craftingExtraAs;
      }
      for (const key of MINIMUM_KEYS) {
        const { use, keep } = craftingKeep(s, key);
        form.querySelector(`[data-craft-use="${key}"]`).textContent = count(use);
        form.querySelector(`[data-craft-keep="${key}"]`).textContent = count(keep);
        form.querySelector(`[data-minimum="${key}"]`).hidden = on;
        const shown = form.querySelector(`[data-auto-keep="${key}"]`);
        shown.hidden = !on;
        shown.textContent = count(keep);
      }
    }
    function syncCaster(chosen) {
      form.querySelector('select[data-key="natureFrom"]').innerHTML = casterOptionsHtml(profiles, chosen);
    }
    function writePlots(plots) {
      for (const p of PLOT_KEYS) form.querySelector(`[data-plot="${p}"]`).value = plots?.[p] ?? 0;
    }
    function refresh({ save = true } = {}) {
      const { settings: edited } = readSettings();
      profiles = withEdit(profiles, edited);
      if (save) onSettingsChange?.(profiles);
      syncCaster(edited.natureFrom);
      const s = profileSettings(profiles);
      form.querySelector('select[data-key="geomancerRetreats"]').value = String(s.geomancerRetreats);
      const population = populations.get(profiles.active);
      const popNote = $(".sov-pop-note");
      popNote.hidden = population === void 0 || population === s.cityConsumption;
      popNote.textContent = popNote.hidden ? "" : `Now ${count(population)} in the game.`;
      const gameTown = profiles.active && getGameTowns?.().find((t) => t.key === profiles.active);
      form.querySelector(".sov-calc-note").textContent = calculatedFoodText(gameTown, s.cityConsumption);
      form.querySelector(".sov-reset").textContent = gameTown ? "Reset to Game Values" : "Reset to Defaults";
      const pending = bonusesToCheck(profiles);
      const toCheck = toCheckText(pending);
      $(".sov-to-check").hidden = !toCheck;
      $(".sov-to-check>span").textContent = `Not in the game\u2019s data: ${toCheck}. Check what this town has under City Food and Research.`;
      for (const key of TOWN_BONUSES) {
        form.querySelector(`[data-key="${key}"]`).classList.toggle("sov-unchecked", pending.includes(key));
      }
      form.querySelector('[data-key="natureFrom"]').classList.toggle(
        "sov-unchecked",
        pending.includes("naturesBounty") && s.naturesBounty && !s.natureFrom
      );
      const isTown = !!townAt(profiles, profiles.active);
      for (const sel of ['[data-sec="Site Filters"]', ".sov-prefill", ".sov-prefill-src"]) {
        form.querySelector(sel).hidden = isTown;
      }
      removeTowns.disabled = !Object.keys(profiles.towns).length;
      for (const f of SETTINGS_FIELDS) {
        if (!f.enabledWhen) continue;
        const on = f.enabledWhen(f.group === "Site Filters" ? siteSettings() : s);
        const wrap = form.querySelector(`[data-key="${f.key}"]`);
        wrap.classList.toggle("sov-gated", !on);
        wrap.querySelectorAll("input,select").forEach((el) => {
          el.disabled = !on;
        });
      }
      form.querySelector('.sov-override[data-key="rpCalibration"]').classList.toggle("sov-override-on", !!s.rpCalibration);
      const plots = validatePlots(plotInputs());
      for (const total of root.querySelectorAll(".sov-plot-total")) {
        total.className = `sov-plot-total ${plots.ok ? "sov-ok" : "sov-bad"}`;
        total.textContent = `${plots.total} / ${PLOT_TOTAL} plots${plots.ok ? "" : ` \u2014 ${plots.message}`}`;
      }
      for (const bar of root.querySelectorAll(".sov-plotbar")) bar.innerHTML = plotBarHtml(plots.plots);
      for (const sum of root.querySelectorAll(".sov-sum")) {
        sum.innerHTML = sectionSummaryHtml(
          sum.dataset.sum,
          sum.dataset.sum === "Site Filters" ? siteSettings() : s
        );
      }
      const building = form.querySelector(".sov-milsov-building");
      const structure = SOV_STRUCTURE_BY_KEY[s.milsovStructure];
      building.hidden = !structure;
      building.textContent = structure ? `Uses the ${structure.name}.` : "";
      for (const el of form.querySelectorAll("[data-upkeep]")) {
        el.closest(".sov-f").classList.toggle("sov-has", Number(el.value) > 0);
      }
      syncCraftedItems(s, gameTown?.built);
      syncCraftingKeep(s);
      form.querySelector(".sov-derived").innerHTML = capitalDerivedHtml(s);
      const bOther = computeBOther(s);
      form.querySelector(".sov-derived-food").textContent = `Food production bonuses total ${bOther >= 0 ? "+" : ""}${bOther}%.`;
      const rp = Math.round(researchInUse(s)).toLocaleString("en-GB");
      form.querySelector(".sov-rp-read").textContent = s.rpCalibration ? `In use: ${rp} research per hour at 0% tax, from your reading.` : `In use: ${rp} research per hour at 0% tax, from the settings above.`;
      const sitePlots = validatePlots(profiles.settings.plots).ok;
      scanBtn.disabled = !sitePlots;
      scanBtn.title = sitePlots ? "" : `Site Search's settle plot allocation must sum to ${PLOT_TOTAL}`;
      profileRemove.hidden = !profiles.towns[profiles.active];
      $(".sov-profile-hint").textContent = profileHintText(profiles);
      root.classList.toggle("sov-no-map", !s.mapOverlay);
      host.dataset.theme = s.theme;
      markStale(siteSettings());
      for (const el of root.querySelectorAll("[data-mirror-key], [data-mirror-plot], [data-mirror-terrain]")) {
        const own = mirrored(el);
        if (el.type === "checkbox") el.checked = own.checked;
        else if (el.value !== own.value) el.value = own.value;
        el.disabled = own.disabled;
        el.closest(".sov-f")?.classList.toggle("sov-gated", own.disabled);
      }
    }
    function siteSettings() {
      return { ...profileSettings(profiles, null), ownClaimsAvailable: false };
    }
    function markStale(s) {
      const stale = $(".sov-stale");
      if (stale) stale.hidden = !scanSettingsDiffer(scanSettings, s);
    }
    function mirrored(el) {
      const { mirrorKey, mirrorPlot, mirrorTerrain } = el.dataset;
      if (mirrorKey) return form.querySelector(`:is(input,select)[data-key="${mirrorKey}"]`);
      if (mirrorPlot) return form.querySelector(`input[data-plot="${mirrorPlot}"]`);
      if (!mirrorTerrain) return null;
      const { key } = el.closest(".sov-f-block").dataset;
      return [...terrainInputs(key)].find((own) => own.dataset.terrain === mirrorTerrain);
    }
    for (const type of ["input", "change"]) {
      root.addEventListener(type, (e) => {
        const own = mirrored(e.target);
        if (!own) return;
        if (own.type === "checkbox") own.checked = e.target.checked;
        else own.value = e.target.value;
        own.dispatchEvent(new Event(type, { bubbles: true }));
      });
    }
    form.addEventListener("submit", (e) => e.preventDefault());
    $(".sov-scan-form").addEventListener("submit", (e) => e.preventDefault());
    form.addEventListener("input", () => refresh());
    form.addEventListener("change", (e) => {
      const el = e.target;
      if (el.dataset.plot) {
        el.value = validatePlots(plotInputs()).plots[el.dataset.plot];
      }
      refresh();
    });
    const profilePick = $(".sov-profile");
    const profileRemove = $(".sov-profile-remove");
    function syncProfilePicker() {
      profilePick.innerHTML = profileOptionsHtml(profiles, getGameTowns?.());
    }
    function showProfile(next, { save = true } = {}) {
      profiles = next;
      writeSettings(profileSettings(profiles), { save });
      syncProfilePicker();
    }
    function settingsAt(x, y) {
      const next = profilesAt(x, y);
      if (next.active !== profiles.active || next.draft !== profiles.draft) showProfile(next);
      return townSettings(x, y);
    }
    function profilesAt(x, y) {
      return withProfileAt(profiles, getGameTowns?.() ?? [], profileKey(x, y));
    }
    function townSettings(x, y) {
      const at = profilesAt(x, y);
      const settings = profileSettings(at);
      return {
        settings,
        errors: plotErrors(settings.plots),
        label: profileLabel(at, at.active),
        toCheck: toCheckText(bonusesToCheck(at))
      };
    }
    profilePick.addEventListener("pointerdown", syncProfilePicker);
    profilePick.addEventListener("focus", syncProfilePicker);
    profilePick.addEventListener("change", () => {
      showProfile(withProfileAt(profiles, getGameTowns?.() ?? [], profilePick.value));
    });
    $(".sov-checked").addEventListener("click", () => showProfile(withChecked(profiles)));
    $(".sov-scan-settings").addEventListener("click", () => {
      showProfile({ ...profiles, active: null });
      showTab("config");
    });
    profileRemove.addEventListener("click", () => {
      const label = profileLabel(profiles, profiles.active);
      if (!window.confirm(`Remove the profile for ${label}? Its settings cannot be brought back.`)) return;
      showProfile(withoutTown(profiles, profiles.active));
    });
    removeTowns.addEventListener("click", () => {
      const n = Object.keys(profiles.towns).length;
      if (!window.confirm(`Remove ${n === 1 ? "your town profile" : `all ${n} town profiles`}? Their settings cannot be brought back.`)) return;
      importBox.hidden = true;
      importNote.textContent = "";
      showProfile(withoutTowns(profiles));
    });
    const importBox = $(".sov-import");
    const importNote = $(".sov-import-note");
    let gameTowns2 = [];
    $(".sov-import-open").addEventListener("click", () => {
      gameTowns2 = getGameTowns?.() ?? [];
      importBox.hidden = !gameTowns2.length;
      importNote.textContent = gameTowns2.length ? "" : "The game has not loaded your towns yet. Open any Town page, then try again.";
      importBox.innerHTML = importListHtml(gameTowns2.map((t) => ({
        key: t.key,
        label: `${t.name} (${t.key})`,
        ticked: !profiles.towns[t.key]?.skipImport,
        changes: importChanges(profiles, t)
      })));
    });
    importBox.addEventListener("click", (e) => {
      if (e.target.closest(".sov-import-cancel")) {
        importBox.hidden = true;
        return;
      }
      if (!e.target.closest(".sov-import-go")) return;
      const picked = new Set([...importBox.querySelectorAll("[data-import]:checked")].map((el) => el.dataset.import));
      importNote.textContent = importSummary(profiles, gameTowns2, picked);
      importBox.hidden = true;
      showProfile(withGameTowns(profiles, gameTowns2, picked));
    });
    form.addEventListener("click", (e) => {
      if (e.target.closest(".sov-reset")) {
        const key = profiles.active;
        const reread = withProfileAt(withoutTown(profiles, key), getGameTowns?.() ?? [], key);
        if (reread.active) {
          showProfile(reread);
          return;
        }
        writeSettings(townAt(profiles, key) ? { ...profiles.settings, ...townPart(DEFAULT_SETTINGS) } : DEFAULT_SETTINGS);
      } else if (e.target.closest(".sov-prefill")) {
        prefill();
      } else if (e.target.closest(".sov-to-crafting")) {
        const crafting = form.querySelector('[data-sec="Crafting"]');
        crafting.open = true;
        crafting.scrollIntoView({ block: "start" });
        crafting.querySelector("summary").focus({ preventScroll: true });
      } else if (e.target.closest(".sov-unbuilt")) {
        showUnbuilt = !showUnbuilt;
        refresh({ save: false });
      }
    });
    menu.addEventListener("change", () => {
      const wasCollapsed = root.classList.contains("sov-collapsed");
      refresh();
      if (!currentlyOnMap()) offMapExpandOverride = !wasCollapsed;
      applyCollapsed();
    });
    function setPopoverOpen(button, popover, open) {
      if (open) {
        const b = button.getBoundingClientRect();
        const p = root.getBoundingClientRect();
        popover.hidden = false;
        popover.style.top = `${b.bottom + 4}px`;
        popover.style.left = `${Math.max(4, p.right - popover.offsetWidth)}px`;
      } else {
        popover.hidden = true;
      }
      button.setAttribute("aria-expanded", String(open));
    }
    function closePopovers() {
      for (const [button, popover] of popovers) setPopoverOpen(button, popover, false);
    }
    for (const [button, popover] of popovers) {
      const toggle = (e) => {
        e.stopPropagation();
        const open = popover.hidden;
        closePopovers();
        setPopoverOpen(button, popover, open);
      };
      button.addEventListener("click", toggle);
      button.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        toggle(e);
      });
    }
    document.addEventListener("pointerdown", (e) => {
      if (innerTarget(e).closest(".sov-menu,.sov-gear,.sov-changelog")) return;
      closePopovers();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePopovers();
    });
    function prefill() {
      const src = $(".sov-prefill-src");
      if (!selected || !selected.rs) {
        src.textContent = "Select a result first: Prefill copies its plot ratings.";
        return;
      }
      writePlots(selected.rs);
      refresh();
      src.textContent = `Prefilled from ${selected.x}|${selected.y} \u2014 ratings ${PLOT_KEYS.map((p) => selected.rs[p]).join("|")}.`;
    }
    function select(n) {
      selected = rendered[n] ?? null;
      root.querySelectorAll(".sov-row").forEach((r) => {
        r.classList.toggle("sov-selected", Number(r.dataset.n) === n);
      });
      if (selected) {
        $(".sov-prefill-src").textContent = selected.rs ? `Selected ${selected.x}|${selected.y} \u2014 ratings ${PLOT_KEYS.map((p) => selected.rs[p]).join("|")}.` : `Selected ${selected.x}|${selected.y} \u2014 no resource ratings in the payload for this tile.`;
        onSelect?.(selected);
      }
    }
    const focusPane = createFocusPane({
      pane: $('[data-pane="focus"]'),
      readSettings,
      settingsAt,
      townSettings,
      getPayload,
      whenViewLoaded: whenViewLoaded2,
      onFocusPlan,
      onPickOnMap,
      planTowns
    });
    function optimiseSite(result) {
      showTab("focus");
      focusPane.planAt(result.x, result.y, {
        takeFocus: true,
        ownPlots: scanSettings.plotMatch === "food"
      });
      $(".sov-focus-status").scrollIntoView({ block: "start" });
    }
    refresh({ save: false });
    syncProfilePicker();
    focusPane.sync();
    applyCollapsed();
    return {
      root,
      /** How the last load or save went; '' clears it. */
      setStoreNote(text) {
        $(".sov-store-note").textContent = text ?? "";
      },
      /** The profile being edited, as `{ settings, errors }`. */
      getSettings: readSettings,
      /** The colour a theme token holds in the theme showing now. */
      themeColour: (token) => getComputedStyle(host).getPropertyValue(token).trim(),
      setSettings: writeSettings,
      /** The profile Site Search scans on, as `{ settings, errors }`. */
      getSiteSettings() {
        const settings = siteSettings();
        return { settings, errors: plotErrors(settings.plots) };
      },
      /**
       * Load profiles saved elsewhere, keeping this panel on the profile it was
       * editing while that still exists.
       */
      setProfiles(next, { save = true } = {}) {
        const kept = { ...next, draft: profiles.draft };
        showProfile({ ...kept, active: townAt(kept, profiles.active) ? profiles.active : null }, { save });
      },
      setStatus(html) {
        root.querySelector(".sov-status").innerHTML = html;
      },
      /** Set a pane's line saying what the map shows; '' clears it. */
      setMapNote(pane, text, tooltip) {
        const note = $(`[data-pane="${pane}"] .sov-map-note`);
        if (!note) return;
        note.textContent = text;
        note.title = tooltip ?? "";
      },
      /**
       * @param {object[]} results ranked sites
       * @param {object} scan `{x, y, zoom, scanned, settings}`
       */
      renderResults(results, scan) {
        const el = root.querySelector(".sov-results");
        rendered = results;
        scanSettings = scan.settings;
        selected = null;
        const summary = { ...scan, candidates: results.length };
        $(".sov-prefill-src").textContent = "";
        el.innerHTML = resultsHtml(results, scanSummaryText(summary), scan.settings.milsovStructure);
        markStale(siteSettings());
        el.querySelectorAll(".sov-row").forEach((row) => {
          row.addEventListener("click", () => {
            select(Number(row.dataset.n));
            toggleDetail(row, results[Number(row.dataset.n)], scanSettings, optimiseSite);
          });
        });
        if (shadow.activeElement === scanBtn) el.querySelector(".sov-row")?.focus();
      },
      /**
       * Select the listed site at x|y and open its plan, as a row click does. False
       * when no row lists that tile.
       */
      selectSite(x, y) {
        const n = rendered.findIndex((r) => r.x === x && r.y === y);
        const row = n < 0 ? null : root.querySelector(`.sov-results .sov-row[data-n="${n}"]`);
        if (!row) return false;
        select(n);
        if (!row.nextElementSibling?.classList.contains("sov-detail")) {
          toggleDetail(row, rendered[n], scanSettings, optimiseSite);
        }
        row.scrollIntoView({ block: "nearest" });
        return true;
      },
      /** Note the population the game shows for town `key`, beside its Food Consumed per Hour. */
      setPopulation(key, population) {
        populations.set(key, population);
        refresh({ save: false });
      },
      pickAt: focusPane.pickAt,
      setPicking: focusPane.setPicking,
      /** Say how many sites the last scan left out, `counts` being skippedHtml's. */
      renderSkipped(counts) {
        $(".sov-diagnostics").innerHTML = skippedHtml(counts, scanSettings);
      }
    };
  }

  // src/overlay.js
  var MAP_HOST_ID = "mapDiv";
  var MAP_LAYER_IDS = ["mapTerrain", "mapGrid", "mapSov", "mapCities"];
  var fail = (reason) => ({ ok: false, reason });
  function mapGeometry({ view, hash, hostRect, layerRect }) {
    if (!isWorldMapHash(hash)) return fail("not-on-map");
    const { x, y, zoom } = view ?? {};
    if (!Number.isInteger(x) || !Number.isInteger(y) || !Number.isInteger(zoom) || zoom < 1) {
      return fail("no-view");
    }
    const named = hashView(hash);
    if (named && (named.x !== x || named.y !== y || named.zoom !== zoom)) {
      return fail("view-moved");
    }
    if (!hostRect) return fail("no-host");
    if (!layerRect) return fail("no-layer");
    const { width, height } = layerRect;
    if (width < 100) return fail("too-small");
    if (Math.abs(width - height) > Math.max(1, 5e-3 * width)) return fail("not-square");
    if (layerRect.left < hostRect.left - 1 || layerRect.top < hostRect.top - 1 || layerRect.right > hostRect.right + 1 || layerRect.bottom > hostRect.bottom + 1) {
      return fail("outside-host");
    }
    const span = 2 * zoom + 1;
    return {
      ok: true,
      left: layerRect.left,
      top: layerRect.top,
      size: width,
      offsetX: layerRect.left - hostRect.left,
      offsetY: layerRect.top - hostRect.top,
      centreX: x,
      centreY: y,
      zoom,
      span,
      pitch: width / span
    };
  }
  function tileAt(geom, clientX, clientY) {
    const col = Math.floor((clientX - geom.left) / geom.pitch);
    const row = Math.floor((clientY - geom.top) / geom.pitch);
    if (col < 0 || row < 0 || col >= geom.span || row >= geom.span) return null;
    return { x: geom.centreX - geom.zoom + col, y: geom.centreY + geom.zoom - row };
  }
  function squareBox(geom, x, y, radius) {
    return {
      left: (x - radius - geom.centreX + geom.zoom) * geom.pitch,
      top: (geom.centreY + geom.zoom - y - radius) * geom.pitch,
      size: (2 * radius + 1) * geom.pitch
    };
  }
  function tileBox(geom, x, y) {
    const col = x - geom.centreX + geom.zoom;
    const row = geom.centreY + geom.zoom - y;
    if (col < 0 || row < 0 || col >= geom.span || row >= geom.span) return null;
    return squareBox(geom, x, y, 0);
  }
  function planMarks(plan, geom) {
    const claims = /* @__PURE__ */ new Map();
    const claim = (t, kind, level) => claims.set(cellKey(t.dx, t.dy), kind && { kind, level });
    for (const t of plan.free ?? []) claim(t, t.held > 0 ? "kept" : null, t.held);
    for (const t of plan.tiles ?? []) claim(t, "food", t.level);
    for (const m of plan.milsov ?? []) claim(m, "mil", m.sovLevel);
    const kept = /* @__PURE__ */ new Map();
    for (const k of geom.kept ?? []) kept.set(cellKey(k.dx, k.dy), { kind: "kept", level: k.level });
    const marks = [];
    for (let dy = -geom.radius; dy <= geom.radius; dy++) {
      for (let dx = -geom.radius; dx <= geom.radius; dx++) {
        const key = cellKey(dx, dy);
        const mark = geom.excluded?.has(key) ? { kind: "out" } : claims.has(key) ? claims.get(key) : kept.get(key);
        if (mark) marks.push({ x: geom.x + dx, y: geom.y + dy, ...mark });
      }
    }
    return marks;
  }
  function parseCoords(text) {
    const m = /^\s*(-?\d+)\s*\|\s*(-?\d+)\s*$/.exec(String(text ?? ""));
    return m ? { x: Number(m[1]), y: Number(m[2]) } : null;
  }
  var CANVAS_ID = "sov-map-overlay";
  var RULER_ID = "mapCoords";
  var READOUT_ID = "coords";
  var TOP_COUNT = 10;
  var CLICK_SLOP = 4;
  var NUMERAL_PITCH = 20;
  function mapPalette(colour) {
    const claim = (kind) => ({ shade: colour(`--map-${kind}`), text: colour(`--map-${kind}-text`) });
    return {
      pick: colour("--map-pick"),
      ring: colour("--map-ring"),
      disc: colour("--map-disc"),
      text: colour("--map-text"),
      cross: colour("--map-cross"),
      food: claim("food"),
      mil: claim("mil"),
      kept: claim("kept")
    };
  }
  var CAPTURE_PASSIVE = { capture: true, passive: true };
  var ELSEWHERE = /* @__PURE__ */ new Set(["not-on-map", "view-moved"]);
  var MOVED_TEXT = "The map has moved; Scan again to number this view.";
  var NONE_TEXT = "None of the top ten is in the map\u2019s current view.";
  var PLAN_TEXT = "On the map: the plan is drawn inside its radius.";
  var PLANS_TEXT = "On the map: each town\u2019s plan is drawn inside its radius, its claims outlined in the town\u2019s colour.";
  var PLAN_MOVED_TEXT = "The map has moved; Optimise again to draw the plan on this view.";
  var OFF_TEXT = "The map markers are off: the game\u2019s map is not laid out the way this version expects. The results below are unaffected.";
  function paddingBox(el) {
    const b = el.getBoundingClientRect();
    const left = b.left + el.clientLeft;
    const top = b.top + el.clientTop;
    return { left, top, right: left + el.clientWidth, bottom: top + el.clientHeight };
  }
  function measureMap(view) {
    const host = document.getElementById(MAP_HOST_ID);
    const layer = host && MAP_LAYER_IDS.map((id) => document.getElementById(id)).find((el) => el?.parentElement === host && el.getBoundingClientRect().width > 0);
    return mapGeometry({
      view,
      hash: location.hash,
      hostRect: host ? paddingBox(host) : null,
      layerRect: layer?.getBoundingClientRect()
    });
  }
  function canvasOver(geom) {
    let canvas = document.getElementById(CANVAS_ID);
    if (!canvas) {
      const host = document.getElementById(MAP_HOST_ID);
      canvas = document.createElement("canvas");
      canvas.id = CANVAS_ID;
      const ruler = document.getElementById(RULER_ID);
      if (ruler?.parentElement === host) ruler.before(canvas);
      else host.append(canvas);
    }
    canvas.style.cssText = `position:absolute;left:${geom.offsetX}px;top:${geom.offsetY}px;width:${geom.size}px;height:${geom.size}px;pointer-events:none`;
    const ratio = window.devicePixelRatio || 1;
    const backing = Math.floor(geom.size * ratio);
    canvas.width = backing;
    canvas.height = backing;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return ctx;
  }
  function paintOutline(ctx, box, colour) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = colour;
    ctx.strokeRect(box.left + 1, box.top + 1, box.size - 2, box.size - 2);
  }
  function paintDisc(ctx, box, rank, picked, pal) {
    const d = Math.max(box.size - 2, 14);
    const cx = box.left + box.size / 2;
    const cy = box.top + box.size / 2;
    ctx.beginPath();
    ctx.arc(cx, cy, d / 2, 0, 2 * Math.PI);
    ctx.fillStyle = pal.disc;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = picked ? pal.pick : pal.ring;
    ctx.stroke();
    ctx.fillStyle = pal.text;
    ctx.font = `700 ${d >= 18 ? 11 : 10}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(rank), cx, cy);
  }
  function paintClaim(ctx, box, colours, numeral, outline, rim) {
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = colours.shade;
    ctx.fillRect(box.left, box.top, box.size, box.size);
    ctx.globalAlpha = 1;
    if (outline) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = outline;
      ctx.strokeRect(box.left + 1.5, box.top + 1.5, box.size - 3, box.size - 3);
    } else {
      ctx.lineWidth = 1;
      ctx.strokeStyle = colours.shade;
      ctx.strokeRect(box.left + 0.5, box.top + 0.5, box.size - 1, box.size - 1);
    }
    if (!numeral) return;
    const cx = box.left + box.size / 2;
    const cy = box.top + box.size / 2;
    ctx.font = "700 11px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 3;
    ctx.strokeStyle = rim;
    ctx.strokeText(numeral, cx, cy);
    ctx.fillStyle = colours.text;
    ctx.fillText(numeral, cx, cy);
  }
  function paintCross(ctx, box, colour) {
    const near = box.size / 4;
    const far = box.size - near;
    ctx.lineWidth = 2;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    ctx.moveTo(box.left + near, box.top + near);
    ctx.lineTo(box.left + far, box.top + far);
    ctx.moveTo(box.left + far, box.top + near);
    ctx.lineTo(box.left + near, box.top + far);
    ctx.stroke();
  }
  function paintPlan(ctx, geom, plan, boxOf, outlined, pal, own) {
    const square = squareBox(geom, plan.x, plan.y, plan.radius);
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1;
    ctx.strokeStyle = own;
    ctx.strokeRect(square.left + 0.5, square.top + 0.5, square.size - 1, square.size - 1);
    ctx.setLineDash([]);
    const numbered = geom.pitch >= NUMERAL_PITCH;
    for (const mark of plan.marks) {
      const box = boxOf(mark);
      if (!box) continue;
      if (mark.kind === "out") paintCross(ctx, box, pal.cross);
      else paintClaim(ctx, box, pal[mark.kind], numbered && roman(mark.level), outlined && own, pal.disc);
    }
    const centre = boxOf(plan);
    if (centre) paintOutline(ctx, centre, own);
  }
  function createOverlay({
    getView,
    onPickSite,
    onPickCentre,
    onPicking,
    onNote,
    whenViewLoaded: whenViewLoaded2,
    themeColour
  }) {
    let top = [];
    let selected = null;
    let moved = false;
    let marked = false;
    let plans = [];
    let picking = false;
    let pane = "scan";
    let press = null;
    let stopWaiting = null;
    let enabled = true;
    function note(...args) {
      if (enabled) onNote(...args);
    }
    function unpaint() {
      document.getElementById(CANVAS_ID)?.remove();
    }
    function stopWait() {
      stopWaiting?.();
      stopWaiting = null;
    }
    function listen() {
      const set = (target, type, fn, on, options) => {
        if (on) target.addEventListener(type, fn, options);
        else target.removeEventListener(type, fn, options);
      };
      const clicks = pane === "scan" && marked || picking;
      set(window, "hashchange", onMove, top.length || selected || plans.length || picking);
      set(document, "pointerdown", onPress, clicks, CAPTURE_PASSIVE);
      set(document, "pointerup", onRelease, clicks, CAPTURE_PASSIVE);
      if (!clicks) press = null;
    }
    function dropTop() {
      top = [];
      selected = null;
      moved = false;
      marked = false;
    }
    function setPicking(next) {
      if (next === picking) return;
      picking = next;
      listen();
      onPicking(next);
    }
    function forget() {
      dropTop();
      plans = [];
      stopWait();
      unpaint();
      setPicking(false);
      listen();
    }
    function leave() {
      const hadTop = top.length || selected;
      const hadPlan = plans.length;
      forget();
      if (hadTop) {
        moved = true;
        note("scan", MOVED_TEXT);
      }
      if (hadPlan) note("focus", PLAN_MOVED_TEXT);
    }
    function refuse(reason) {
      forget();
      note("scan", OFF_TEXT, reason);
      note("focus", OFF_TEXT, reason);
    }
    function noteTop(numbered, outlined) {
      if (selected && !outlined) {
        note("scan", `${selected.x}|${selected.y} is not in the map\u2019s current view.`);
      } else if (numbered) {
        note("scan", `On the map: the top ten are numbered \u2014 ${numbered} ${numbered === 1 ? "is" : "are"} in view. Click a numbered tile to open its row.`);
      } else {
        note("scan", top.length ? NONE_TEXT : moved ? MOVED_TEXT : "");
      }
    }
    function draw() {
      stopWait();
      if (!enabled) {
        unpaint();
        marked = false;
        listen();
        return;
      }
      const geom = measureMap(getView());
      if (geom.reason === "view-moved") {
        unpaint();
        marked = false;
        stopWaiting = whenViewLoaded2(hashView(location.hash), draw);
        if (stopWaiting) listen();
        else leave();
        return;
      }
      if (!geom.ok && !ELSEWHERE.has(geom.reason)) {
        refuse(geom.reason);
        return;
      }
      const boxOf = (t) => geom.ok ? tileBox(geom, t.x, t.y) : null;
      const discs = top.map((r, i) => ({ r, rank: i + 1, box: boxOf(r) })).filter((d) => d.box);
      const outline = selected && boxOf(selected);
      marked = !!(discs.length || outline);
      const planned = plans.some((p) => boxOf(p) || p.marks.some(boxOf));
      if (plans.length) {
        const away = plans.length === 1 ? `${plans[0].x}|${plans[0].y} is not` : "None of the towns is";
        note("focus", planned ? plans.length === 1 ? PLAN_TEXT : PLANS_TEXT : `${away} in the map\u2019s current view.`);
      }
      if (pane === "scan" ? marked : pane === "focus" && planned) {
        const ctx = canvasOver(geom);
        const pal = mapPalette(themeColour);
        if (pane === "focus") {
          for (const p of plans) paintPlan(ctx, geom, p, boxOf, plans.length > 1, pal, themeColour(p.colour));
        } else {
          if (outline) paintOutline(ctx, outline, pal.pick);
          for (const d of [...discs].reverse()) {
            paintDisc(ctx, d.box, d.rank, d.r.x === selected?.x && d.r.y === selected?.y, pal);
          }
        }
      } else {
        unpaint();
      }
      listen();
      noteTop(discs.length, !!outline);
    }
    function onMove() {
      setPicking(false);
      if (isWorldMapHash(location.hash)) draw();
      else leave();
    }
    function onPress(e) {
      const onMap = e.isPrimary && e.button === 0 && e.target instanceof Element && e.target.closest(`#${MAP_HOST_ID}`);
      press = onMap ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null;
    }
    function onRelease(e) {
      if (!press || e.pointerId !== press.id) return;
      const far = Math.hypot(e.clientX - press.x, e.clientY - press.y) > CLICK_SLOP;
      press = null;
      if (far) return;
      const geom = measureMap(getView());
      if (!geom.ok) {
        if (!ELSEWHERE.has(geom.reason)) refuse(geom.reason);
        return;
      }
      const tile = tileAt(geom, e.clientX, e.clientY);
      if (!tile) return;
      const readout = parseCoords(document.getElementById(READOUT_ID)?.textContent);
      if (readout && (readout.x !== tile.x || readout.y !== tile.y)) {
        refuse("coords-mismatch");
        return;
      }
      if (picking) {
        setPicking(false);
        onPickCentre(tile.x, tile.y);
      } else {
        onPickSite(tile.x, tile.y);
      }
    }
    function clearTop() {
      dropTop();
      if (pane === "scan") unpaint();
      listen();
      note("scan", "");
    }
    return {
      /** Number the first ten results. */
      showTop(results) {
        if (!results.length) {
          clearTop();
          return;
        }
        top = results.slice(0, TOP_COUNT);
        selected = null;
        moved = false;
        draw();
      },
      outline(result) {
        selected = result;
        draw();
      },
      /**
       * Draw the optimiser's plans, each `{ plan, geom, colour, moved }` with
       * `colour` a theme token and `moved` the tiles to dot; null removes them.
       */
      showPlans(next) {
        if (next?.length) {
          plans = next.map(({ plan, geom, colour }) => ({
            x: geom.x,
            y: geom.y,
            radius: geom.radius,
            colour,
            marks: planMarks(plan, geom)
          }));
          draw();
          return;
        }
        plans = [];
        if (pane === "focus") unpaint();
        listen();
        note("focus", "");
      },
      togglePick() {
        setPicking(!picking);
      },
      /** Show the open pane's marks; null shows none. Disarms a pick. */
      setPane(next) {
        pane = next;
        setPicking(false);
        if (top.length || selected || plans.length) draw();
      },
      clearTop,
      /** Follow the setting. Off hides the marks and disarms a pick; on shows them again. */
      setEnabled(on) {
        if (on === enabled) return;
        if (!on) {
          onNote("scan", "");
          onNote("focus", "");
          setPicking(false);
        }
        enabled = on;
        if (!on || top.length || selected || plans.length) draw();
      }
    };
  }

  // src/settings-store.js
  var STORAGE_KEY = "illyriad-sov-scanner.settings";
  var STORAGE_VERSION = 2;
  var MIGRATIONS = {
    // Version 1 had the Chancery as a tick-box; it is now a building count.
    1: ({ chancery, ...rest }) => ({
      ...rest,
      upkeepBuildings: { ...rest.upkeepBuildings, chanceryOfEstates: chancery ? 1 : 0 }
    })
  };
  function migrate(body, from) {
    let out = body;
    for (let v = from; v < STORAGE_VERSION; v++) {
      const step = MIGRATIONS[v];
      if (!step) break;
      out = step(out);
    }
    return out;
  }
  function sanitizeSettings(raw) {
    const src = raw && typeof raw === "object" ? raw : {};
    const out = {};
    for (const f of SETTINGS_FIELDS) {
      const v = src[f.key];
      const fallback = DEFAULT_SETTINGS[f.key];
      switch (f.type) {
        case "checkbox":
          out[f.key] = v === void 0 ? !!fallback : !!v;
          break;
        case "select": {
          const known = f.options.some((o) => String(o.value) === String(v));
          out[f.key] = known ? f.parse === "number" ? Number(v) : String(v) : fallback;
          break;
        }
        case "plots": {
          const r = validatePlots(v);
          out.plots = r.ok ? r.plots : { ...fallback };
          break;
        }
        case "milsov":
          out.milsovStructure = parseMilsovStructure(v);
          break;
        case "caster":
          out[f.key] = parseCaster(v);
          break;
        case "calibration":
          out.rpCalibration = parseRpCalibration(v?.observedRpPerHour, v?.atTax, v?.prestige);
          break;
        case "boosters":
          out.resourceBoosters = parseResourceBoosters(v);
          break;
        case "upkeepBuildings":
          out.upkeepBuildings = parseUpkeepBuildings(v);
          break;
        case "prestige":
          out.prestige = parsePrestige(v);
          break;
        case "minimums":
          out.resourceMinimums = parseResourceMinimums(v);
          break;
        case "craftedItems":
          out.craftedItems = parseCraftedItems(v);
          break;
        case "craftingExtra":
          out.craftingExtra = parseCraftingExtra(v);
          break;
        case "imports":
          out.resourceImports = parseResourceImports(v);
          break;
        case "terrains":
          out[f.key] = parseTerrains(v);
          break;
        default:
          out[f.key] = clampNumber(v, { ...f, fallback: f.fallback ?? fallback ?? 0 });
      }
    }
    return out;
  }
  function driftNote(stored) {
    const declared = SETTINGS_FIELDS.map((f) => f.key);
    const storedKeys = Object.keys(stored);
    const added = declared.filter((k) => !storedKeys.includes(k));
    const gone = storedKeys.filter((k) => !declared.includes(k));
    if (!added.length && !gone.length) return "";
    const parts = [];
    if (added.length) {
      parts.push(added.length > 1 ? `${added.length} new settings are at their defaults` : "1 new setting is at its default");
    }
    if (gone.length) parts.push(`${gone.length} no longer exist${gone.length > 1 ? "" : "s"}`);
    return `Settings restored from an older build \u2014 ${parts.join(", ")}.`;
  }
  function sanitizeTowns(raw) {
    const out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    for (const [key, town] of Object.entries(raw)) {
      if (!TOWN_KEY.test(key) || !town || typeof town !== "object") continue;
      const toCheck = TOWN_BONUSES.filter((k) => Array.isArray(town.toCheck) && town.toCheck.includes(k));
      out[key] = {
        name: typeof town.name === "string" ? town.name : "",
        settings: townPart(sanitizeSettings(town.settings)),
        ...toCheck.length && { toCheck },
        ...town.skipImport === true && { skipImport: true }
      };
    }
    return out;
  }
  function encodeSettings(settings, { towns = {}, active = null } = {}) {
    const kept = sanitizeTowns(towns);
    return JSON.stringify({
      version: STORAGE_VERSION,
      savedAt: (/* @__PURE__ */ new Date()).toISOString(),
      settings: sanitizeSettings(settings),
      towns: kept,
      active: kept[active] ? active : null
    });
  }
  function decodeSettings(text) {
    const none = { towns: {}, active: null };
    if (text === null || text === void 0 || text === "") return { settings: null, ...none, note: "" };
    const unreadable = () => ({
      settings: sanitizeSettings({}),
      ...none,
      note: "Saved settings were unreadable \u2014 defaults restored."
    });
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      return unreadable();
    }
    const body = parsed?.settings ?? parsed;
    if (!body || typeof body !== "object" || Array.isArray(body)) return unreadable();
    const towns = parsed?.settings ? sanitizeTowns(parsed.towns) : {};
    const profiles = { towns, active: towns[parsed?.active] ? parsed.active : null };
    const version = Number.isInteger(parsed?.version) ? parsed.version : STORAGE_VERSION;
    if (version > STORAGE_VERSION) {
      return {
        settings: sanitizeSettings(body),
        ...profiles,
        note: "Settings were saved by a newer build \u2014 what it knows and this one does not is at its default here."
      };
    }
    let migrated;
    try {
      migrated = migrate(body, version);
    } catch {
      migrated = body;
    }
    return { settings: sanitizeSettings(migrated), ...profiles, note: driftNote(migrated) };
  }
  function defaultStorage() {
    try {
      const ls = globalThis.localStorage;
      const probe = `${STORAGE_KEY}.probe`;
      ls.setItem(probe, "1");
      ls.removeItem(probe);
      return ls;
    } catch {
      return null;
    }
  }
  function createSettingsStore(storage = defaultStorage()) {
    const unavailable = !storage;
    return {
      load() {
        if (unavailable) {
          return {
            settings: sanitizeSettings({}),
            towns: {},
            active: null,
            note: "This browser is not allowing local storage, so settings last for this session only."
          };
        }
        try {
          return decodeSettings(storage.getItem(STORAGE_KEY));
        } catch {
          return {
            settings: sanitizeSettings({}),
            towns: {},
            active: null,
            note: "Saved settings could not be read \u2014 defaults restored."
          };
        }
      },
      save(settings, profiles) {
        if (unavailable) return "";
        try {
          storage.setItem(STORAGE_KEY, encodeSettings(settings, profiles));
          return "";
        } catch {
          return "Settings could not be saved \u2014 this browser refused the write.";
        }
      }
    };
  }

  // src/main.js
  var workerUrl = URL.createObjectURL(
    new Blob(['(() => {\n  // src/constants.js\n  var WORLD_MIN_X = -1e3;\n  var WORLD_MAX_X = 1e3;\n  var WORLD_MIN_Y = -3300;\n  var WORLD_MAX_Y = 1e3;\n  var PRODUCTION_BASE = 125;\n  var FARM_YIELD_L20 = 2014;\n  var GOLD_PER_TAX_POP = 0.04;\n  var CLAIM_RP_PER_LEVEL_DISTANCE = 10;\n  var CLAIM_GOLD_PER_LEVEL_DISTANCE = 100;\n  var CLAIM_GOLD_PER_RP = CLAIM_GOLD_PER_LEVEL_DISTANCE / CLAIM_RP_PER_LEVEL_DISTANCE;\n  var CLAIM_DISTANCE_DECIMALS = 2;\n  var CHANCERY_DISCOUNT_L20 = 0.4;\n  var FOOD_CLAIM_LEVEL = 5;\n  var MILSOV_UPKEEP_BY_LEVEL = { 1: 150, 2: 300, 3: 600, 4: 1200, 5: 2400 };\n  var MILSOV_UPKEEP_STEP = [1, 2, 3, 4, 5].map(\n    (level) => MILSOV_UPKEEP_BY_LEVEL[level] - (MILSOV_UPKEEP_BY_LEVEL[level - 1] ?? 0)\n  );\n  var MILSOV_MAX_LEVEL = 5;\n  var MAX_SOV_BUILDINGS = 20;\n  var MILSOV_BONUS_PER_LEVEL = 5;\n  var SOV_STRUCTURES = [\n    { key: "trainingGround", name: "Training Ground", type: "production", military: true, unit: "Spear" },\n    { key: "targetRange", name: "Target Range", type: "production", military: true, unit: "Ranged" },\n    { key: "militaryAcademy", name: "Military Academy", type: "production", military: true, unit: "Infantry" },\n    { key: "joustingYard", name: "Jousting Yard", type: "production", military: true, unit: "Cavalry" },\n    { key: "assemblyYard", name: "Assembly Yard", type: "production", military: true, unit: "Siege" },\n    // Crafting structures: not offered, but terrain descriptors name them.\n    { key: "cattleRancher", name: "Cattle Rancher", type: "production" },\n    { key: "bladesmith", name: "Bladesmith", type: "production" },\n    { key: "renderer", name: "Renderer", type: "production" },\n    { key: "farrier", name: "Farrier", type: "production" },\n    { key: "bowyer", name: "Bowyer", type: "production" },\n    { key: "poleturner", name: "Poleturner", type: "production" },\n    { key: "bridlemaker", name: "Bridlemaker", type: "production" },\n    { key: "plateForger", name: "Plate Forger", type: "production" },\n    { key: "armourer", name: "Armourer", type: "production" },\n    { key: "engineeringYard", name: "Engineering Yard", type: "production" },\n    { key: "papermill", name: "Papermill", type: "production" },\n    { key: "brewersYard", name: "Brewer\'s Yard", type: "production" },\n    { key: "finishingSchool", name: "Finishing School", type: "production" },\n    { key: "loggingCamp", name: "Logging Camp", type: "resource", boosts: "wood" },\n    { key: "earthworks", name: "Earthworks", type: "resource", boosts: "clay" },\n    { key: "mineshaft", name: "Mineshaft", type: "resource", boosts: "iron" },\n    { key: "gravelPit", name: "Gravel Pit", type: "resource", boosts: "stone" },\n    { key: "farmstead", name: "Farmstead", type: "resource", boosts: "food" },\n    { key: "fishery", name: "Fishery", type: "resource", boosts: "food" }\n  ];\n  var SOV_STRUCTURE_BY_KEY = Object.fromEntries(SOV_STRUCTURES.map((s) => [s.key, s]));\n  var MILSOV_STRUCTURES = SOV_STRUCTURES.filter((s) => s.military);\n  var DEFAULT_SOV_STRUCTURE = "trainingGround";\n  var TERRAIN_DESCRIPTORS = {\n    1: { name: "Plains" },\n    2: { name: "Plains" },\n    5: { name: "Plains" },\n    6: { name: "Rich Clay Seam", bonus: 3, product: "Books", building: "Papermill" },\n    7: { name: "Abundant Clay", bonus: 2, product: "Books", building: "Papermill" },\n    8: { name: "Exposed Clay", bonus: 1, product: "Leather Armour", building: "Renderer" },\n    9: { name: "Clay Seam", bonus: 3, product: "Leather Armour", building: "Renderer" },\n    10: { name: "Turned Clay", bonus: 2, product: "Saddles", building: "Bridlemaker" },\n    11: { name: "Heavy Clay Seam", bonus: 1, product: "Saddles", building: "Bridlemaker" },\n    12: { name: "Abundant Crops", bonus: 3, product: "Beer", building: "Brewer\'s Yard" },\n    13: { name: "Bountiful Land", bonus: 3, product: "Livestock", building: "Cattle Rancher" },\n    14: { name: "Fertile Pasture", bonus: 2, product: "Cavalry Units", building: "Jousting Yard" },\n    15: { name: "Fertile Orchard", bonus: 1, product: "Beer", building: "Brewer\'s Yard" },\n    16: { name: "Alluvial Plain", bonus: 1, product: "Livestock", building: "Cattle Rancher" },\n    17: { name: "Fertile Ground", bonus: 1, product: "Horses", building: "Farrier" },\n    18: { name: "Lake", water: true },\n    19: { name: "Loch", water: true },\n    20: { name: "Volcanic Peak", impassable: true },\n    21: { name: "Fiery Mountain", impassable: true },\n    22: { name: "Canyon", impassable: true },\n    23: { name: "Swampland", impassable: true },\n    24: { name: "Craggy Peaks", bonus: 3, product: "Chainmail", building: "Armourer" },\n    25: {\n      name: "Bleak Mountains",\n      bonus: 2,\n      product: "Diplomatic Units",\n      building: "Finishing School"\n    },\n    26: { name: "Lonely Peaks", bonus: 1, product: "Platesteel", building: "Plate Forger" },\n    27: { name: "Sharp Crags", bonus: 3, product: "Swords", building: "Bladesmith" },\n    28: { name: "Treacherous Mountains", bonus: 2, product: "Beer", building: "Brewer\'s Yard" },\n    29: { name: "Mountains", bonus: 1, product: "Swords", building: "Bladesmith" },\n    30: {\n      name: "Scrubland",\n      bonus: 1,\n      product: "Diplomatic Units",\n      building: "Finishing School"\n    },\n    31: { name: "Clearing", bonus: 1, product: "Ranged Units", building: "Target Range" },\n    32: { name: "Tundra", bonus: 1, product: "Spear Units", building: "Training Ground" },\n    33: { name: "Open Plains", bonus: 1, product: "Cavalry Units", building: "Jousting Yard" },\n    34: { name: "Moor", bonus: 1, product: "Infantry Units", building: "Military Academy" },\n    35: { name: "Plains" },\n    36: { name: "Plains" },\n    37: { name: "Plains" },\n    38: { name: "Plains" },\n    39: { name: "Plains" },\n    40: { name: "Standing Stones" },\n    42: { name: "Abandoned Mineshaft" },\n    43: { name: "Ruined Tower" },\n    44: { name: "Ancient Forest" },\n    45: { name: "Dolmen" },\n    46: { name: "Abundant Quarry", bonus: 3, product: "Platesteel", building: "Plate Forger" },\n    47: { name: "Rich Quarry", bonus: 2, product: "Infantry Units", building: "Military Academy" },\n    48: { name: "Wooded Quarry", bonus: 1, product: "Siege Units", building: "Assembly Yard" },\n    49: { name: "Rocky Outcrop", bonus: 3, product: "Horses", building: "Farrier" },\n    50: { name: "Landslip", bonus: 2, product: "Siege Units", building: "Assembly Yard" },\n    51: { name: "Stony Ground", bonus: 1, product: "Chainmail", building: "Armourer" },\n    52: { name: "Thick Forest", bonus: 3, product: "Bows", building: "Bowyer" },\n    53: { name: "Dense Forest", bonus: 2, product: "Ranged Units", building: "Target Range" },\n    54: { name: "Forested Hilltop", bonus: 1, product: "Bows", building: "Bowyer" },\n    55: { name: "Wooded Land", bonus: 3, product: "Spears", building: "Poleturner" },\n    56: { name: "Wooded Glade", bonus: 2, product: "Spear Units", building: "Training Ground" },\n    57: { name: "Light Woods", bonus: 1, product: "Spears", building: "Poleturner" },\n    58: { name: "Plains" },\n    59: { name: "Fresh Water", water: true },\n    66: { name: "Faction Hub", settlement: true },\n    67: { name: "Forbidden", impassable: true },\n    80: { name: "Drumlin" },\n    68: { name: "Barren Wastes", bonus: 3, product: "Spear Units", building: "Training Ground" },\n    69: { name: "Glacier" },\n    70: { name: "Frozen Ground" },\n    71: { name: "Nunatak", bonus: 3, product: "Siege Units", building: "Assembly Yard" },\n    72: {\n      name: "Scoured Bedrock",\n      bonus: 2,\n      product: "Infantry Units",\n      building: "Military Academy"\n    },\n    73: { name: "Icefield" },\n    74: { name: "Glacial Crevasse" },\n    75: { name: "Ice cave" },\n    77: {\n      name: "Rogen Moraine",\n      bonus: 1,\n      product: "Ranged Units",\n      building: "Target Range"\n    },\n    78: { name: "Moraine", bonus: 2, product: "Chainmail", building: "Armourer" },\n    79: { name: "Kame" },\n    81: {\n      name: "Roche Moutonnee",\n      bonus: 1,\n      product: "Chainmail",\n      building: "Armourer"\n    },\n    82: { name: "Ice Holes" },\n    83: { name: "Scrubland" },\n    84: { name: "Permafrost" },\n    85: { name: "Icy Moss" },\n    86: { name: "Frosty Heath" },\n    87: {\n      name: "Lichen",\n      bonus: 1,\n      product: "Livestock",\n      building: "Cattle Rancher"\n    },\n    89: { name: "Swamp", bonus: 2, product: "Bows", building: "Bowyer" },\n    90: { name: "Marsh", bonus: 3, product: "Spears", building: "Poleturner" },\n    91: { name: "Bog" },\n    92: { name: "Mire" },\n    41: { name: "Barrow" },\n    95: { name: "Playa" },\n    101: { name: "Cactus", bonus: 3, product: "Horses", building: "Farrier" },\n    103: { name: "Tropical Foliage", bonus: 1, product: "Bows", building: "Bowyer" },\n    104: { name: "Light Tropical Cover" },\n    105: { name: "Palm Trees", bonus: 1, product: "Spears", building: "Poleturner" },\n    106: { name: "Dense Foliage", bonus: 1, product: "Books", building: "Papermill" },\n    107: { name: "Dense Tropical Forest", bonus: 2, product: "Bows", building: "Bowyer" },\n    108: { name: "Tropical Hilltop" },\n    109: { name: "Monsoon Jungle", bonus: 2, product: "Spear Units", building: "Training Ground" },\n    110: { name: "Jungle" },\n    111: { name: "Damp Jungle" },\n    112: { name: "Dense Jungle", bonus: 2, product: "Spears", building: "Poleturner" },\n    113: { name: "Dense Monsoon Jungle", bonus: 2, product: "Books", building: "Papermill" },\n    114: { name: "Monsoon Hilltop" },\n    115: { name: "Light Rainforest" },\n    116: { name: "Rainforest Canopy", bonus: 3, product: "Bows", building: "Bowyer" },\n    117: { name: "Rainforest" },\n    118: { name: "Dense Rainforest" },\n    119: { name: "Thick Rainforest", bonus: 3, product: "Spears", building: "Poleturner" },\n    120: { name: "Rainforest Hilltop", bonus: 3, product: "Books", building: "Papermill" },\n    121: { name: "Succulents" },\n    122: { name: "Dry tundra" },\n    124: { name: "Faerie Ring" },\n    127: { name: "Stone Circle" },\n    128: { name: "Mountain Cave" },\n    129: { name: "Pyramids" },\n    130: { name: "Sphinx" },\n    139: { name: "Blessed Oak" },\n    142: { name: "Mausoleum" },\n    143: { name: "Dark Forest" },\n    144: { name: "Ancient Lair" },\n    146: { name: "Deserted Wayhouse" },\n    147: { name: "Rockhewn Monastery" },\n    150: { name: "Hidden Temple" },\n    151: { name: "Place of High Sacrifice" },\n    152: { name: "Crooked House" },\n    153: { name: "Deserted Monastery" },\n    156: { name: "Abandoned Campsite" },\n    205: { name: "Glassy Mountain" },\n    209: { name: "Ancient Graveyard" },\n    211: { name: "Dormant Portal" },\n    213: { name: "Fortified Hostel" },\n    214: { name: "Lawstones" },\n    215: { name: "Sacrificial Altar" },\n    217: { name: "Weeping Willow" },\n    222: { name: "Head Statue" },\n    223: { name: "Jungle Standing Stones" },\n    224: { name: "Shattered Head" },\n    // Every terrain the world contains has a row. The ids still missing are named\n    // by the client but appear nowhere in the world.\n    3: { name: "Plains" },\n    63: { name: "Light Woods", bonus: 1, product: "Spears", building: "Poleturner" },\n    64: { name: "Rocky Outcrop", bonus: 3, product: "Horses", building: "Farrier" },\n    65: { name: "Clay Seam", bonus: 3, product: "Leather Armour", building: "Renderer" },\n    76: { name: "Tarn" },\n    88: { name: "Petrified Forest" },\n    93: { name: "Sand Dune" },\n    94: { name: "Oasis", bonus: 3, product: "Livestock", building: "Cattle Rancher" },\n    96: { name: "Yardang" },\n    97: { name: "Mesa", bonus: 3, product: "Platesteel", building: "Plate Forger" },\n    98: { name: "Rocky Mountain" },\n    99: { name: "Hamada (Stone Plateau)" },\n    100: { name: "Reg (Gravel Plain)" },\n    102: { name: "Wadi" },\n    60: { name: "Tidal Water", water: true },\n    61: { name: "Shallow Salt Water", water: true },\n    62: { name: "Ocean", water: true },\n    172: { name: "Bankside" },\n    173: { name: "Beach" },\n    174: { name: "Shallow Coastline" },\n    175: { name: "Coast" },\n    198: { name: "Dead Water", water: true },\n    // Volcanic terrains: zero on every plot, but passable, unlike i:20-23.\n    199: { name: "Obsidian Mountain" },\n    200: { name: "Glassy Crag" },\n    201: { name: "Volcanic Mountain" },\n    202: { name: "Lava Peak" },\n    203: { name: "Active Peak" },\n    204: { name: "Emerging Mountaintop" },\n    206: { name: "Lava Pool" },\n    207: { name: "Magma Rift" },\n    194: { name: "Scorched Forest" },\n    195: { name: "Petrified Forest" },\n    196: { name: "Deadvlei Forest" },\n    123: { name: "Geyser" },\n    131: { name: "Obelisk" },\n    135: { name: "Heroic Human Statue" },\n    145: { name: "Abandoned Lodge" },\n    148: { name: "House of the Spirits" },\n    149: { name: "Forgotten Temple" },\n    155: { name: "Gypsy Campsite" },\n    157: { name: "Fortune Teller" },\n    158: { name: "Fortress of Shadows" },\n    161: { name: "Temple of Reason" },\n    162: { name: "Steamtastic Brewery" },\n    163: { name: "Brewery Outbuildings" },\n    164: { name: "Cylindroconical Vessels" },\n    167: { name: "Altar of Water" },\n    168: { name: "Altar of Fire" },\n    169: { name: "Altar of Air" },\n    170: { name: "Altar of Earth" },\n    197: { name: "Parched Bones" },\n    208: { name: "Abandoned Lair" },\n    210: { name: "Broken Tower" },\n    212: { name: "Fallen Dwarfhold" },\n    216: { name: "Tiki Pole" },\n    218: { name: "Crumbling Lighthouse" },\n    219: { name: "Fisherman\'s Hut" },\n    221: { name: "Ferry Post" }\n  };\n  var TERRAIN_NAMES = [\n    null,\n    // 0 - unused; the client\'s array starts at 1\n    ["Plains", "Plains"],\n    // 1\n    ["Plains", "Plains"],\n    // 2\n    ["Plains", "Plains"],\n    // 3\n    ["Town", "Buildings"],\n    // 4\n    ["Plains", "Plains"],\n    // 5\n    ["Rich Clay Seam", "Large Hill"],\n    // 6\n    ["Abundant Clay", "Large Hill"],\n    // 7\n    ["Exposed Clay", "Small Hill"],\n    // 8\n    ["Clay Seam", "Small Hill"],\n    // 9\n    ["Turned Clay", "Large Hill"],\n    // 10\n    ["Heavy Clay Seam", "Small Hill"],\n    // 11\n    ["Abundant Crops", "Plains"],\n    // 12\n    ["Bountiful Land", "Plains"],\n    // 13\n    ["Fertile Pasture", "Plains"],\n    // 14\n    ["Fertile Orchard", "Plains"],\n    // 15\n    ["Alluvial Plain", "Plains"],\n    // 16\n    ["Fertile Ground", "Plains"],\n    // 17\n    ["Lake", "Small Hill"],\n    // 18\n    ["Loch", "Small Hill"],\n    // 19\n    ["Volcanic Peak", "Impassable"],\n    // 20\n    ["Fiery Mountain", "Impassable"],\n    // 21\n    ["Canyon", "Impassable"],\n    // 22\n    ["Swampland", "Impassable"],\n    // 23\n    ["Craggy Peaks", "Large Mountain"],\n    // 24\n    ["Bleak Mountains", "Large Mountain"],\n    // 25\n    ["Lonely Peaks", "Large Mountain"],\n    // 26\n    ["Sharp Crags", "Small Mountain"],\n    // 27\n    ["Treacherous Mountains", "Small Mountain"],\n    // 28\n    ["Mountains", "Small Mountain"],\n    // 29\n    ["Scrubland", "Plains"],\n    // 30\n    ["Clearing", "Plains"],\n    // 31\n    ["Tundra", "Plains"],\n    // 32\n    ["Open Plains", "Plains"],\n    // 33\n    ["Moor", "Plains"],\n    // 34\n    ["Plains", "Plains"],\n    // 35\n    ["Plains", "Plains"],\n    // 36\n    ["Plains", "Plains"],\n    // 37\n    ["Plains", "Plains"],\n    // 38\n    ["Plains", "Plains"],\n    // 39\n    ["Standing Stones", "Plains"],\n    // 40\n    ["Barrow", "Small Hill"],\n    // 41\n    ["Abandoned Mineshaft", "Large Mountain"],\n    // 42\n    ["Ruined Tower", "Buildings"],\n    // 43\n    ["Ancient Forest", "Large Forest"],\n    // 44\n    ["Dolmen", "Plains"],\n    // 45\n    ["Abundant Quarry", "Small Mountain"],\n    // 46\n    ["Rich Quarry", "Small Mountain"],\n    // 47\n    ["Wooded Quarry", "Large Hill"],\n    // 48\n    ["Rocky Outcrop", "Large Hill"],\n    // 49\n    ["Landslip", "Small Hill"],\n    // 50\n    ["Stony Ground", "Large Hill"],\n    // 51\n    ["Thick Forest", "Large Forest"],\n    // 52\n    ["Dense Forest", "Large Forest"],\n    // 53\n    ["Forested Hilltop", "Large Forest"],\n    // 54\n    ["Wooded Land", "Small Forest"],\n    // 55\n    ["Wooded Glade", "Small Forest"],\n    // 56\n    ["Light Woods", "Small Forest"],\n    // 57\n    ["Plains", "Plains"],\n    // 58\n    ["Fresh Water", "Fresh Water"],\n    // 59\n    ["Tidal Water", "Tidal Water"],\n    // 60\n    ["Shallow Salt Water", "Shallow Salt Water"],\n    // 61\n    ["Ocean", "Ocean"],\n    // 62\n    ["Light Woods", "Small Forest"],\n    // 63\n    ["Rocky Outcrop", "Large Hill"],\n    // 64\n    ["Clay Seam", "Small Hill"],\n    // 65\n    ["Faction Hub", "Buildings"],\n    // 66\n    ["Forbidden", "Buildings"],\n    // 67\n    ["Barren Wastes", "Plains"],\n    // 68\n    ["Glacier", "Small Hill"],\n    // 69\n    ["Frozen Ground", "Plains"],\n    // 70\n    ["Nunatak", "Small Mountain"],\n    // 71\n    ["Scoured Bedrock", "Large Hill"],\n    // 72\n    ["Icefield", "Plains"],\n    // 73\n    ["Glacial Crevasse", "Large Hill"],\n    // 74\n    ["Ice cave", "Small Mountain"],\n    // 75\n    ["Tarn", "Small Hill"],\n    // 76\n    ["Rogen Moraine", "Large Hill"],\n    // 77\n    ["Moraine", "Small Mountain"],\n    // 78\n    ["Kame", "Small Hill"],\n    // 79\n    ["Drumlin", "Large Hill"],\n    // 80\n    ["Roche Moutonnee", "Small Mountain"],\n    // 81\n    ["Ice Holes", "Plains"],\n    // 82\n    ["Scrubland", "Plains"],\n    // 83\n    ["Permafrost", "Plains"],\n    // 84\n    ["Icy Moss", "Plains"],\n    // 85\n    ["Frosty Heath", "Plains"],\n    // 86\n    ["Lichen", "Plains"],\n    // 87\n    ["Petrified Forest", "Small Forest"],\n    // 88\n    ["Swamp", "Small Hill"],\n    // 89\n    ["Marsh", "Large Hill"],\n    // 90\n    ["Bog", "Small Mountain"],\n    // 91\n    ["Mire", "Large Mountain"],\n    // 92\n    ["Sand Dune", "Large Hill"],\n    // 93\n    ["Oasis", "Small Forest"],\n    // 94\n    ["Playa", "Plains"],\n    // 95\n    ["Yardang", "Small Hill"],\n    // 96\n    ["Mesa", "Large Mountain"],\n    // 97\n    ["Rocky Mountain", "Small Mountain"],\n    // 98\n    ["Hamada (Stone Plateau)", "Large Hill"],\n    // 99\n    ["Reg (Gravel Plain)", "Plains"],\n    // 100\n    ["Cactus", "Plains"],\n    // 101\n    ["Wadi", "Plains"],\n    // 102\n    ["Tropical Foliage", "Small Forest"],\n    // 103\n    ["Light Tropical Cover", "Small Forest"],\n    // 104\n    ["Palm Trees", "Small Forest"],\n    // 105\n    ["Dense Foliage", "Large Forest"],\n    // 106\n    ["Dense Tropical Forest", "Large Forest"],\n    // 107\n    ["Tropical Hilltop", "Large Forest"],\n    // 108\n    ["Monsoon Jungle", "Small Forest"],\n    // 109\n    ["Jungle", "Small Forest"],\n    // 110\n    ["Damp Jungle", "Small Forest"],\n    // 111\n    ["Dense Jungle", "Large Forest"],\n    // 112\n    ["Dense Monsoon Jungle", "Large Forest"],\n    // 113\n    ["Monsoon Hilltop", "Large Forest"],\n    // 114\n    ["Light Rainforest", "Small Forest"],\n    // 115\n    ["Rainforest Canopy", "Small Forest"],\n    // 116\n    ["Rainforest", "Small Forest"],\n    // 117\n    ["Dense Rainforest", "Large Forest"],\n    // 118\n    ["Thick Rainforest", "Large Forest"],\n    // 119\n    ["Rainforest Hilltop", "Large Forest"],\n    // 120\n    ["Succulents", "Plains"],\n    // 121\n    ["Dry tundra", "Plains"],\n    // 122\n    ["Geyser", "Plains"],\n    // 123\n    ["Faerie Ring", "Plains"],\n    // 124\n    ["Cairn", "Small Mountain"],\n    // 125\n    ["Lighthouse", "Buildings"],\n    // 126\n    ["Stone Circle", "Plains"],\n    // 127\n    ["Mountain Cave", "Large Mountain"],\n    // 128\n    ["Pyramids", "Buildings"],\n    // 129\n    ["Sphinx", "Plains"],\n    // 130\n    ["Obelisk", "Plains"],\n    // 131\n    ["Clock Tower", "Buildings"],\n    // 132\n    ["Column", "Plains"],\n    // 133\n    ["Dragon Monument", "Plains"],\n    // 134\n    ["Heroic Human Statue", "Plains"],\n    // 135\n    ["Elf Monument", "Plains"],\n    // 136\n    ["Dwarf Monument", "Plains"],\n    // 137\n    ["Orc Monument", "Plains"],\n    // 138\n    ["Blessed Oak", "Large Forest"],\n    // 139\n    ["Ornamental Gardens", "Plains"],\n    // 140\n    ["Ornamental Gardens", "Plains"],\n    // 141\n    ["Mausoleum", "Buildings"],\n    // 142\n    ["Dark Forest", "Large Forest"],\n    // 143\n    ["Ancient Lair", "Small Mountain"],\n    // 144\n    ["Abandoned Lodge", "Buildings"],\n    // 145\n    ["Deserted Wayhouse", "Buildings"],\n    // 146\n    ["Rockhewn Monastery", "Buildings"],\n    // 147\n    ["House of the Spirits", "Buildings"],\n    // 148\n    ["Forgotten Temple", "Buildings"],\n    // 149\n    ["Hidden Temple", "Buildings"],\n    // 150\n    ["Place of High Sacrifice", "Buildings"],\n    // 151\n    ["Crooked House", "Buildings"],\n    // 152\n    ["Deserted Monastery", "Buildings"],\n    // 153\n    ["Dark Temple", "Buildings"],\n    // 154\n    ["Gypsy Campsite", "Plains"],\n    // 155\n    ["Abandoned Campsite", "Plains"],\n    // 156\n    ["Fortune Teller", "Plains"],\n    // 157\n    ["Fortress of Shadows", "Buildings"],\n    // 158\n    ["Ancient Claws", "Buildings"],\n    // 159\n    ["Gathering Place", "Plains"],\n    // 160\n    ["Temple of Reason", "Buildings"],\n    // 161\n    ["Steamtastic Brewery", "Buildings"],\n    // 162\n    ["Brewery Outbuildings", "Buildings"],\n    // 163\n    ["Cylindroconical Vessels", "Buildings"],\n    // 164\n    ["Mystic Tomb", "Buildings"],\n    // 165\n    ["Corrupted Land", "Large Forest"],\n    // 166\n    ["Altar of Water", "Large Forest"],\n    // 167\n    ["Altar of Fire", "Plains"],\n    // 168\n    ["Altar of Air", "Large Hill"],\n    // 169\n    ["Altar of Earth", "Large Mountain"],\n    // 170\n    ["Activated Standing Stones", "Plains"],\n    // 171\n    ["Bankside", "Plains"],\n    // 172\n    ["Beach", "Plains"],\n    // 173\n    ["Shallow Coastline", "Plains"],\n    // 174\n    ["Coast", "Plains"],\n    // 175\n    ["Coniferous Thick Forest", "Large Forest"],\n    // 176\n    ["Coniferous Dense Forest", "Large Forest"],\n    // 177\n    ["Coniferous Forested Hilltop", "Large Forest"],\n    // 178\n    ["Coniferous Wooded Land", "Small Forest"],\n    // 179\n    ["Coniferous Wooded Glade", "Small Forest"],\n    // 180\n    ["Coniferous Light Woods", "Small Forest"],\n    // 181\n    ["Snowy Thick Forest", "Large Forest"],\n    // 182\n    ["Snowy Dense Forest", "Large Forest"],\n    // 183\n    ["Snowy Forested Hilltop", "Large Forest"],\n    // 184\n    ["Snowy Wooded Land", "Small Forest"],\n    // 185\n    ["Snowy Wooded Glade", "Small Forest"],\n    // 186\n    ["Snowy Light Woods", "Small Forest"],\n    // 187\n    ["Temperate Thick Forest", "Large Forest"],\n    // 188\n    ["Temperate Dense Forest", "Large Forest"],\n    // 189\n    ["Temperate Forested Hilltop", "Large Forest"],\n    // 190\n    ["Temperate Wooded Land", "Small Forest"],\n    // 191\n    ["Temperate Wooded Glade", "Small Forest"],\n    // 192\n    ["Temperate Light Woods", "Small Forest"],\n    // 193\n    ["Scorched Forest", "Large Forest"],\n    // 194\n    ["Petrified Forest", "Large Forest"],\n    // 195\n    ["Deadvlei Forest", "Large Forest"],\n    // 196\n    ["Parched Bones", "Plains"],\n    // 197\n    ["Dead Water", "Ocean"],\n    // 198\n    ["Obsidian Mountain", "Obsidian Mountains"],\n    // 199\n    ["Glassy Crag", "Obsidian Mountains"],\n    // 200\n    ["Volcanic Mountain", "Obsidian Mountains"],\n    // 201\n    ["Lava Peak", "Obsidian Mountains"],\n    // 202\n    ["Active Peak", "Obsidian Mountains"],\n    // 203\n    ["Emerging Mountaintop", "Obsidian Mountains"],\n    // 204\n    ["Glassy Mountain", "Obsidian Mountains"],\n    // 205\n    ["Lava Pool", "Obsidian Mountains"],\n    // 206\n    ["Magma Rift", "Obsidian Mountains"],\n    // 207\n    ["Abandoned Lair", "Buildings"],\n    // 208\n    ["Ancient Graveyard", "Buildings"],\n    // 209\n    ["Broken Tower", "Buildings"],\n    // 210\n    ["Dormant Portal", "Buildings"],\n    // 211\n    ["Fallen Dwarfhold", "Buildings"],\n    // 212\n    ["Fortified Hostel", "Buildings"],\n    // 213\n    ["Lawstones", "Buildings"],\n    // 214\n    ["Sacrificial Altar", "Buildings"],\n    // 215\n    ["Tiki Pole", "Small Forest"],\n    // 216\n    ["Weeping Willow", "Small Forest"],\n    // 217\n    ["Crumbling Lighthouse", "Buildings"],\n    // 218\n    ["Fisherman\'s Hut", "Buildings"],\n    // 219\n    ["Seahenge", "Buildings"],\n    // 220\n    ["Ferry Post", "Buildings"],\n    // 221\n    ["Head Statue", "Buildings"],\n    // 222\n    ["Jungle Standing Stones", "Buildings"],\n    // 223\n    ["Shattered Head", "Buildings"],\n    // 224\n    ["Shipwreck", "Buildings"],\n    // 225\n    ["Shipwreck", "Buildings"],\n    // 226\n    ["Shipwreck", "Buildings"],\n    // 227\n    ["Shipwreck", "Buildings"],\n    // 228\n    ["Shipwreck", "Buildings"]\n    // 229\n  ];\n  var IMPASSABLE_TERRAIN = /* @__PURE__ */ new Set([18, 19, 20, 21, 22, 23]);\n  var NODE_CLASS_TERRAIN = /* @__PURE__ */ new Set([40, 41, 42, 43, 44, 45]);\n  var SOV_STRUCTURE_BY_NAME = new Map(SOV_STRUCTURES.map((s) => [s.name, s]));\n  function descriptorFor(i) {\n    const named = TERRAIN_NAMES[i];\n    const entry = TERRAIN_DESCRIPTORS[i];\n    if (!named && !entry) return null;\n    const base = {\n      i,\n      name: named?.[0] ?? entry.name,\n      nodeClass: NODE_CLASS_TERRAIN.has(i) || void 0\n    };\n    if (!entry) return { ...base, bonusUnread: true, sovKey: null };\n    return {\n      ...entry,\n      ...base,\n      sovKey: SOV_STRUCTURE_BY_NAME.get(entry.building)?.key ?? null\n    };\n  }\n  var BASIC_RESOURCES = ["wood", "clay", "iron", "stone"];\n  var RESOURCE_BOOSTER_BONUS = 40;\n  var UPKEEP_BUILDINGS = [\n    { key: "spearmensBillets", group: "Military", name: "Spearmens\' Billets", milsov: "trainingGround", consumes: { clay: 2700, iron: 1100 } },\n    { key: "archersField", group: "Military", name: "Archers\' Field", milsov: "targetRange", consumes: { wood: 2700, iron: 1100 } },\n    { key: "infantryQuarters", group: "Military", name: "Infantry Quarters", milsov: "militaryAcademy", consumes: { iron: 1100, stone: 2700 } },\n    { key: "cavalryParadeGround", group: "Military", name: "Cavalry Parade Ground", milsov: "joustingYard", consumes: { wood: 1100, clay: 2700 } },\n    { key: "arcticWarfareCollege", group: "Military", name: "Arctic Warfare College", consumes: { iron: 1e3, stone: 2300 } },\n    { key: "desertWarfareCollege", group: "Military", name: "Desert Warfare College", consumes: { clay: 2300, stone: 1e3 } },\n    { key: "jungleWarfareCollege", group: "Military", name: "Jungle Warfare College", consumes: { wood: 2300, clay: 1e3 } },\n    { key: "scoutsLookout", group: "Diplomacy", name: "Scouts\' Lookout", consumes: { wood: 700, clay: 1500 } },\n    { key: "spiesHideout", group: "Diplomacy", name: "Spies\' Hideout", consumes: { wood: 700, clay: 1100, stone: 1100 } },\n    { key: "thievesDen", group: "Diplomacy", name: "Thieves\' Den", consumes: { wood: 1700, clay: 1100, iron: 1700 } },\n    { key: "saboteursSanctuary", group: "Diplomacy", name: "Saboteurs\' Sanctuary", consumes: { wood: 2700, clay: 1500 } },\n    { key: "assassinsAbode", group: "Diplomacy", name: "Assassins\' Abode", consumes: { iron: 3100, stone: 1900 } },\n    { key: "foreignOffice", group: "Diplomacy", name: "Foreign Office", consumes: { clay: 400, iron: 800, stone: 1600 } },\n    { key: "runemastersGrounding", group: "Magic", name: "Runemasters\' Grounding", consumes: { clay: 900, stone: 1700 } },\n    // Separate from geomancerRetreats: Nature\'s Bounty can be cast from another city.\n    { key: "geomancersRetreat", group: "Magic", name: "Geomancers\' Retreat", consumes: { wood: 700, clay: 2300, stone: 1500 } },\n    {\n      key: "chanceryOfEstates",\n      group: "Sovereignty",\n      name: "Chancery of Estates",\n      consumes: { wood: 800, clay: 3200, stone: 1600 },\n      hint: `Also takes ${CHANCERY_DISCOUNT_L20 * 100}% off the first level of every claim, and each further one half as much again.`\n    },\n    { key: "tradeOffice", group: "Trade", name: "Trade Office", consumes: { wood: 2800, clay: 690, stone: 1580 } }\n  ];\n  var CRAFTED_ITEMS = [\n    { key: "horses", name: "Horses", building: "Paddock", seconds: 4800, uses: { wood: 20, iron: 5, food: 60, gold: 7 } },\n    { key: "livestock", name: "Livestock", building: "Common Ground", seconds: 4200, uses: { wood: 20, food: 40, gold: 5 } },\n    { key: "beer", name: "Beer", building: "Brewery", seconds: 2400, uses: { wood: 10, clay: 5, iron: 5, food: 25, gold: 1 } },\n    { key: "books", name: "Books", building: "Book Binder", seconds: 6e3, uses: { wood: 30, research: 25, gold: 5 } },\n    { key: "spears", name: "Spears", building: "Spearmaker", seconds: 2700, uses: { wood: 30, clay: 5, iron: 20, gold: 1 } },\n    { key: "swords", name: "Swords", building: "Blacksmith", seconds: 3600, uses: { wood: 30, clay: 15, iron: 40, stone: 5, gold: 2 } },\n    { key: "bows", name: "Bows", building: "Fletcher", seconds: 4200, uses: { wood: 50, clay: 5, iron: 15, gold: 2 } },\n    { key: "saddles", name: "Saddles", building: "Saddlemaker", seconds: 4800, uses: { wood: 10, clay: 5, iron: 10, gold: 5, livestock: 2 } },\n    { key: "leatherArmour", name: "Leather Armour", building: "Tannery", seconds: 3300, uses: { wood: 10, clay: 5, iron: 15, gold: 3, livestock: 1 } },\n    { key: "chainmail", name: "Chainmail", building: "Blacksmith", seconds: 4800, uses: { wood: 50, clay: 15, iron: 60, gold: 4 } },\n    { key: "plateArmour", name: "Plate Armour", building: "Forge", seconds: 5400, uses: { wood: 60, clay: 20, iron: 80, gold: 7 } },\n    {\n      key: "siegeBlocks",\n      name: "Siege Blocks",\n      building: "Siege Workshop",\n      seconds: 14400,\n      uses: { wood: 100, clay: 40, iron: 70, stone: 100, gold: 12, livestock: 2, books: 1 }\n    }\n  ];\n  var CRAFTING_SPEED_L20 = 10;\n  var GNOME_BREW_FOOD = 5;\n  var BUILDING_POPULATION = Object.fromEntries([\n    [2e3, ["Trade Office"]],\n    [1796, ["Archers\' Field", "Cavalry Parade Ground", "Infantry Quarters", "Spearmens\' Billets"]],\n    [1510, ["Merchant\'s Guild"]],\n    [1497, [\n      "Carpentry",\n      "Foundry",\n      "Kiln",\n      "Stonemason",\n      "Blacksmith",\n      "Book Binder",\n      "Fletcher",\n      "Forge",\n      "Saddlemaker",\n      "Siege Workshop",\n      "Spearmaker",\n      "Tannery",\n      "Bowyer",\n      "Chain Armourer",\n      "Horse Trainer",\n      "Leather Armourer",\n      "Plate Armourer",\n      "Spearsmith",\n      "Swordsmith",\n      "Herbalist\'s Guild",\n      "Miner\'s Guild",\n      "Skinner\'s Guild",\n      "Common Ground",\n      "Consulate",\n      "Mage Tower",\n      "Paddock",\n      "Tavern"\n    ]],\n    [898, [\n      "Assassins\' Abode",\n      "Foreign Office",\n      "Saboteurs\' Sanctuary",\n      "Scouts\' Lookout",\n      "Spies\' Hideout",\n      "Thieves\' Den",\n      "Geomancers\' Retreat",\n      "Runemasters\' Grounding"\n    ]],\n    [449, ["Chancery of Estates"]],\n    [370, ["Warehouse"]],\n    [328, ["Architects\' Office"]],\n    [40, ["Brewery", "Arctic Warfare College", "Desert Warfare College", "Jungle Warfare College"]],\n    [37, [\n      "Barracks",\n      "Library",\n      "Marketplace",\n      "Storehouse",\n      "Vault",\n      "Lumberjack",\n      "Clay Pit",\n      "Iron Mine",\n      "Quarry",\n      "Farmyard"\n    ]],\n    [16, ["Flourmill"]],\n    [4, ["Cottage"]],\n    [0, ["Wall"]]\n  ].flatMap(([population, names]) => names.map((name) => [name, population])));\n  var BASIC_YIELD_L20 = 2538;\n  var PRESTIGE_PRODUCTION_BONUS = 20;\n  var PRESTIGE_KEYS = [...BASIC_RESOURCES, "food", "research"];\n  var MINIMUM_KEYS = [...BASIC_RESOURCES, "food", "research", "gold"];\n  var IMPORT_KEYS = [...BASIC_RESOURCES, "food"];\n  var DEFAULT_CITY_CONSUMPTION = 30800;\n  var FLOUR_MILL_L20 = 40;\n  var NATURES_BOUNTY_BY_RETREATS = [8, 16, 20, 22, 23];\n  var FAMINE_MANAGEMENT = 10;\n  var FAMINE_MANAGEMENT_CITIES = 10;\n  var SOIL_ENRICHMENT = 15;\n  var SOIL_ENRICHMENT_CITIES = 30;\n  var LIBRARY_BASE_RP_L20 = 1013;\n  var LIBRARY_LEVEL = 20;\n  var ALLEMBINE_RP_PER_LIBRARY_LEVEL = 5;\n  var ALLEMBINE_RP = ALLEMBINE_RP_PER_LIBRARY_LEVEL * LIBRARY_LEVEL;\n  var OVERFLOWING_INSIGHT_FRACTION = 0.5;\n  var OVERFLOWING_INSIGHT_RP = LIBRARY_BASE_RP_L20 * OVERFLOWING_INSIGHT_FRACTION;\n  var PLOT_KEYS = ["wood", "clay", "iron", "stone", "food"];\n  var PLOT_TOTAL = 25;\n  var DEFAULT_SETTINGS = {\n    tMin: 50,\n    plots: { wood: 5, clay: 5, iron: 5, stone: 3, food: 7 },\n    // must sum to 25\n    cityConsumption: DEFAULT_CITY_CONSUMPTION,\n    flourMill: true,\n    // Nature\'s Bounty at two retreats matches the 22,400 food baseline the model\n    // is calibrated against.\n    naturesBounty: true,\n    geomancerRetreats: 2,\n    // The x|y of the town profile casting Nature\'s Bounty, whose Geomancers\'\n    // Retreats then stand in for geomancerRetreats; null sets them by hand.\n    natureFrom: null,\n    cityCount: 1,\n    isCapital: false,\n    allembine: true,\n    overflowingInsight: false,\n    // { observedRpPerHour, atTax, prestige } back-solves the library base.\n    // `prestige` is whether the boost was running when the reading was taken.\n    rpCalibration: null,\n    resourceBoosters: { wood: false, clay: false, iron: false, stone: false },\n    upkeepBuildings: Object.fromEntries(UPKEEP_BUILDINGS.map((b) => [b.key, 0])),\n    // Surplus per hour the plan must leave free. Food is counted after what the\n    // city eats, research after what the claims cost.\n    resourceMinimums: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0, research: 0, gold: 0 },\n    // Which CRAFTED_ITEMS are in constant production.\n    craftedItems: Object.fromEntries(CRAFTED_ITEMS.map((i) => [i.key, false])),\n    gnomeBrew: false,\n    // On, what crafting uses and craftingExtra stand in for resourceMinimums. Off\n    // by default, or a profile saved without it would lose the minimums typed in.\n    keepFromCrafting: false,\n    craftingExtraAs: "amount",\n    // Kept on top of what crafting uses: per hour, or as a percentage of it.\n    craftingExtra: {\n      amount: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0, research: 0, gold: 0 },\n      percent: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0, research: 0, gold: 0 }\n    },\n    // Brought in per hour, by trade or from your other towns.\n    resourceImports: { wood: 0, clay: 0, iron: 0, stone: 0, food: 0 },\n    prestige: {\n      wood: false,\n      clay: false,\n      iron: false,\n      stone: false,\n      food: false,\n      research: false\n    },\n    rClaim: 3,\n    dOther: 10,\n    dOwn: 3,\n    // Confederates are not allies here, and use dOther.\n    dAlliance: 3,\n    // Which of a site\'s own plots must already match `plots`: \'none\', \'all\' or \'food\'.\n    plotMatch: "none",\n    // SETTLE_TERRAINS a site must stand on; empty allows any.\n    siteTerrains: [],\n    // At least surroundMin of the eight tiles around a site must be on one of\n    // surroundTerrains; empty allows any.\n    surroundTerrains: [],\n    surroundMin: 8,\n    // Key into SOV_STRUCTURES; null plans food only.\n    milsovStructure: null,\n    // Sites below this military bonus are not listed; it never changes a plan.\n    milsovMinBonus: 0,\n    ownClaimsAvailable: false,\n    theme: "ink",\n    autoMinimizeOffMap: true,\n    mapOverlay: true\n  };\n\n  // src/scoring.js\n  var EPS = 1e-9;\n  function settableTax(t) {\n    return Number.isFinite(t) ? Math.floor(t) : t;\n  }\n  function computeK(foodPlots) {\n    return foodPlots * FARM_YIELD_L20 / 100;\n  }\n  function computeBOther(s) {\n    let b = prestigeBonus(s, "food");\n    if (s.flourMill) b += FLOUR_MILL_L20;\n    if (s.naturesBounty) {\n      const retreats = Math.min(s.geomancerRetreats ?? 0, 4);\n      b += NATURES_BOUNTY_BY_RETREATS[retreats];\n    }\n    if (s.isCapital) {\n      if ((s.cityCount ?? 1) >= FAMINE_MANAGEMENT_CITIES) b += FAMINE_MANAGEMENT;\n      if ((s.cityCount ?? 1) >= SOIL_ENRICHMENT_CITIES) b += SOIL_ENRICHMENT;\n    }\n    return b;\n  }\n  function computeConsumption(s) {\n    return Number.isFinite(s.cityConsumption) ? s.cityConsumption : DEFAULT_CITY_CONSUMPTION;\n  }\n  function computeResearch(s) {\n    const flat = (s.allembine ? ALLEMBINE_RP : 0) + (s.overflowingInsight ? OVERFLOWING_INSIGHT_RP : 0);\n    const cal = s.rpCalibration;\n    if (cal && cal.observedRpPerHour > 0) {\n      const m = PRODUCTION_BASE - cal.atTax + (cal.prestige ? PRESTIGE_PRODUCTION_BONUS : 0);\n      return { base: Math.max(0, (cal.observedRpPerHour - flat) * 100 / m), flat };\n    }\n    return { base: LIBRARY_BASE_RP_L20, flat };\n  }\n  function boosterBonus(s, resource) {\n    return s.resourceBoosters?.[resource] ? RESOURCE_BOOSTER_BONUS : 0;\n  }\n  function prestigeBonus(s, resource) {\n    return s.prestige?.[resource] ? PRESTIGE_PRODUCTION_BONUS : 0;\n  }\n  function resourceBonus(s, resource) {\n    return boosterBonus(s, resource) + prestigeBonus(s, resource);\n  }\n  function itemsPerHour(item) {\n    return 3600 * CRAFTING_SPEED_L20 / item.seconds;\n  }\n  function itemUses(s, item) {\n    const each = { ...item.uses };\n    if (item.key === "beer" && s.gnomeBrew) each.food -= GNOME_BREW_FOOD;\n    return Object.fromEntries(Object.entries(each).map(([res, n]) => [res, n * itemsPerHour(item)]));\n  }\n  function craftingUse(s, resource) {\n    return CRAFTED_ITEMS.filter((i) => s.craftedItems?.[i.key]).reduce((sum, i) => sum + (itemUses(s, i)[resource] ?? 0), 0);\n  }\n  var roundUp = (n) => Math.max(0, Math.ceil(n - EPS));\n  function craftingKeep(s, resource) {\n    const use = roundUp(craftingUse(s, resource));\n    const typed = s.craftingExtra?.[s.craftingExtraAs]?.[resource] ?? 0;\n    const extra = s.craftingExtraAs === "percent" ? roundUp(use * typed / 100) : typed;\n    return { use, keep: use + extra };\n  }\n  function resourceMinimum(s, resource) {\n    if (s.keepFromCrafting) return craftingKeep(s, resource).keep;\n    const v = s.resourceMinimums?.[resource];\n    return Number.isFinite(v) && v > 0 ? v : 0;\n  }\n  function resourceImport(s, resource) {\n    const v = s.resourceImports?.[resource];\n    return Number.isFinite(v) && v > 0 ? v : 0;\n  }\n  function ownNeed(s, resource) {\n    return resourceMinimum(s, resource) - resourceImport(s, resource);\n  }\n  function buildingUpkeep(s, resource) {\n    let sum = 0;\n    for (const b of UPKEEP_BUILDINGS) {\n      sum += (s.upkeepBuildings?.[b.key] ?? 0) * (b.consumes[resource] ?? 0);\n    }\n    return sum;\n  }\n  function researchAt({ research, rpBonus = 0, tax }) {\n    return research.base * (PRODUCTION_BASE - tax + rpBonus) / 100 + research.flat;\n  }\n  function basicProduction({ plots, yield: y, bonus, tax }) {\n    return plots * y * (PRODUCTION_BASE - tax + bonus) / 100;\n  }\n  function distance(dx, dy) {\n    const q = 10 ** CLAIM_DISTANCE_DECIMALS;\n    return Math.round(Math.sqrt(dx * dx + dy * dy) * q) / q;\n  }\n  function chanceryFactor(s) {\n    const n = s.upkeepBuildings?.chanceryOfEstates ?? 0;\n    return 1 - 2 * CHANCERY_DISCOUNT_L20 * (1 - 0.5 ** n);\n  }\n  function claimRp(d, level, chancery) {\n    if (level <= 0) return 0;\n    return CLAIM_RP_PER_LEVEL_DISTANCE * d * (level - 1 + chancery);\n  }\n  function claimUpkeep(d, level, chancery = 1, held) {\n    const from = held ?? 0;\n    const rp = level > from ? claimRp(d, level, chancery) - claimRp(d, from, chancery) : 0;\n    return { rp, gold: rp * CLAIM_GOLD_PER_RP };\n  }\n  var sumRp = (claims) => claims.reduce((sum, c) => sum + c.rp, 0);\n  function sovStructure(entry) {\n    return SOV_STRUCTURE_BY_KEY[entry?.structure] ?? SOV_STRUCTURE_BY_KEY[DEFAULT_SOV_STRUCTURE];\n  }\n  function isProductionStructure(entry) {\n    return sovStructure(entry).type === "production";\n  }\n  function structureUpkeep(entry) {\n    return isProductionStructure(entry) ? MILSOV_UPKEEP_BY_LEVEL[entry?.buildingLevel] ?? 0 : 0;\n  }\n  function milsovUpkeep(entries) {\n    return (entries ?? []).reduce((sum, e) => sum + structureUpkeep(e), 0);\n  }\n  function tFood({ bOther, sFood, consumption, k, minimum = 0 }) {\n    return PRODUCTION_BASE + bOther + sFood - (consumption + minimum) / k;\n  }\n  function tRp({ uRp, research, rpBonus = 0, minimum = 0 }) {\n    return PRODUCTION_BASE + rpBonus - 100 * (uRp + minimum - research.flat) / research.base;\n  }\n  function tRes({ milsovAssignments, plots, settings = {} }) {\n    const none = { ceiling: Infinity, binding: null, impossible: false };\n    const upkeep = milsovUpkeep(milsovAssignments ?? []);\n    const fixed = (res) => ownNeed(settings, res) + buildingUpkeep(settings, res);\n    if (upkeep <= 0 && !BASIC_RESOURCES.some((res) => fixed(res) > 0)) return none;\n    let worst = Infinity;\n    let binding = null;\n    for (const res of BASIC_RESOURCES) {\n      const need = upkeep + fixed(res);\n      const perPoint = plots[res] * BASIC_YIELD_L20;\n      const ceiling = perPoint > 0 ? PRODUCTION_BASE + resourceBonus(settings, res) - 100 * need / perPoint : need > 0 ? -Infinity : Infinity;\n      if (ceiling < worst) {\n        worst = ceiling;\n        binding = res;\n      }\n    }\n    return { ceiling: worst, binding, impossible: worst === -Infinity };\n  }\n  function surplusAt({ tax, settings, sFood, uRp, uGold, milsovAssignments }) {\n    const s = settings;\n    const k = computeK(s.plots.food);\n    const upkeep = milsovUpkeep(milsovAssignments ?? []);\n    const consumption = computeConsumption(s);\n    const base = {\n      food: k * (PRODUCTION_BASE - tax + computeBOther(s) + (sFood ?? 0)),\n      rp: researchAt({ research: computeResearch(s), rpBonus: prestigeBonus(s, "research"), tax }),\n      gold: GOLD_PER_TAX_POP * tax * consumption\n    };\n    const out = {\n      tax,\n      food: base.food - consumption + resourceImport(s, "food"),\n      rp: base.rp - (uRp ?? 0) - (s.keptClaimRp ?? 0),\n      gold: base.gold - (uGold ?? 0),\n      upkeep,\n      buildingUpkeep: {}\n    };\n    for (const res of BASIC_RESOURCES) {\n      base[res] = basicProduction({\n        plots: s.plots[res],\n        yield: BASIC_YIELD_L20,\n        bonus: resourceBonus(s, res),\n        tax\n      });\n      out.buildingUpkeep[res] = buildingUpkeep(s, res);\n      out[res] = base[res] + resourceImport(s, res) - upkeep - out.buildingUpkeep[res];\n    }\n    out.base = base;\n    return out;\n  }\n  function tMax({ food, rp, res }) {\n    const candidates = [\n      { name: "cap", value: 100 },\n      { name: "food", value: food },\n      { name: "rp", value: rp },\n      { name: "res", value: res }\n    ];\n    let best = candidates[0];\n    for (const c of candidates) if (c.value < best.value) best = c;\n    return { value: best.value, binding: best.name };\n  }\n  function claimGold(uRp, s) {\n    return (uRp + (s?.keptClaimRp ?? 0)) * CLAIM_GOLD_PER_RP;\n  }\n  function goldNet({ tax, consumption, uGold }) {\n    return GOLD_PER_TAX_POP * tax * consumption - uGold;\n  }\n  var SAVE_EVERY = 3;\n  function runningTotal(xs) {\n    const out = [0];\n    for (const x of xs) out.push(out.at(-1) + x);\n    return out;\n  }\n  function knapsack(candidates, budget, maxItems = Infinity, memo = null) {\n    const needCountDim = candidates.filter((c) => c.slot !== false).length > maxItems;\n    const width = budget + 1;\n    const best = new Float64Array(width);\n    if (!needCountDim) {\n      const bytesPerItem = width;\n      const took = new Uint8Array(candidates.length * bytesPerItem);\n      for (let i = 0; i < candidates.length; i++) {\n        const w = candidates[i].weight;\n        const v = candidates[i].food;\n        if (w > budget) continue;\n        for (let cap = budget; cap >= w; cap--) {\n          const alt = best[cap - w] + v;\n          if (alt > best[cap]) {\n            best[cap] = alt;\n            took[i * bytesPerItem + cap] = 1;\n          }\n        }\n      }\n      return { best, took, bytesPerItem, countLimited: false };\n    }\n    const dp = new Float64Array((maxItems + 1) * width).fill(-Infinity);\n    dp.fill(0, 0, width);\n    let reached = 0;\n    const { items = [], choice = [], saves = [] } = memo ?? {};\n    let same = 0;\n    while (same < items.length && same < candidates.length && items[same].weight === candidates[same].weight && items[same].food === candidates[same].food && items[same].slot === candidates[same].slot) same++;\n    saves.length = Math.min(saves.length, Math.floor(same / SAVE_EVERY) + 1);\n    const from = Math.max(0, saves.length - 1) * SAVE_EVERY;\n    if (saves.length) {\n      dp.set(saves.at(-1).dp);\n      reached = saves.at(-1).reached;\n    }\n    const weights = candidates.slice(0, from).filter((c) => c.slot !== false).map((c) => c.weight).sort((a, b) => a - b);\n    let uncounted = candidates.slice(0, from).reduce((sum, c) => sum + (c.slot === false ? c.weight : 0), 0);\n    for (let i = from; i < candidates.length; i++) {\n      if (memo && i % SAVE_EVERY === 0 && i / SAVE_EVERY === saves.length) {\n        saves.push({ dp: dp.slice(0, (reached + 1) * width), reached });\n      }\n      const w = candidates[i].weight;\n      const v = candidates[i].food;\n      const used = candidates[i].slot === false ? 0 : 1;\n      const marks = choice[i]?.fill(0) ?? new Uint8Array(dp.length);\n      choice[i] = marks;\n      reached = Math.min(maxItems, reached + used);\n      const lightest = runningTotal(weights);\n      if (used) weights.push(w);\n      else uncounted += w;\n      weights.sort((a, b) => a - b);\n      const heaviest = runningTotal([...weights].reverse());\n      for (let c = reached; c >= used; c--) {\n        const row = dp.subarray(c * width, (c + 1) * width);\n        const below = dp.subarray((c - used) * width, (c - used + 1) * width);\n        const at = c * width;\n        const low = w + lightest[c - used];\n        const high = Math.min(budget, heaviest[c] + uncounted);\n        if (high < low) continue;\n        const improves = below[high - w] + v > row[high];\n        for (let cap = high; cap >= low; cap--) {\n          const alt = below[cap - w] + v;\n          if (alt > row[cap]) {\n            row[cap] = alt;\n            marks[at + cap] = 1;\n          }\n        }\n        if (improves) {\n          row.fill(row[high], high + 1);\n          marks.fill(1, at + high + 1, at + width);\n        }\n      }\n    }\n    if (memo) Object.assign(memo, { items: candidates, choice, saves });\n    const bestCount = new Int32Array(width);\n    for (let cap = 0; cap <= budget; cap++) {\n      let m = 0;\n      let mc = 0;\n      for (let c = 0; c <= reached; c++) {\n        if (dp[c * width + cap] > m) {\n          m = dp[c * width + cap];\n          mc = c;\n        }\n      }\n      best[cap] = m;\n      bestCount[cap] = mc;\n    }\n    return { best, choice, bestCount, width, countLimited: true };\n  }\n  function recoverSet(candidates, dpResult, spend) {\n    const chosen = [];\n    let cap = spend;\n    if (dpResult.countLimited) {\n      const { choice, bestCount, width } = dpResult;\n      let count = bestCount[cap];\n      for (let i = candidates.length - 1; i >= 0; i--) {\n        if (choice[i][count * width + cap] === 1) {\n          chosen.push(i);\n          cap -= candidates[i].weight;\n          if (candidates[i].slot !== false) count--;\n        }\n      }\n      return chosen.reverse();\n    }\n    for (let i = candidates.length - 1; i >= 0; i--) {\n      if (dpResult.took[i * dpResult.bytesPerItem + cap] === 1) {\n        chosen.push(i);\n        cap -= candidates[i].weight;\n      }\n    }\n    return chosen.reverse();\n  }\n  function milsovHeadroom({\n    tax,\n    settings,\n    uRp = 0,\n    buildingsUsed = 0,\n    upkeepUsed = 0\n  }) {\n    const s = settings;\n    const slots = Math.max(0, (s.maxBuildings ?? MAX_SOV_BUILDINGS) - buildingsUsed);\n    if (!Number.isFinite(tax)) return { rp: 0, upkeep: 0, slots };\n    let upkeep = Infinity;\n    for (const res of BASIC_RESOURCES) {\n      const produced = basicProduction({\n        plots: s.plots[res],\n        yield: BASIC_YIELD_L20,\n        bonus: resourceBonus(s, res),\n        tax\n      });\n      upkeep = Math.min(\n        upkeep,\n        produced - ownNeed(s, res) - buildingUpkeep(s, res) - upkeepUsed\n      );\n    }\n    return {\n      rp: Math.max(0, researchAt({\n        research: computeResearch(s),\n        rpBonus: prestigeBonus(s, "research"),\n        tax\n      }) - uRp - resourceMinimum(s, "research")),\n      upkeep: Math.max(0, upkeep),\n      slots\n    };\n  }\n  function descriptorBonus(tile, structure) {\n    const d = tile?.descriptor;\n    return d && structure && d.sovKey === structure ? d.bonus ?? 0 : 0;\n  }\n  function planMilsov({\n    tiles,\n    headroom,\n    chancery = 1,\n    structure,\n    kept = [],\n    enough = null\n  }) {\n    const slots = Math.max(Math.floor(headroom.slots), kept.length);\n    const RATE = [chancery, 1, 1, 1, 1];\n    const worth = (t) => MILSOV_BONUS_PER_LEVEL + descriptorBonus(t, structure);\n    const groups = [];\n    const add = (t, minLevel) => {\n      let g = groups.find((x) => x.worth === worth(t));\n      if (!g) {\n        g = { worth: worth(t), tiles: [], floor: new Array(MILSOV_MAX_LEVEL).fill(0) };\n        groups.push(g);\n      }\n      g.tiles.push(t);\n      for (let j = 0; j < minLevel; j++) g.floor[j] += 1;\n    };\n    [...kept].sort((a, b) => b.buildingLevel - a.buildingLevel || a.d - b.d).forEach((t) => add(t, t.buildingLevel));\n    tiles.forEach((t) => add(t, 0));\n    groups.sort((a, b) => b.worth - a.worth);\n    for (const g of groups) {\n      g.D = [];\n      for (let j = 0; j < MILSOV_MAX_LEVEL; j++) {\n        const pre = [0];\n        g.tiles.forEach((t, i) => pre.push(pre[i] + ((t.held ?? 0) > j ? 0 : t.d)));\n        g.D.push(pre);\n      }\n      g.rpOf = (j, m2) => CLAIM_RP_PER_LEVEL_DISTANCE * RATE[j] * g.D[j][m2];\n    }\n    const finish = (counts) => {\n      const placed = [];\n      const levels = [];\n      let bonus = 0;\n      let rp = 0;\n      let upkeep = 0;\n      groups.forEach((g, c) => {\n        g.tiles.forEach((t, i) => {\n          const level = counts[c].filter((m2) => m2 > i).length;\n          if (level === 0) return;\n          placed.push(t);\n          levels.push(level);\n          bonus += level * g.worth;\n        });\n        counts[c].forEach((m2, j) => {\n          rp += g.rpOf(j, m2);\n          upkeep += MILSOV_UPKEEP_STEP[j] * m2;\n        });\n      });\n      return { placed, levels, bonus, rp, upkeep, buildings: placed.length };\n    };\n    const all = groups.reduce((sum, g) => sum + g.tiles.length, 0);\n    const layerTotal = MILSOV_UPKEEP_STEP.reduce((a, b) => a + b, 0);\n    const topRp = groups.reduce((sum, g) => sum + g.D.reduce((s, _, j) => s + g.rpOf(j, g.tiles.length), 0), 0);\n    if (all <= slots && topRp <= headroom.rp + EPS && layerTotal * all <= headroom.upkeep + EPS) {\n      const most = finish(groups.map((g) => new Array(MILSOV_MAX_LEVEL).fill(g.tiles.length)));\n      return enough === null || most.bonus >= enough ? most : null;\n    }\n    const restBound = (c, free) => {\n      let bound = 0;\n      let left = free;\n      for (let i = c; i < groups.length; i++) {\n        const n = Math.min(groups[i].floor[0] + left, groups[i].tiles.length);\n        bound += MILSOV_MAX_LEVEL * n * groups[i].worth;\n        left -= n - groups[i].floor[0];\n      }\n      return bound;\n    };\n    const byValue = (steps) => steps.map((s) => ({ ...s, ratio: s.cost > 0 ? groups[s.c].worth / s.cost : Infinity })).sort((a, b) => b.ratio - a.ratio || a.c - b.c);\n    const upkeepSteps = [];\n    const rpSteps = [];\n    groups.forEach((g, c) => {\n      for (let k = 0; k < MILSOV_MAX_LEVEL; k++) {\n        upkeepSteps.push({ c, k, cost: MILSOV_UPKEEP_STEP[k], cap: Infinity });\n        const bare = g.tiles.filter((t) => (t.held ?? 0) <= k);\n        rpSteps.push({ c, k, cost: 0, cap: g.tiles.length - bare.length });\n        if (bare.length) {\n          const nearest = Math.min(...bare.map((t) => t.d));\n          rpSteps.push({ c, k, cost: CLAIM_RP_PER_LEVEL_DISTANCE * RATE[k] * nearest, cap: Infinity });\n        }\n      }\n      g.floorFrom = [0];\n      for (let k = MILSOV_MAX_LEVEL - 1; k >= 0; k--) {\n        g.floorFrom.unshift(g.floorFrom[0] + g.floor[k] * g.worth);\n      }\n    });\n    const upkeepOrder = byValue(upkeepSteps);\n    const rpOrder = byValue(rpSteps);\n    const budgetBound = (order, c, j, v, free, budget) => {\n      let bound = groups[c].floorFrom[j + 1];\n      for (let i = c + 1; i < groups.length; i++) bound += groups[i].floorFrom[0];\n      let left = Math.max(0, budget);\n      for (const s of order) {\n        let n = 0;\n        if (s.c === c) n = s.k > j ? v : 0;\n        else if (s.c > c) n = Math.min(groups[s.c].floor[0] + free, groups[s.c].tiles.length);\n        n = Math.min(n, s.cap);\n        if (n <= 0) continue;\n        const perLevel = groups[s.c].worth;\n        if (s.cost === 0) {\n          bound += n * perLevel;\n          continue;\n        }\n        const take = Math.min(n, left / s.cost);\n        bound += take * perLevel;\n        left -= take * s.cost;\n        if (left <= 0) break;\n      }\n      return bound;\n    };\n    const leastGain = groups.every((g) => Number.isInteger(g.worth)) ? 1 : 0;\n    const m = groups.map(() => new Array(MILSOV_MAX_LEVEL).fill(0));\n    let best = enough === null ? null : { counts: null, bonus: enough, rp: Infinity };\n    const search = (c, j, bonus, rp, upkeep, used) => {\n      if (enough !== null && best.counts) return;\n      if (c === groups.length) {\n        if (!best || bonus > best.bonus + EPS || bonus > best.bonus - EPS && rp < best.rp - EPS) {\n          best = { counts: m.map((x) => [...x]), bonus, rp };\n        }\n        return;\n      }\n      if (j === MILSOV_MAX_LEVEL) {\n        search(c + 1, 0, bonus, rp, upkeep, used);\n        return;\n      }\n      const g = groups[c];\n      const floor = g.floor[j];\n      const rpAbove = (v) => g.rpOf(j, v) - g.rpOf(j, floor);\n      const upkeepAbove = (v) => MILSOV_UPKEEP_STEP[j] * (v - floor);\n      const cap = j === 0 ? Math.min(g.tiles.length, floor + slots - used) : m[c][j - 1];\n      let vMax = floor;\n      while (vMax < cap && rp + rpAbove(vMax + 1) <= headroom.rp + EPS && upkeep + upkeepAbove(vMax + 1) <= headroom.upkeep + EPS) vMax++;\n      for (let v = vMax; v >= floor; v--) {\n        const free = slots - used - (j === 0 ? v - floor : 0);\n        if (best) {\n          const bound = bonus + (MILSOV_MAX_LEVEL - j) * v * g.worth + restBound(c + 1, free);\n          if (bound < best.bonus - EPS) break;\n          if (bound < best.bonus + EPS && rp >= best.rp - EPS) break;\n          const reached = bonus + v * g.worth;\n          const byBudget = reached + Math.min(\n            budgetBound(upkeepOrder, c, j, v, free, headroom.upkeep - upkeep - upkeepAbove(v)),\n            budgetBound(rpOrder, c, j, v, free, headroom.rp - rp - rpAbove(v))\n          );\n          if (byBudget < best.bonus - EPS) continue;\n          if (byBudget < best.bonus + leastGain - EPS && reached + budgetBound(rpOrder, c, j, v, free, best.rp - rp - rpAbove(v)) < best.bonus - EPS) continue;\n        }\n        m[c][j] = v;\n        search(\n          c,\n          j + 1,\n          bonus + v * g.worth,\n          rp + rpAbove(v),\n          upkeep + upkeepAbove(v),\n          used + (j === 0 ? v - floor : 0)\n        );\n      }\n      m[c][j] = 0;\n    };\n    let floorRp = 0;\n    let floorUpkeep = 0;\n    for (const g of groups) {\n      g.floor.forEach((n, j) => {\n        floorRp += g.rpOf(j, n);\n        floorUpkeep += MILSOV_UPKEEP_STEP[j] * n;\n      });\n    }\n    search(0, 0, 0, floorRp, floorUpkeep, kept.length);\n    return best.counts && finish(best.counts);\n  }\n  function milsovClaims({ placed, levels, structure, chancery }) {\n    return levels.map((level, i) => {\n      const held = placed[i].held ?? 0;\n      return {\n        ...placed[i],\n        structure,\n        // A standing claim keeps its level.\n        sovLevel: Math.max(level, held),\n        buildingLevel: level,\n        ...claimUpkeep(placed[i].d, level, chancery, held)\n      };\n    });\n  }\n  function milsovBlockedBy({ hosts, free, headroom, chancery }) {\n    if (free.length === 0) return "tiles";\n    if (hosts.length === 0) return "water";\n    if (headroom.slots < 1) return "slots";\n    if (headroom.upkeep + EPS < MILSOV_UPKEEP_BY_LEVEL[1]) return "upkeep";\n    const nearest = hosts.reduce((d, t) => Math.min(d, (t.held ?? 0) > 0 ? 0 : t.d), Infinity);\n    const cheapest = claimUpkeep(nearest, 1, chancery).rp;\n    if (headroom.rp + EPS < cheapest) return "rp";\n    return null;\n  }\n  function prepareSite({ neighbours, settings, foodMemo }) {\n    const s = settings;\n    const chancery = chanceryFactor(s);\n    const maxBuildings = s.maxBuildings ?? MAX_SOV_BUILDINGS;\n    const structure = s.milsovStructure || null;\n    const tiles = neighbours.map((n, idx) => ({ ...n, idx, d: distance(n.dx, n.dy) })).sort((a, b) => a.d - b.d || a.food - b.food);\n    const isKept = (t) => t.held > 0 && !!t.heldStructure;\n    const isFood = (t) => SOV_STRUCTURE_BY_KEY[t.heldStructure].boosts === "food";\n    const keptStructures = tiles.filter((t) => isKept(t) && !isFood(t)).map((t) => ({\n      ...t,\n      structure: t.heldStructure,\n      sovLevel: t.held,\n      buildingLevel: t.heldBuilding,\n      rp: 0,\n      gold: 0\n    }));\n    const byDistance = tiles.filter((t) => !isKept(t) || isFood(t));\n    const keptFood = byDistance.filter(isKept).map((t) => ({ ...t, level: t.held, rp: 0, gold: 0 }));\n    const keptHosts = keptStructures.filter((k) => k.structure === structure);\n    const foodAtLevel = (t) => t.food * t.heldBuilding / FOOD_CLAIM_LEVEL;\n    const foodClaim = (t) => {\n      const up = claimUpkeep(t.d, FOOD_CLAIM_LEVEL, chancery, t.held);\n      return { ...t, level: FOOD_CLAIM_LEVEL, ...up, weight: Math.ceil(Math.max(0, up.rp - EPS)) };\n    };\n    const foodCandidates = [\n      ...byDistance.filter((t) => t.food > 0 && !isKept(t)).map(foodClaim),\n      // Raising a kept claim adds the rest of its food, in the slot it already has.\n      ...keptFood.filter((t) => foodAtLevel(t) < t.food).map((t) => ({\n        ...foodClaim(t),\n        food: t.food - foodAtLevel(t),\n        slot: false,\n        raises: true\n      }))\n    ];\n    const rpBonus = prestigeBonus(s, "research");\n    const budget = Math.max(0, Math.round(researchAt({ research: computeResearch(s), rpBonus, tax: 0 })));\n    const dp = knapsack(\n      foodCandidates,\n      budget,\n      Math.max(0, maxBuildings - keptFood.length - keptStructures.length),\n      foodMemo\n    );\n    const keptFoodTotal = keptFood.reduce((sum, t) => sum + foodAtLevel(t), 0);\n    for (let spend = 0; spend <= budget; spend++) dp.best[spend] += keptFoodTotal;\n    return {\n      settings: s,\n      chancery,\n      structure,\n      k: computeK(s.plots.food),\n      bOther: computeBOther(s),\n      consumption: computeConsumption(s),\n      research: computeResearch(s),\n      rpBonus,\n      minFood: ownNeed(s, "food"),\n      minRp: resourceMinimum(s, "research"),\n      byDistance,\n      keptFood,\n      keptStructures,\n      keptHosts,\n      keptFixed: keptStructures.filter((k) => !keptHosts.includes(k)),\n      foodCandidates,\n      budget,\n      dp\n    };\n  }\n  function foodClaims(ctx, spend) {\n    const chosen = recoverSet(ctx.foodCandidates, ctx.dp, spend).map((i) => ctx.foodCandidates[i]);\n    const raised = new Map(chosen.filter((c) => c.raises).map((c) => [c.idx, c]));\n    const tiles = [\n      // A raising candidate carries only the food it adds; the claim gives it all.\n      ...ctx.keptFood.map((t) => raised.has(t.idx) ? { ...raised.get(t.idx), food: t.food } : t),\n      ...chosen.filter((c) => !c.raises)\n    ];\n    return { spend, tiles, rp: sumRp(tiles) };\n  }\n  function foodSpendFor(ctx, tax) {\n    const needed = tax - PRODUCTION_BASE - ctx.bOther + (ctx.consumption + ctx.minFood) / ctx.k;\n    if (!(ctx.dp.best[ctx.budget] >= needed - EPS)) return null;\n    let lo = 0;\n    let hi = ctx.budget;\n    while (lo < hi) {\n      const mid = lo + hi >> 1;\n      if (ctx.dp.best[mid] >= needed - EPS) hi = mid;\n      else lo = mid + 1;\n    }\n    return lo;\n  }\n  function bestFoodSpend(ctx, tax) {\n    const produced = researchAt({ research: ctx.research, rpBonus: ctx.rpBonus, tax });\n    const affordable = Math.max(0, Math.min(ctx.budget, Math.floor(produced - ctx.minRp)));\n    const target = ctx.dp.best[affordable];\n    let lo = 0;\n    let hi = affordable;\n    while (lo < hi) {\n      const mid = lo + hi >> 1;\n      if (ctx.dp.best[mid] >= target - EPS) hi = mid;\n      else lo = mid + 1;\n    }\n    return lo;\n  }\n  function planSiteAt(ctx, tax, { bestEffort = false, enough = null } = {}) {\n    const s = ctx.settings;\n    if (!Number.isFinite(tax)) return null;\n    const cheapest = foodSpendFor(ctx, tax);\n    let food = cheapest === null ? null : foodClaims(ctx, cheapest);\n    const produced = researchAt({ research: ctx.research, rpBonus: ctx.rpBonus, tax });\n    const holds = !!food && produced - food.rp - ctx.minRp >= -EPS;\n    if (!holds) {\n      if (!bestEffort) return null;\n      food = foodClaims(ctx, bestFoodSpend(ctx, tax));\n    }\n    const { spend, tiles, rp: foodRp } = food;\n    const claimed = new Set(tiles.map((t) => t.idx));\n    const free = ctx.byDistance.filter((t) => !claimed.has(t.idx));\n    const hosts = free.filter((t) => !t.water);\n    const fixedUpkeep = milsovUpkeep(ctx.keptFixed);\n    const headroom = milsovHeadroom({\n      tax,\n      settings: s,\n      uRp: foodRp,\n      buildingsUsed: tiles.length + ctx.keptFixed.length,\n      upkeepUsed: fixedUpkeep\n    });\n    const military = planMilsov({\n      tiles: ctx.structure ? hosts : [],\n      headroom,\n      chancery: ctx.chancery,\n      structure: ctx.structure,\n      kept: ctx.keptHosts,\n      enough\n    });\n    if (!military) return null;\n    const placed = milsovClaims({\n      placed: military.placed,\n      levels: military.levels,\n      structure: ctx.structure,\n      chancery: ctx.chancery\n    });\n    const milsov = [...ctx.keptFixed, ...placed];\n    const sFood = ctx.dp.best[spend];\n    const milsovRp = sumRp(milsov);\n    const uRp = foodRp + milsovRp;\n    const uGold = claimGold(uRp, s);\n    const resCeiling = tRes({ milsovAssignments: milsov, plots: s.plots, settings: s });\n    const ceiling = tMax({\n      food: tFood({\n        bOther: ctx.bOther,\n        sFood,\n        consumption: ctx.consumption,\n        k: ctx.k,\n        minimum: ctx.minFood\n      }),\n      rp: tRp({ uRp, research: ctx.research, rpBonus: ctx.rpBonus, minimum: ctx.minRp }),\n      res: resCeiling.ceiling\n    });\n    const goldLeft = goldNet({ tax, consumption: ctx.consumption, uGold });\n    return {\n      tax,\n      // False when anything falls short at this tax: food, research, gold or a\n      // basic resource below its minimum.\n      runs: tax <= ceiling.value + EPS && goldLeft >= resourceMinimum(s, "gold") - EPS,\n      tMax: ceiling.value,\n      binding: ceiling.binding,\n      sFood,\n      spend,\n      uRp,\n      uGold,\n      goldNet: goldLeft,\n      surplus: surplusAt({ tax, settings: s, sFood, uRp, uGold, milsovAssignments: milsov }),\n      tiles,\n      free,\n      headroom,\n      milsov,\n      milsovBonus: military.bonus,\n      milsovUpkeep: military.upkeep + fixedUpkeep,\n      milsovRp,\n      milsovGold: milsov.reduce((sum, a) => sum + a.gold, 0),\n      milsovBlocked: ctx.structure && placed.length === 0 ? milsovBlockedBy({ hosts, free, headroom, chancery: ctx.chancery }) : null,\n      resCeiling: resCeiling.ceiling,\n      resBinding: resCeiling.binding,\n      resImpossible: resCeiling.impossible\n    };\n  }\n  function milsovAtFloor(ctx, { required, floor, ceiling }) {\n    const reaches = (tax) => planSiteAt(ctx, tax, { enough: required }) !== null;\n    let lo = Math.ceil(floor);\n    if (!reaches(lo)) return null;\n    let hi = Math.floor(ceiling);\n    while (hi - lo > 1) {\n      const mid = Math.floor((lo + hi) / 2);\n      if (reaches(mid)) lo = mid;\n      else hi = mid;\n    }\n    return planSiteAt(ctx, lo);\n  }\n  function siteCeiling(ctx) {\n    const res = tRes({\n      milsovAssignments: ctx.keptStructures,\n      plots: ctx.settings.plots,\n      settings: ctx.settings\n    }).ceiling;\n    const ceilingAt = (sFood, uRp) => tMax({\n      food: tFood({\n        bOther: ctx.bOther,\n        sFood,\n        consumption: ctx.consumption,\n        k: ctx.k,\n        minimum: ctx.minFood\n      }),\n      rp: tRp({ uRp, research: ctx.research, rpBonus: ctx.rpBonus, minimum: ctx.minRp }),\n      res\n    });\n    let winner = null;\n    for (let spend = 0; spend <= ctx.budget; spend++) {\n      const sFood = ctx.dp.best[spend];\n      const t = ceilingAt(sFood, spend);\n      const net = goldNet({\n        tax: t.value,\n        consumption: ctx.consumption,\n        uGold: claimGold(spend, ctx.settings)\n      });\n      if (!winner || betterPlan({ tMax: t.value, uRp: spend, goldNet: net }, winner)) {\n        winner = { tMax: t.value, binding: t.binding, sFood, spend };\n      }\n    }\n    const exact = ceilingAt(winner.sFood, foodClaims(ctx, winner.spend).rp);\n    return { ...winner, tMax: exact.value, binding: exact.binding };\n  }\n  function scoreSite({ neighbours, settings }) {\n    return scoreSiteFrom(prepareSite({ neighbours, settings }));\n  }\n  function scoreSiteFrom(ctx) {\n    const s = ctx.settings;\n    const winner = siteCeiling(ctx);\n    const plan = planSiteAt(ctx, settableTax(winner.tMax)) ?? fallbackPlan(ctx, winner);\n    const required = ctx.structure ? Math.max(0, s.milsovMinBonus ?? 0) : 0;\n    const floor = Math.min(s.tMin ?? 0, plan.tax);\n    const reach = required > 0 && plan.milsovBonus < required && Number.isFinite(plan.tax) ? milsovAtFloor(ctx, { required, floor, ceiling: plan.tax }) : null;\n    return {\n      ...plan,\n      // Ranked at the whole-number rate; `tMaxExact` is the unrounded ceiling.\n      tMax: plan.tax,\n      tMaxExact: winner.tMax,\n      // Named from the exact ceiling.\n      binding: winner.binding,\n      // The highest tax reaching the minimum bonus, when it is not met for free.\n      milsovMinTax: reach ? reach.tax : null,\n      milsovMinBonusAt: reach ? reach.milsovBonus : null,\n      // Not reachable at any tax the user accepts.\n      milsovShortfall: required > 0 && plan.milsovBonus < required && !reach\n    };\n  }\n  function fallbackPlan(ctx, winner) {\n    const { tiles } = foodClaims(ctx, winner.spend);\n    const claimed = new Set(tiles.map((t) => t.idx));\n    const free = ctx.byDistance.filter((t) => !claimed.has(t.idx));\n    const keptUpkeep = milsovUpkeep(ctx.keptStructures);\n    const headroom = milsovHeadroom({\n      tax: winner.tMax,\n      settings: ctx.settings,\n      uRp: winner.spend,\n      buildingsUsed: tiles.length + ctx.keptStructures.length,\n      upkeepUsed: keptUpkeep\n    });\n    return {\n      tax: winner.tMax,\n      tMax: winner.tMax,\n      binding: "food",\n      sFood: winner.sFood,\n      spend: winner.spend,\n      uRp: winner.spend,\n      uGold: claimGold(winner.spend, ctx.settings),\n      goldNet: goldNet({\n        tax: winner.tMax,\n        consumption: ctx.consumption,\n        uGold: claimGold(winner.spend, ctx.settings)\n      }),\n      surplus: null,\n      tiles,\n      free,\n      headroom,\n      milsov: ctx.keptStructures,\n      milsovBonus: ctx.keptHosts.reduce((sum, k) => sum + k.buildingLevel * (MILSOV_BONUS_PER_LEVEL + descriptorBonus(k, ctx.structure)), 0),\n      milsovUpkeep: keptUpkeep,\n      milsovRp: 0,\n      milsovGold: 0,\n      milsovBlocked: ctx.structure ? milsovBlockedBy({\n        hosts: free.filter((t) => !t.water),\n        free,\n        headroom,\n        chancery: ctx.chancery\n      }) : null,\n      resCeiling: Infinity,\n      resBinding: null,\n      resImpossible: false\n    };\n  }\n  function betterPlan(a, b) {\n    if (a.tMax > b.tMax + EPS) return true;\n    if (a.tMax < b.tMax - EPS) return false;\n    if (a.uRp < b.uRp - EPS) return true;\n    if (a.uRp > b.uRp + EPS) return false;\n    return a.goldNet > b.goldNet;\n  }\n\n  // src/settings.js\n  var SETTINGS_FIELDS = [\n    { key: "plots", group: "Settle Tile", label: "Settle Plot Allocation", type: "plots" },\n    {\n      key: "cityConsumption",\n      group: "City Food",\n      label: "Food Consumed per Hour",\n      type: "number",\n      min: 1,\n      max: 1e6,\n      integer: true,\n      fallback: DEFAULT_CITY_CONSUMPTION\n    },\n    { key: "naturesBounty", group: "City Food", label: "Nature\'s Bounty", type: "checkbox" },\n    {\n      key: "natureFrom",\n      group: "City Food",\n      label: "Cast From",\n      type: "caster",\n      hint: `The town that casts Nature\\u2019s Bounty here; the Geomancers\\u2019 Retreats in its profile set the bonus. Lists towns with a profile and a retreat; at most ${NATURES_BOUNTY_BY_RETREATS.length - 1} retreats count.`,\n      enabledWhen: (s) => !!s.naturesBounty\n    },\n    {\n      key: "geomancerRetreats",\n      group: "City Food",\n      label: "Geomancer Retreats",\n      type: "select",\n      parse: "number",\n      options: NATURES_BOUNTY_BY_RETREATS.map((bonus, n) => ({ value: n, label: `${n} (+${bonus}%)` })),\n      enabledWhen: (s) => !!s.naturesBounty && !s.natureFrom\n    },\n    {\n      key: "cityCount",\n      group: "City Food",\n      label: "Number of Cities",\n      type: "number",\n      min: 1,\n      max: 999,\n      integer: true,\n      fallback: 1,\n      shared: true\n    },\n    { key: "isCapital", group: "City Food", label: "This City is the Capital", short: "Capital", type: "checkbox" },\n    // Both are flat additions the research reading contains, so it does not\n    // override them.\n    {\n      key: "allembine",\n      group: "Research",\n      label: `Allembine Research (+${ALLEMBINE_RP}/hr)`,\n      type: "checkbox"\n    },\n    {\n      key: "overflowingInsight",\n      group: "Research",\n      label: `Overflowing Insight (+${OVERFLOWING_INSIGHT_RP}/hr)`,\n      type: "checkbox"\n    },\n    {\n      key: "rpCalibration",\n      group: "Research",\n      label: "Measured Research Output",\n      type: "calibration"\n    },\n    // Drawn as one table, a row per production. The Flourmill is food\'s booster.\n    {\n      key: "resourceBoosters",\n      group: "Production",\n      label: "Booster Buildings at Level 20",\n      type: "boosters"\n    },\n    {\n      key: "flourMill",\n      group: "Production",\n      label: `Flourmill at Level 20 (+${FLOUR_MILL_L20}%)`,\n      type: "checkbox"\n    },\n    {\n      key: "prestige",\n      group: "Production",\n      label: "Prestige Production Boost",\n      type: "prestige"\n    },\n    {\n      key: "resourceMinimums",\n      group: "Production",\n      label: "Minimum Surplus per Hour",\n      type: "minimums"\n    },\n    {\n      key: "resourceImports",\n      group: "Production",\n      label: "Brought In per Hour",\n      type: "imports"\n    },\n    { key: "craftedItems", group: "Crafting", label: "In Constant Production", type: "craftedItems" },\n    {\n      key: "gnomeBrew",\n      group: "Crafting",\n      label: `Gnome Brew (\\u2212${GNOME_BREW_FOOD} food per Beer)`,\n      type: "checkbox",\n      hint: "A discovery each city earns for itself."\n    },\n    {\n      key: "keepFromCrafting",\n      group: "Crafting",\n      label: "Set from Crafting",\n      type: "checkbox",\n      hint: "Fills in Production\\u2019s Keep per hour from what you ticked above, plus any extra. Turn it off to type your own."\n    },\n    {\n      key: "craftingExtraAs",\n      group: "Crafting",\n      label: "Extra As",\n      type: "select",\n      options: [{ value: "amount", label: "Amount per hour" }, { value: "percent", label: "% of crafting use" }],\n      hint: "Amount per hour adds a fixed number. % of crafting use adds a share of what crafting uses."\n    },\n    { key: "craftingExtra", group: "Crafting", label: "Extra", type: "craftingExtra" },\n    {\n      key: "upkeepBuildings",\n      group: "City Buildings",\n      label: "How many of each at level 20",\n      type: "upkeepBuildings"\n    },\n    { key: "rClaim", group: "Sovereignty", label: "Claim Radius", type: "number", min: 1, max: 6, integer: true, fallback: 3 },\n    { key: "milsovStructure", group: "Sovereignty", label: "Military Structure", type: "milsov" },\n    {\n      key: "ownClaimsAvailable",\n      group: "Sovereignty",\n      label: "Treat Your Own Claims as Available",\n      type: "checkbox",\n      shared: true,\n      hint: "On: tiles you claim count as free ground. Off: only the town that holds them can use them. Site Search always leaves them alone."\n    },\n    { key: "tMin", group: "Site Filters", label: "Minimum Tax (%)", type: "number", min: 0, max: 100 },\n    {\n      key: "milsovMinBonus",\n      group: "Site Filters",\n      label: "Minimum Military Bonus (%)",\n      type: "number",\n      min: 0,\n      max: 1e3,\n      integer: true,\n      fallback: 0,\n      hint: "Only sites that can reach this at your Minimum Tax or above. Needs a Military Structure in the Site Search profile.",\n      enabledWhen: (s) => !!s.milsovStructure\n    },\n    { key: "dOther", group: "Site Filters", label: "Minimum Distance to Other Players", type: "number", min: 0, max: 100 },\n    { key: "dOwn", group: "Site Filters", label: "Minimum Distance to Your Cities", type: "number", min: 0, max: 100 },\n    { key: "dAlliance", group: "Site Filters", label: "Minimum Distance to Alliance Towns", type: "number", min: 0, max: 100 },\n    {\n      key: "plotMatch",\n      group: "Site Filters",\n      label: "Match Your Plot Allocation",\n      type: "select",\n      options: [\n        { value: "none", label: "None" },\n        { value: "all", label: "All Plots" },\n        { value: "food", label: "Food Only" }\n      ],\n      hint: "Lists only sites that already have the plots in Site Search\\u2019s Settle Tile: all five, or just the food. Food Only plans each site on its own plots, not the allocation."\n    },\n    {\n      key: "siteTerrains",\n      group: "Site Filters",\n      subsection: "Terrain",\n      label: "Site Tile",\n      type: "terrains",\n      hint: "Only sites on the ticked terrain. None ticked: any terrain."\n    },\n    {\n      key: "surroundTerrains",\n      group: "Site Filters",\n      label: "Surrounding Tiles",\n      type: "terrains",\n      hint: "Only sites with enough of the 8 tiles around them on the ticked terrain. River banks count as Plains. None ticked: any site."\n    },\n    {\n      key: "surroundMin",\n      group: "Site Filters",\n      label: "Minimum on Ticked Terrain (of 8)",\n      type: "number",\n      min: 0,\n      max: 8,\n      integer: true,\n      fallback: 8,\n      hint: "Tiles past the edge of the world don\\u2019t count."\n    },\n    {\n      key: "theme",\n      group: "Display",\n      label: "Theme",\n      type: "select",\n      menu: true,\n      options: [{ value: "ink", label: "Ink" }, { value: "parchment", label: "Parchment" }]\n    },\n    {\n      key: "autoMinimizeOffMap",\n      group: "Display",\n      label: "Minimise when off the World Map",\n      type: "checkbox",\n      menu: true,\n      hint: "Folds the panel to its icon off the World Map, the only page with map data."\n    },\n    {\n      key: "mapOverlay",\n      group: "Display",\n      label: "Mark sites on the World Map",\n      type: "checkbox",\n      menu: true,\n      hint: "Numbers the top ten after a Scan and draws the plan after Optimise, on the game\\u2019s own map."\n    }\n  ];\n  var TOWN_KEYS = SETTINGS_FIELDS.filter((f) => !f.menu && !f.shared && f.group !== "Site Filters").map((f) => f.key);\n  function sitePlanSettings(settings, rs) {\n    return settings.plotMatch === "food" ? { ...settings, plots: rs } : settings;\n  }\n\n  // src/payload.js\n  function tileKey(y, x) {\n    return `${y}|${x}`;\n  }\n  function parseKey(key) {\n    const [y, x] = key.split("|").map(Number);\n    return { x, y };\n  }\n  function parseRs(tile) {\n    if (!tile || typeof tile.rs !== "string") return null;\n    const parts = tile.rs.split("|").map(Number);\n    if (parts.length !== 5 || parts.some(Number.isNaN)) return null;\n    return { wood: parts[0], clay: parts[1], iron: parts[2], stone: parts[3], food: parts[4] };\n  }\n  function foodOf(tile) {\n    const rs = parseRs(tile);\n    return rs ? rs.food : 0;\n  }\n  function basicPlots(rs) {\n    return rs.wood + rs.clay + rs.iron + rs.stone;\n  }\n  var FRESH_WATER = 59;\n  var BANKSIDE = 172;\n  function terrainId(tile) {\n    return tile?.i === FRESH_WATER && foodOf(tile) > 0 ? BANKSIDE : tile?.i;\n  }\n  var WATER_BIOME = 20;\n  function isWaterTile(tile) {\n    if (Number.isFinite(tile?.b)) return tile.b === WATER_BIOME;\n    const rs = parseRs(tile);\n    return !!rs && basicPlots(rs) === 0;\n  }\n  function indexPayload(payload) {\n    const claims = /* @__PURE__ */ new Map();\n    const towns = /* @__PURE__ */ new Map();\n    for (const [key, claim] of Object.entries(payload.s ?? {})) {\n      claims.set(key, claim);\n    }\n    for (const [key, town] of Object.entries(payload.t ?? {})) {\n      towns.set(key, town);\n    }\n    return { claims, towns };\n  }\n  function claimLevel(claim) {\n    const n = Number(claim?.sl);\n    return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;\n  }\n  function townIdentity(town) {\n    const rec = townRecord(town);\n    return rec ? [rec.TownName, rec.TownId].map((v) => String(v ?? "").trim()).filter(Boolean) : [];\n  }\n  function townPlayer(town) {\n    return String(townRecord(town)?.Player ?? "").trim();\n  }\n  function isTownsClaim(claim, town) {\n    if (!claim || !town) return false;\n    const player = townPlayer(town);\n    if (!player || String(claim.pn ?? "").trim() !== player) return false;\n    const own = townIdentity(town);\n    const names = claim.t && typeof claim.t === "object" ? townIdentity(claim.t) : [String(claim.t ?? "").trim()].filter(Boolean);\n    return names.some((n) => own.includes(n));\n  }\n  function isClaimable(tile, key, idx, settings) {\n    if (!tile || tile.sov !== 1) return false;\n    if (tile.imp || tile.brg) return false;\n    const claim = idx.claims.get(key);\n    if (claim) {\n      return isTownsClaim(claim, settings?.homeTown) || claim.rd === "Yours" && !!settings.ownClaimsAvailable;\n    }\n    return true;\n  }\n  var STRUCTURE_KEY_BY_NAME = new Map(SOV_STRUCTURES.map((s) => [s.name, s.key]));\n  function heldClaim(key, idx, settings) {\n    const claim = idx.claims.get(key);\n    if (!isTownsClaim(claim, settings?.preserveTown)) return { level: 0, structure: null, building: 0 };\n    const level = claimLevel(claim) ?? 0;\n    const building = Number(claim.ss);\n    return {\n      level,\n      structure: level > 0 ? STRUCTURE_KEY_BY_NAME.get(claim.b) ?? null : null,\n      // An unreadable building level is taken to match the claim\'s.\n      building: Number.isInteger(building) && building >= 1 && building <= 5 ? building : level\n    };\n  }\n  function isSettleable(tile) {\n    if (!tile) return false;\n    if (tile.set !== void 0) return tile.set === 1;\n    if (tile.imp || tile.brg || tile.npc || IMPASSABLE_TERRAIN.has(tile.i)) return false;\n    const rs = parseRs(tile);\n    if (isWaterTile(tile) || !rs?.food || !basicPlots(rs)) return false;\n    return tile.sov === 1 && tile.hos === 1;\n  }\n  function matchesPlots(tile, { plotMatch, plots }) {\n    if (plotMatch === "none") return true;\n    const rs = parseRs(tile);\n    const keys = plotMatch === "food" ? ["food"] : PLOT_KEYS;\n    return !!rs && keys.every((p) => rs[p] === plots[p]);\n  }\n  function isCandidateSite(tile, key, idx, settings, towns) {\n    if (!isSettleable(tile)) return { ok: false, reason: "not-settleable" };\n    const terrains = settings.siteTerrains ?? [];\n    if (terrains.length && !terrains.includes(TERRAIN_NAMES[terrainId(tile)]?.[1])) {\n      return { ok: false, reason: "terrain" };\n    }\n    if (!matchesPlots(tile, settings)) return { ok: false, reason: "plots" };\n    if (idx.claims.has(key)) return { ok: false, reason: "already-claimed" };\n    if (idx.towns.has(key)) return { ok: false, reason: "town-tile" };\n    const { x, y } = parseKey(key);\n    for (const t of towns) {\n      const d = Math.sqrt((t.x - x) ** 2 + (t.y - y) ** 2);\n      if (t.own) {\n        if (d < settings.dOwn) return { ok: false, reason: "too-close-own" };\n      } else if (t.ally) {\n        if (d < settings.dAlliance) return { ok: false, reason: "too-close-alliance" };\n      } else if (d < settings.dOther) {\n        return { ok: false, reason: "too-close-other" };\n      }\n    }\n    return { ok: true };\n  }\n  function meetsSurroundings(payload, key, settings) {\n    const terrains = settings.surroundTerrains ?? [];\n    if (!terrains.length) return true;\n    const { x, y } = parseKey(key);\n    let matched = 0;\n    for (let dy = -1; dy <= 1; dy++) {\n      for (let dx = -1; dx <= 1; dx++) {\n        if (dx === 0 && dy === 0) continue;\n        const tile = payload.data[tileKey(y + dy, x + dx)];\n        if (terrains.includes(TERRAIN_NAMES[terrainId(tile)]?.[1])) matched += 1;\n      }\n    }\n    return matched >= settings.surroundMin;\n  }\n  function townRecord(town) {\n    if (!town || typeof town !== "object") return null;\n    const isRecord = (o) => !!o && typeof o === "object" && typeof o.TownName === "string" && o.X !== "" && Number.isFinite(Number(o.X)) && o.Y !== "" && Number.isFinite(Number(o.Y));\n    if (isRecord(town)) return town;\n    for (const v of Object.values(town)) if (isRecord(v)) return v;\n    return null;\n  }\n  function extractTowns(payload) {\n    const out = [];\n    for (const [key, town] of Object.entries(payload.t ?? {})) {\n      const rec = townRecord(town);\n      out.push({\n        ...rec ? { x: Number(rec.X), y: Number(rec.Y) } : parseKey(key),\n        name: rec?.TownName ?? "",\n        own: town && town.rd === "Yours",\n        // Confederates ("Confed ") are kept at a stranger\'s distance.\n        ally: town && town.rd === "Alliance",\n        rd: town && town.rd,\n        key\n      });\n    }\n    return out;\n  }\n  function inWorld(x, y) {\n    return x >= WORLD_MIN_X && x <= WORLD_MAX_X && y >= WORLD_MIN_Y && y <= WORLD_MAX_Y;\n  }\n  function collectNeighbourhood(payload, key, rClaim, idx, settings) {\n    const { x, y } = parseKey(key);\n    const neighbours = [];\n    const missing = [];\n    let ring = 0;\n    for (let dy = -rClaim; dy <= rClaim; dy++) {\n      for (let dx = -rClaim; dx <= rClaim; dx++) {\n        if (dx === 0 && dy === 0) continue;\n        if (!inWorld(x + dx, y + dy)) continue;\n        ring += 1;\n        const nKey = tileKey(y + dy, x + dx);\n        const tile = payload.data[nKey];\n        if (!tile) {\n          missing.push(nKey);\n          continue;\n        }\n        if (!isClaimable(tile, nKey, idx, settings)) continue;\n        const { level: held, structure: heldStructure, building: heldBuilding } = heldClaim(\n          nKey,\n          idx,\n          settings\n        );\n        const claim = idx.claims.get(nKey);\n        neighbours.push({\n          dx,\n          dy,\n          food: foodOf(tile),\n          key: nKey,\n          i: terrainId(tile),\n          water: isWaterTile(tile),\n          // Costs downstream are for the levels above this.\n          held,\n          heldStructure,\n          heldBuilding,\n          // A claim stands here that the plan does not keep and prices as bare\n          // ground.\n          relaid: held === 0 && !!claim,\n          descriptor: descriptorFor(terrainId(tile))\n        });\n      }\n    }\n    return { neighbours, missing, ring };\n  }\n  function neighbourhood(payload, key, rClaim, idx, settings) {\n    const { neighbours, missing } = collectNeighbourhood(payload, key, rClaim, idx, settings);\n    return missing.length ? null : neighbours;\n  }\n\n  // src/focus.js\n  function focusRadius(focus, settings) {\n    return focus?.radius ?? Math.round(settings?.rClaim ?? DEFAULT_SETTINGS.rClaim);\n  }\n  function plotsFromRs(rs) {\n    if (!rs) return null;\n    const plots = {};\n    let total = 0;\n    for (const key of PLOT_KEYS) {\n      const v = rs[key];\n      if (!Number.isFinite(v) || v < 0) return null;\n      plots[key] = Math.round(v);\n      total += plots[key];\n    }\n    return total === PLOT_TOTAL ? plots : null;\n  }\n  function resolvePlots(focus, settings, rs) {\n    const configured = settings.plots;\n    if (focus.useConfiguredPlots) {\n      return {\n        plots: configured,\n        source: "config",\n        note: "Planned on City Configuration\\u2019s plot allocation, not this tile\\u2019s ratings."\n      };\n    }\n    const own = plotsFromRs(rs);\n    if (own) {\n      return {\n        plots: own,\n        source: "tile",\n        note: `Planned on this tile\\u2019s own ratings \\u2014 ${PLOT_KEYS.map((p) => own[p]).join("|")}.`\n      };\n    }\n    return {\n      plots: configured,\n      source: "fallback",\n      note: rs ? `This tile\\u2019s ratings do not total ${PLOT_TOTAL} plots, so the City Configuration allocation was used instead.` : "The payload carries no resource ratings for this tile, so the City Configuration allocation was used instead."\n    };\n  }\n  function keptClaims({ centre, radius, idx, chancery, town }) {\n    const claims = [];\n    let rp = 0;\n    let unknownLevel = 0;\n    let otherTown = 0;\n    for (let dy = -radius; dy <= radius; dy++) {\n      for (let dx = -radius; dx <= radius; dx++) {\n        if (dx === 0 && dy === 0) continue;\n        const key = tileKey(centre.y + dy, centre.x + dx);\n        const claim = idx.claims.get(key);\n        if (!claim) continue;\n        if (!isTownsClaim(claim, town)) {\n          if (claim.rd === "Yours") otherTown += 1;\n          continue;\n        }\n        const level = claimLevel(claim);\n        if (level === null) {\n          unknownLevel += 1;\n          continue;\n        }\n        const d = distance(dx, dy);\n        const up = claimUpkeep(d, level, chancery);\n        claims.push({ dx, dy, d, level, key, rp: up.rp, gold: up.gold });\n        rp += up.rp;\n      }\n    }\n    return { claims, rp, unknownLevel, otherTown };\n  }\n  function centreFacts(tile, key, idx) {\n    const claim = idx.claims.get(key);\n    return {\n      settleable: isSettleable(tile),\n      claimedBy: claim ? claim.rd ?? "someone" : null,\n      isTown: idx.towns.has(key)\n    };\n  }\n  function focusSite({ payload, focus, settings }) {\n    if (!payload || !payload.data) {\n      return {\n        ok: false,\n        reason: "no-payload",\n        message: "No map data on screen yet. Pan or zoom the map, then try again."\n      };\n    }\n    const radius = focusRadius(focus, settings);\n    const key = tileKey(focus.y, focus.x);\n    const centre = payload.data[key];\n    if (!centre) {\n      return {\n        ok: false,\n        reason: "centre-missing",\n        message: `${focus.x}|${focus.y} is off screen. Pan the map over that tile, then try again.`\n      };\n    }\n    const idx = indexPayload(payload);\n    const rs = parseRs(centre);\n    const { plots, source: plotSource, note: plotNote } = resolvePlots(focus, settings, rs);\n    let effective = { ...settings, plots, rClaim: radius };\n    const centreTown = idx.towns.get(key);\n    const homeName = centreTown ? townIdentity(centreTown)[0] : void 0;\n    const homeTown = homeName ? centreTown : null;\n    const preserveTown = focus.preserveSovereignty ? homeTown : null;\n    if (homeTown) effective = { ...effective, homeTown };\n    const kept = preserveTown ? keptClaims({\n      centre: focus,\n      radius,\n      idx,\n      chancery: chanceryFactor(settings),\n      town: preserveTown\n    }) : { claims: [], rp: 0, unknownLevel: 0, otherTown: 0 };\n    const released = homeTown && !preserveTown ? keptClaims({\n      centre: focus,\n      radius,\n      idx,\n      chancery: chanceryFactor(settings),\n      town: homeTown\n    }) : null;\n    if (preserveTown) {\n      const minimums = Object.fromEntries(MINIMUM_KEYS.map((k) => [k, resourceMinimum(effective, k)]));\n      effective = {\n        ...effective,\n        preserveTown,\n        keptClaimRp: kept.rp,\n        keepFromCrafting: false,\n        resourceMinimums: { ...minimums, research: minimums.research + kept.rp }\n      };\n    }\n    const { neighbours, missing, ring } = collectNeighbourhood(payload, key, radius, idx, effective);\n    if (missing.length) {\n      return {\n        ok: false,\n        reason: "incomplete",\n        message: `${missing.length} of the ${ring} tiles within radius ${radius} of ${focus.x}|${focus.y} are off screen. Zoom out or pan so the whole area is on screen, then try again.`,\n        missing: missing.length,\n        ring\n      };\n    }\n    const ctx = prepareSite({ neighbours, settings: effective });\n    const base = scoreSiteFrom(ctx);\n    const plan = planSiteAt(ctx, Math.max(0, base.tMax), { bestEffort: true });\n    return {\n      ok: true,\n      x: focus.x,\n      y: focus.y,\n      key,\n      radius,\n      radiusFromConfig: focus.radius == null,\n      rs,\n      plots,\n      plotSource,\n      plotNote,\n      centre: centreFacts(centre, key, idx),\n      preserving: !!focus.preserveSovereignty,\n      // The centre town\'s name, null where there is none. preserveTown is also\n      // null when not preserving.\n      preserveTown: preserveTown ? homeName : null,\n      homeTown: homeTown ? homeName : null,\n      // The town\'s own claims laid out afresh because preserving was off.\n      released: released ? released.claims.length + released.unknownLevel : 0,\n      neighbours,\n      // The settings this plan was made with, which differ from the form\'s.\n      settings: effective,\n      kept,\n      claimable: neighbours.length,\n      ring,\n      ctx,\n      base,\n      plan,\n      // No tax runs this site; the plan is at 0% with a deficit.\n      holdsNoTax: base.tMax < 0\n    };\n  }\n\n  // src/together.js\n  var EPS2 = 1e-9;\n  var MAX_PASSES = 20;\n  function weakestFirst(a, b) {\n    const av = [...a].sort((x, y) => x - y);\n    const bv = [...b].sort((x, y) => x - y);\n    for (let i = 0; i < av.length; i++) {\n      if (av[i] > bv[i] + EPS2) return 1;\n      if (av[i] < bv[i] - EPS2) return -1;\n    }\n    return 0;\n  }\n  function byTotal(a, b) {\n    const sa = a.reduce((sum, v) => sum + v, 0);\n    const sb = b.reduce((sum, v) => sum + v, 0);\n    return sa > sb + EPS2 ? 1 : sa < sb - EPS2 ? -1 : 0;\n  }\n  function betterTogether(a, b) {\n    const tax = (xs) => xs.filter((s) => s.goal !== "military");\n    const mil = (xs) => xs.filter((s) => s.goal === "military");\n    const steps = [\n      () => byTotal(a.map((s) => Number(s.holds)), b.map((s) => Number(s.holds))),\n      () => weakestFirst(a.map((s) => -s.short), b.map((s) => -s.short)),\n      () => weakestFirst(tax(a).map((s) => s.tax), tax(b).map((s) => s.tax)),\n      () => weakestFirst(tax(a).map((s) => s.taxExact), tax(b).map((s) => s.taxExact)),\n      () => weakestFirst(mil(a).map((s) => s.milsovBonus), mil(b).map((s) => s.milsovBonus)),\n      () => byTotal(tax(a).map((s) => s.milsovBonus), tax(b).map((s) => s.milsovBonus)),\n      () => byTotal(a.map((s) => s.goldNet), b.map((s) => s.goldNet))\n    ];\n    for (const step of steps) {\n      const c = step();\n      if (c) return c > 0;\n    }\n    return false;\n  }\n  function firstRunning(ctx, taxes) {\n    for (const tax of taxes) {\n      const plan = planSiteAt(ctx, tax);\n      if (plan?.runs) return plan;\n    }\n    return null;\n  }\n  function taxRange(from, to, step) {\n    const length = Math.floor((to - from) / step) + 1;\n    return Array.from({ length: length > 0 ? length : 0 }, (_, i) => from + i * step);\n  }\n  function townPlan(town, neighbours, foodMemo) {\n    const ctx = prepareSite({ neighbours, settings: town.settings, foodMemo });\n    const base = scoreSiteFrom(ctx);\n    const { floor } = town;\n    const top = Math.min(100, base.tMax);\n    const gold = resourceMinimum(ctx.settings, "gold") / (GOLD_PER_TAX_POP * ctx.consumption);\n    const lowest = Math.max(0, Math.ceil(gold - EPS2));\n    const military = town.goal === "military";\n    let plan;\n    let closest;\n    if (military) {\n      plan = firstRunning(ctx, taxRange(Math.max(lowest, floor), top, 1));\n      closest = plan ?? firstRunning(ctx, taxRange(top, lowest, -1));\n    } else {\n      const keeps = base.milsovBonus >= floor ? base : lowest <= top ? milsovAtFloor(ctx, { required: floor, floor: lowest, ceiling: top }) : null;\n      plan = !keeps || keeps.runs ? keeps : firstRunning(ctx, taxRange(keeps.tax - 1, lowest, -1));\n      closest = plan ?? firstRunning(ctx, taxRange(lowest, top, 1));\n    }\n    const shown = plan ?? closest ?? base;\n    return {\n      neighbours,\n      ctx,\n      base,\n      plan: shown,\n      score: {\n        goal: town.goal,\n        holds: !!plan,\n        short: plan ? 0 : closest ? floor - (military ? closest.tax : closest.milsovBonus) : Infinity,\n        tax: shown.tax,\n        taxExact: shown === base ? base.tMaxExact : shown.tax,\n        milsovBonus: shown.milsovBonus,\n        structure: ctx.settings.milsovStructure,\n        goldNet: shown.goldNet\n      }\n    };\n  }\n  function eligibility(towns) {\n    const centres = new Set(towns.map((t) => t.key));\n    const kept = /* @__PURE__ */ new Map();\n    towns.forEach((t, i) => {\n      for (const n of t.neighbours) if (n.held > 0) kept.set(n.key, i);\n    });\n    const eligible = /* @__PURE__ */ new Map();\n    towns.forEach((t, i) => {\n      for (const n of t.neighbours) {\n        if (centres.has(n.key)) continue;\n        if (kept.has(n.key) && kept.get(n.key) !== i) continue;\n        if (!eligible.has(n.key)) eligible.set(n.key, []);\n        eligible.get(n.key).push(i);\n      }\n    });\n    return eligible;\n  }\n  function nearestOwners(towns, eligible) {\n    const owner = /* @__PURE__ */ new Map();\n    for (const [key, who] of eligible) {\n      const { x, y } = parseKey(key);\n      const d = (i) => distance(x - towns[i].x, y - towns[i].y);\n      owner.set(key, who.reduce((best, i) => d(i) < d(best) - EPS2 ? i : best));\n    }\n    return owner;\n  }\n  function shareOf(towns, owner, i) {\n    return towns[i].neighbours.filter((n) => owner.get(n.key) === i);\n  }\n  function shareScorer(towns) {\n    const seen = towns.map(() => /* @__PURE__ */ new Map());\n    const memos = towns.map(() => ({}));\n    return (owner, i) => {\n      const neighbours = shareOf(towns, owner, i);\n      const id = neighbours.map((n) => n.key).join(",");\n      if (!seen[i].has(id)) seen[i].set(id, townPlan(towns[i], neighbours, memos[i]).score);\n      return seen[i].get(id);\n    };\n  }\n  var UNBEATABLE = {\n    holds: true,\n    short: 0,\n    tax: 1e15,\n    taxExact: 1e15,\n    milsovBonus: 1e15,\n    goldNet: 1e15\n  };\n  function improve({ score, count, eligible, owner, pairs, onTry }) {\n    const contested = [...eligible.keys()].filter((k) => eligible.get(k).length > 1);\n    let scores = Array.from({ length: count }, (_, i) => score(owner, i));\n    const attempt = (changes) => {\n      onTry?.(contested.map((k) => owner.get(k)));\n      const before = changes.map(([k]) => [k, owner.get(k)]);\n      const touched = /* @__PURE__ */ new Set([...before.map(([, i]) => i), ...changes.map(([, j]) => j)]);\n      for (const [k, j] of changes) owner.set(k, j);\n      const next = scores.slice();\n      for (const i of touched) next[i] = { ...scores[i], ...UNBEATABLE };\n      for (const i of touched) {\n        next[i] = score(owner, i);\n        if (betterTogether(next, scores)) continue;\n        for (const [k, was] of before) owner.set(k, was);\n        return false;\n      }\n      scores = next;\n      return true;\n    };\n    for (let pass = 0, improved = true; improved && pass < MAX_PASSES; pass++) {\n      improved = false;\n      for (const k of contested) {\n        for (const j of eligible.get(k)) {\n          if (j !== owner.get(k) && attempt([[k, j]])) improved = true;\n        }\n      }\n      if (improved || !pairs) continue;\n      const others = (k) => eligible.get(k).filter((j) => j !== owner.get(k));\n      for (let a = 0; a < contested.length; a++) {\n        for (let b = a + 1; b < contested.length; b++) {\n          const [ka, kb] = [contested[a], contested[b]];\n          for (const ja of others(ka)) {\n            for (const jb of others(kb)) {\n              if (attempt([[ka, ja], [kb, jb]])) improved = true;\n            }\n          }\n        }\n      }\n    }\n    return scores;\n  }\n  function planTogether({ payload, towns, focus, onTry }) {\n    const alone = [];\n    for (const t of towns) {\n      const r = focusSite({ payload, focus: { ...focus, x: t.x, y: t.y }, settings: t.settings });\n      if (!r.ok) return { ...r, message: `${t.x}|${t.y}: ${r.message}` };\n      alone.push({ ...r, goal: t.goal ?? "tax", floor: t.floor ?? 0 });\n    }\n    const eligible = eligibility(alone);\n    const nearest = nearestOwners(alone, eligible);\n    const score = shareScorer(alone);\n    const count = alone.length;\n    const starts = [nearest, ...alone.map((_, i) => new Map(\n      [...nearest].map(([k, j]) => [k, eligible.get(k).includes(i) ? i : j])\n    ))];\n    let best = null;\n    for (const start of starts) {\n      const owner2 = new Map(start);\n      const scores = improve({ score, count, eligible, owner: owner2, pairs: false, onTry });\n      if (!best || betterTogether(scores, best.scores)) best = { owner: owner2, scores };\n    }\n    const { owner } = best;\n    improve({ score, count, eligible, owner, pairs: true, onTry });\n    const plans = alone.map((t, i) => townPlan(t, shareOf(alone, owner, i)));\n    const planned = alone.map((r, i) => ({\n      ...r,\n      ...plans[i],\n      alone: townPlan(r, r.neighbours).score,\n      split: score(nearest, i)\n    }));\n    const claimant = /* @__PURE__ */ new Map();\n    plans.forEach((p, i) => {\n      for (const t of [...p.plan.tiles, ...p.plan.milsov]) claimant.set(t.key, i);\n    });\n    const contested = [...eligible].filter(([, who]) => who.length > 1).map(([key]) => ({\n      key,\n      ...parseKey(key),\n      nearest: nearest.get(key),\n      to: claimant.get(key) ?? null\n    }));\n    return { ok: true, towns: planned, contested };\n  }\n\n  // src/worker.js\n  self.onmessage = (e) => {\n    if (e.data.type === "together") together(e.data);\n    else scan(e.data);\n  };\n  var PROGRESS_MS = 100;\n  function together(request) {\n    let tried = 0;\n    let last = -Infinity;\n    const result = planTogether({\n      ...request,\n      onTry(holders) {\n        tried += 1;\n        if (performance.now() - last < PROGRESS_MS) return;\n        last = performance.now();\n        self.postMessage({ type: "progress", tried, holders });\n      }\n    });\n    self.postMessage({ type: "done", result });\n  }\n  function scan({ payload, settings }) {\n    const idx = indexPayload(payload);\n    const towns = extractTowns(payload);\n    const keys = Object.keys(payload.data ?? {});\n    const results = [];\n    let incomplete = 0;\n    let milsovShort = 0;\n    let done = 0;\n    for (const key of keys) {\n      const tile = payload.data[key];\n      if (isCandidateSite(tile, key, idx, settings, towns).ok) {\n        const neighbours = neighbourhood(payload, key, settings.rClaim, idx, settings);\n        if (neighbours === null) {\n          incomplete += 1;\n        } else if (meetsSurroundings(payload, key, settings)) {\n          const rs = parseRs(tile);\n          const plan = scoreSite({ neighbours, settings: sitePlanSettings(settings, rs) });\n          const taxed = plan.tMax >= settings.tMin;\n          if (taxed && plan.milsovShortfall) {\n            milsovShort += 1;\n          } else if (taxed) {\n            results.push({ key, ...parseKey(key), rs, neighbours, ...plan });\n          }\n        }\n      }\n      if (++done % 100 === 0) {\n        self.postMessage({ type: "progress", done, total: keys.length });\n      }\n    }\n    results.sort((a, b) => b.tMax - a.tMax || b.goldNet - a.goldNet);\n    self.postMessage({\n      type: "done",\n      results,\n      incomplete,\n      milsovShort,\n      scanned: keys.length\n    });\n  }\n})();\n'], { type: "text/javascript" })
  );
  function startWorker(message, onReply, onError) {
    const started = new Worker(workerUrl);
    started.onmessage = (e) => onReply(e.data);
    started.onerror = onError;
    started.postMessage(message);
    return started;
  }
  var store = createSettingsStore();
  var restored = store.load();
  var saveTimer = null;
  var unsaved = null;
  function flushSave() {
    if (!unsaved) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    const { settings, towns, active } = unsaved;
    unsaved = null;
    panel.setStoreNote(store.save(settings, { towns, active }));
  }
  function saveSoon(profiles) {
    unsaved = profiles;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 250);
  }
  window.addEventListener("pagehide", flushSave);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) flushSave();
  });
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY || e.newValue === null || unsaved) return;
    const { settings: s, towns } = decodeSettings(e.newValue);
    if (!s) return;
    panel.setProfiles({ settings: s, towns }, { save: false });
    overlay.setEnabled(s.mapOverlay);
    panel.setStoreNote("Settings were changed in another tab; this panel now matches them.");
  });
  var viewOf = (p) => p && { x: p.x, y: p.y, zoom: p.zoom };
  var gameTowns = () => window.dt?.[window.PlayerId]?.towns;
  var paneShown = null;
  var populationTimer = null;
  function readTownPopulation(tries = 20) {
    clearTimeout(populationTimer);
    if (paneShown === null || !isPopulationPage(window.location.hash)) return;
    const town = gameTowns()?.[window.CurrentTown];
    const population = readPopulation(document.body.innerText);
    if (town?.name && population !== null) {
      panel.setPopulation(profileKey(Number(town.x), Number(town.y)), population);
    } else if (tries > 1) {
      populationTimer = setTimeout(() => readTownPopulation(tries - 1), 500);
    }
  }
  window.addEventListener("hashchange", () => readTownPopulation());
  var overlay = createOverlay({
    getView: () => viewOf(getLatestPayload()),
    onPickSite: (x, y) => panel.selectSite(x, y),
    onPickCentre: (x, y) => panel.pickAt(x, y),
    onPicking: (armed) => panel.setPicking(armed),
    onNote: (pane, text, tooltip) => panel.setMapNote(pane, text, tooltip),
    whenViewLoaded,
    themeColour: (token) => panel.themeColour(token)
  });
  var panel = createPanel({
    initialSettings: restored.settings ?? DEFAULT_SETTINGS,
    initialTowns: restored.towns,
    initialActive: restored.active,
    onSettingsChange: (profiles) => {
      overlay.setEnabled(profiles.settings.mapOverlay);
      saveSoon(profiles);
    },
    onScan: runScan,
    onSelect: (result) => overlay.outline(result),
    onPaneShown: (pane) => {
      overlay.setPane(pane);
      paneShown = pane;
      setTimeout(() => readTownPopulation());
    },
    onFocusPlan: (plans) => overlay.showPlans(plans),
    onPickOnMap: () => overlay.togglePick(),
    planTowns: runTogether,
    getPayload: getLatestPayload,
    getGameTowns: () => readGameTowns(gameTowns()),
    whenViewLoaded
  });
  overlay.setEnabled(panel.getSettings().settings.mapOverlay);
  if (restored.note) panel.setStoreNote(restored.note);
  var worker = null;
  function endScan(status) {
    worker.terminate();
    worker = null;
    panel.setStatus(status);
  }
  function runScan() {
    const { settings, errors } = panel.getSiteSettings();
    if (errors.length) {
      panel.setStatus(errors.join(" "));
      return;
    }
    const payload = getLatestPayload();
    if (!payload) {
      panel.setStatus("No map data on screen yet. Pan or zoom the map, then Scan.");
      return;
    }
    const view = viewOf(payload);
    overlay.clearTop();
    worker?.terminate();
    panel.setStatus("Scanning\u2026");
    worker = startWorker({ type: "scan", payload, settings }, (msg) => {
      if (msg.type === "progress") {
        panel.setStatus(`Scanning\u2026 ${msg.done}/${msg.total}`);
        return;
      }
      panel.renderResults(msg.results, { ...view, scanned: msg.scanned, settings });
      overlay.showTop(msg.results);
      panel.renderSkipped(msg);
      endScan("");
    }, () => endScan("The scan failed. The browser console has the error."));
  }
  function runTogether(request, { onProgress, onDone, onError }) {
    const planner = startWorker({ type: "together", ...request }, (msg) => {
      if (msg.type === "progress") {
        onProgress(msg);
        return;
      }
      planner.terminate();
      onDone(msg.result);
    }, () => {
      planner.terminate();
      onError();
    });
    return () => planner.terminate();
  }
  window.__sovScanner = {
    get settings() {
      return panel.getSettings().settings;
    },
    // What a Scan would read now, cut to the screen. The uncut global is window.mapData.
    get payload() {
      return getLatestPayload();
    },
    set settings(v) {
      panel.setSettings({ ...DEFAULT_SETTINGS, ...v });
    },
    probeInPageData
  };
})();
})(Math, Number, String, Boolean, Object, Array, Map, Set, JSON, Infinity, Date, Float64Array, Uint8Array, Int32Array);

/* The panel's fonts:

Copyright 2010-2020 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source'. All Rights Reserved. Source is a trademark of Adobe in the United States and/or other countries.
Copyright 2013 The Alegreya Sans Project Authors (https://github.com/huertatipografica/Alegreya-Sans)
Copyright 2011 The Alegreya Project Authors (https://github.com/huertatipografica/Alegreya)
Copyright (c) 2011-2012, Ana Sanfelippo (anasanfe@gmail.com), with Reserved Font Name 'Almendra'

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
*/
