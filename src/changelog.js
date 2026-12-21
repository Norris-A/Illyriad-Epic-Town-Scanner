// What changed for players in each version, newest first, shown under the
// panel's changelog button. Only what a player would notice belongs here.
// `date` is the release date, null for a version not yet released.

export const CHANGELOG = [
  {
    version: '3.0.0',
    date: '2026-12-21',
    changes: [
      'Each of your towns can have its own City Configuration. Pick a town on screen from Configuring at the top of City Configuration, and Optimal Sovereignty plans that town on its own plots, buildings and bonuses. The settings you have now become Site Search’s, and the link under Scan opens them. Number of Cities and the Site Filters are shared.',
      'Read Towns from the Game, in City Configuration, fills every town’s profile from what the game already has loaded: settle plots, booster buildings, the Flourmill and City Buildings. Untick a town you’ve set up for later and it stays as it is, next time too. Nothing else in a profile changes, and Number of Cities is counted for you.',
      'Towns close enough to share ground can be planned together. Switch Optimal Sovereignty to Several Towns, tick your towns and Plan Together: shared tiles go where they do the towns most good, first to any town short of its minimum and then to the weakest, and each town’s plan is drawn on the map in its own colour. Each town goes for Most Tax or Most Military, and can keep a minimum of the other first: a troop production bonus for a tax town, a tax for a military one.',
      'Production has a Brought in per hour column for what reaches a city by trade or from your other towns, and Keep per hour has a Gold row. Plans count both.',
      'Nature’s Bounty cast from another of your towns? Pick it under Cast From, and the plan counts that town’s Geomancers’ Retreats.',
      'Open the game’s Taxation, Resources or Castle page and City Configuration notes the town’s population now, under Food Consumed per Hour, when the two differ. The field stays as you set it: a plan is for the city once it has grown.',
      'The tax slider runs the whole 0–100% on every plan. Green is where your city pays its way; drag into the red and the plan says what runs short each hour, like the gold you’d send in to keep a low tax going.',
      'Optimal Sovereignty no longer asks for a Starting Tax. It opens at the tile’s highest tax, like Site Search does, and you drag from there.',
      'Site Search no longer offers tiles with no food, such as ice fields, bare desert and volcanic ground. The game won’t let you settle there.',
      'Plans open and re-plan far faster in Firefox.',
      'A new look, and a choice of two: Ink, a blue-black panel with clearer contrast, or Parchment, cream and wood to match the game. Pick one under Theme in the gear menu.',
      'The panel works from the keyboard: Tab reaches the results and the claim grid, the arrow keys move through them, Enter or Space opens a site or crosses out a tile, and Escape closes a site.',
      'Shorter, plainer wording throughout the panel, with the detail in the hover text.',
      'Military Structure is chosen by the units it trains faster, with the building named beneath, and a plan’s military bonus names them: a Training Ground gives spear unit production.',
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
