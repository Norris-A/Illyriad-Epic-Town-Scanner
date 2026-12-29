// What changed for players in each version, newest first, shown under the
// panel's changelog button. Only what a player would notice belongs here.
// `date` is the release date, null for a version not yet released.

export const CHANGELOG = [
  {
    version: '3.4.0',
    date: null,
    changes: [
      'Optimal Sovereignty now claims basic resources. When wood, clay, iron or stone is what limits your town, the plan adds Logging Camps, Earthworks, Mineshafts or Gravel Pits, for a higher tax or a bigger military bonus. It shows what they cost and what you would have without them. Several Towns claims them too. Untick Claim Basic Resources When Short to plan without them.',
      'Choose what goes on a tile yourself. Pick food, your military units, wood, clay, iron or stone above the claim grid and every tile shows its rating for it, then click the tiles you want it on. No Sov claims nothing on a tile. The rest of the plan is worked out around your choices.',
      'Preserve Existing Sovereignty now counts the wood, clay, iron and stone your Logging Camps, Earthworks, Mineshafts and Gravel Pits bring in, and no longer lists those buildings as military.',
      'At a town’s highest tax, the balance now marks the same limit as the heading above it. It could blame research that only the military claims had used up.',
      'Preserve Existing Sovereignty now counts the claims your town holds beyond the radius: what they cost, and what their buildings give, which it lists above the plan. Before, a plan could look better than it was.',
      'Set a tile your town already claims to No Sov, and the plan gives that claim up instead of still paying for it.',
      'Several Towns plans three or more towns much faster.',
    ],
  },
  {
    version: '3.3.0',
    date: '2026-12-28',
    changes: [
      'A town read from the game now starts on the Military Structure its own buildings suit: one with Cavalry Parade Grounds trains Cavalry. If it has a Geomancers’ Retreat, it casts Nature’s Bounty on itself.',
      'A town’s City Configuration no longer shows Site Search’s settings. Minimum Military Bonus has moved to Site Filters, which you’ll find on the Site Search tab.',
      'Want to import your towns from scratch? Remove All Town Profiles in the gear menu clears every town and leaves Site Search alone.',
      'Not said which town is your capital? City Configuration reminds you once you have ten cities, when it starts to matter.',
      'Several Towns plans much faster, with the same results. The panel stays usable while it works, showing the tiles changing hands, and you can cancel.',
      'Crafting now sits right after Production in City Configuration, and Production points you to it for keeping enough back.',
      'Fixed Crafting offering to show 0 buildings not built in this town.',
      'Claim Radius starts at 3, and Maximum Buildings is gone: plans always allow the game’s 20.',
    ],
  },
  {
    version: '3.2.0',
    date: '2026-12-26',
    changes: [
      'Want a town to keep itself in Bows and Beer? City Configuration has a new Crafting section: tick what’s in constant production and it shows what that uses per hour.',
      'Set from Crafting fills in Keep per hour for you, so plans leave enough wood, food and the rest to keep crafting going. Add an extra amount or percentage on top for a surplus.',
    ],
  },
  {
    version: '3.1.0',
    date: '2026-12-25',
    changes: [
      'Don’t want to terraform? Site Filters has a new Match Your Plot Allocation: list only sites whose plots already match yours, or just their food. Food Only plans each site on the plots it has.',
      'Treat Your Own Claims as Available no longer affects Site Search, which leaves your towns’ claims alone. It’s now under Sovereignty in City Configuration, and still in Optimal Sovereignty.',
      'Sites hidden by a Minimum Military Bonus you’d forgotten about? Site Search now says how many, and the folded Sovereignty section shows the minimum.',
      'The scanner stays off the login page and appears once you’re in the game.',
    ],
  },
  {
    version: '3.0.1',
    date: '2026-12-23',
    changes: [
      'Fixed towns being planned on Site Search’s buildings instead of their own. Set a town up in 3.0.0? Press Reset to Game Values.',
      'Food Consumed per Hour is worked out from a town’s buildings. Expecting something different? Type your own.',
      'City Configuration highlights the bonuses it can’t read from the game, so you know which ones to check.',
    ],
  },
  {
    version: '3.0.0',
    date: '2026-12-21',
    changes: [
      'Each of your towns can have its own City Configuration. Pick one from Configuring, and Optimal Sovereignty plans it on its own plots, buildings and bonuses.',
      'Don’t fancy typing it all in? Read Towns from the Game fills in every town’s plots and buildings for you. Untick any you’d rather leave alone.',
      'Got towns close together? Switch Optimal Sovereignty to Several Towns and plan them as a group: shared tiles go where they do the most good, and each town’s plan gets its own colour on the map.',
      'In Several Towns, each town goes for Most Tax or Most Military, and can keep a minimum of the other.',
      'Bringing goods in from elsewhere? Production has a Brought in per hour column, and Keep per hour has a Gold row. Plans count both.',
      'Nature’s Bounty cast from another of your towns? Pick it under Cast From, and the plan counts that town’s Geomancers’ Retreats.',
      'Open the game’s Taxation, Resources or Castle page and City Configuration notes the town’s population now, next to the figure you’re planning for.',
      'The tax slider runs the whole 0–100%. Green is where your city pays its way; drag into the red to see what runs short each hour.',
      'No more Starting Tax to fill in. Optimal Sovereignty opens at the tile’s highest tax, and you drag from there.',
      'Site Search no longer offers tiles with no food, like ice fields and volcanic ground. The game won’t let you settle there.',
      'Plans open and re-plan far faster in Firefox.',
      'A new look, and a choice of two: Ink, dark with clearer contrast, or Parchment, cream and wood to match the game. Pick one under Theme in the gear menu.',
      'Rather use the keyboard? Tab, the arrow keys, Enter and Escape get you around the results and the claim grid.',
      'Shorter, plainer wording throughout the panel, with the detail in the hover text.',
      'Pick a Military Structure by the units it trains faster, with no need to remember which building does what.',
    ],
  },
  {
    version: '2.1.0',
    date: '2026-11-21',
    changes: [
      'Want a site ringed by open plains? Site Filters has a new Terrain part: tick what the 8 tiles around a site should be, and say how many of them must be. River banks count as Plains.',
      'Lakes and lochs are no longer offered as places to settle.',
      'Site Search’s Food column shows the food your city has spare each hour at the site’s tax.',
      'The limit tag on a plan’s balance turns up whenever the plan is at the site’s highest tax, on the resource that really runs out first.',
      'With Preserve Existing Sovereignty on, the research your kept claims cost shows on the balance instead of passing for spare.',
      'Preserve Existing Sovereignty keeps every building you already have, at every tax: dragging the slider no longer swaps a kept Farmstead or Fishery for a richer tile when you’re short of building slots. Kept buildings take their slots and pay their upkeep, and a food claim counts the food its building level gives.',
      'Military sovereignty weighs a tile’s terrain bonus against its distance, so a slightly further Wooded Glade can beat a nearer plain tile when it’s worth the research.',
      'Already have a building of the military structure you’re planning? The plan can raise it, never lower it, and charges only for the levels it adds.',
      'Set a Minimum Military Bonus, then switched the structure to None? Site Search no longer comes back empty.',
      'Change a setting after a scan and Site Search says its results are out of date. Until you scan again, opening a site still plans it the way it was scanned.',
      'Press Scan mid-scan and it starts afresh, and a scan that fails says so instead of sitting on Scanning… forever.',
      'A plan’s research and gold totals match what its tiles cost.',
    ],
  },
  {
    version: '2.0.0',
    date: '2026-10-12',
    changes: [
      'Site Search numbers its top ten right on the World Map. Click a row to find its tile, or click a number to jump to its row.',
      'Only want to settle in the hills? Pick the terrain a site must stand on under Site Filters, now on the Site Search tab as well as in City Configuration.',
      'Optimal Sovereignty draws its whole plan on the World Map: the radius, your food and military claims, the claims you’re keeping and anything you’ve crossed out. Drag the tax slider and watch it redraw.',
      'Prefer a clean map? Untick Mark sites on the World Map under ⚙ and the panel keeps its pens to itself.',
      'New Pick on map button: press it, click a tile, done. No more squinting at coordinates.',
      'Plan hanging off the edge of the screen? Click Centre the map and it hops over and plans again once the map has loaded.',
      'New City Buildings section in City Configuration. Tell it how many of your level 20 military, diplomacy and magic buildings eat basic resources, and their upkeep gets paid before any sovereignty.',
      'The Chancery of Estates discount only applies to the first level of each claim, just like in game. Build more than one and their discounts stack.',
      'City Configuration sections fold down to a one-line summary, so you can see your whole city at a glance.',
      'A shiny new crown icon, bigger when the panel is folded. Hover over it for a little sparkle.',
      'The folded panel stays where you left it after a reload, instead of creeping in from the edge.',
      'Optimal Sovereignty on another player’s city now counts the sovereignty that city already holds, so you can plan a friend’s town too.',
      'The game’s own styles can no longer creep into the panel.',
      'Tooltips match the panel and appear sooner, and a plan tile’s tooltip lists what the tile is, then its food, distance and cost, each on a line of its own.',
      'The guide on GitHub now has pictures of every tab, so you can see what each one shows before you try it.',
    ],
  },
  {
    version: '1.2.1',
    date: '2026-09-27',
    changes: [
      'Scan and Optimise only look at the tiles on your screen, not everywhere you’ve panned past since opening the map.',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-09-23',
    changes: [
      'Fixed Preserve Existing Sovereignty: it keeps only the planned town’s own claims, and raising one of them costs just the extra levels.',
      'Turn Preserve Existing Sovereignty off on one of your towns to plan it from scratch. Handy for tearing up an old layout.',
      'The game’s Check All button no longer sneaks in and ticks the scanner’s settings.',
      'Long explanations moved into tooltips, and Optimal Sovereignty nags less about tiles.',
    ],
  },
  {
    version: '1.1.2',
    date: '2026-09-04',
    changes: [
      'Sites at the very edge of the world get scored too.',
      'Barren land like Marsh and Fen is no longer mistaken for water.',
      'Tax can’t drop below 0%. A site that can’t support any tax is shown at 0% with its shortfall, so you can see how far off it is.',
      'Alliance members’ claims are no longer shown as up for grabs.',
      'Fixed checkbox settings switching themselves on when nobody asked.',
    ],
  },
  {
    version: '1.1.1',
    date: '2026-08-31',
    changes: [
      'Research estimates are closer to what the game shows: Allembine and Overflowing Insight add their research after tax.',
      'Claim costs round distances the same way the game does, so the numbers match down to the gold piece.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-08-30',
    changes: [
      'The panel tucks itself away when you leave the World Map. Not a fan? Untick Minimise when off the World Map under ⚙.',
      'Optimal Sovereignty’s town list shows your towns by name and keeps up as you move the map.',
      'The Sovereignty Radius hint follows the Claim Radius you set.',
      'A new icon.',
    ],
  },
  {
    version: '1.0.1',
    date: '2026-08-24',
    changes: [
      'Drag the panel anywhere by its title bar. It remembers where you left it.',
      'The scanner only reads the map the game has already loaded, and never touches your connection to the game.',
      'Fixed the starting research figure for a city.',
      'Added the licence and copyright notice, behind the ⓘ.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-08-22',
    changes: [
      'First release! Site Search, Optimal Sovereignty and City Configuration.',
    ],
  },
];
