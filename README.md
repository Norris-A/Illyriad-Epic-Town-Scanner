# Illyriad Sovereignty Site Scanner

A Tampermonkey script for [Illyriad](https://www.illyriad.co.uk/) that finds the
best places on the World Map to build a sovereignty city, and plans which tiles
to claim around them.

- **Site Search** ranks every tile on screen you could settle by the highest tax
  a city there could sustain.
- **Optimal Sovereignty** plans the claims around one tile you choose — empty
  ground or one of your own towns.
- **City Configuration** tells both what your city has: its plots, buildings,
  research and bonuses.

**Nothing leaves your browser.** The script makes no network requests. It reads
the map the game has already loaded, does its work on your machine, and never
contacts the game server or anyone else.

## Install

1. Install [Tampermonkey](https://www.tampermonkey.net/) for your browser.
2. Click **[install the script](https://raw.githubusercontent.com/Norris-A/Illyriad-Epic-Town-Scanner/main/dist/illyriad-sov-scanner.user.js)**
   and confirm on Tampermonkey's install screen.
3. Open the World Map in Illyriad. The panel appears on the right.

Updates install themselves. To check straight away, open Tampermonkey's dashboard
and choose *Utilities → Check for userscript updates*.

## Quick start

1. Open **City Configuration** and describe your city — at the least, how its
   settle tile's plots will be split and how much food it eats. Everything saves
   as you type.
2. Pan the World Map to the area you are interested in.
3. On **Site Search**, press **Scan**.
4. Click a result to see its plan, or press **Optimise** on it to fine-tune it.

## The panel

- **Move it** by dragging the title bar. **Fold it** to a small icon by clicking
  the title, and click again to open it. It remembers where you left it.
- **Away from the World Map** it folds itself, since there is no map to read
  there.
- **The changelog**, the page icon beside ⚙, lists what changed in each
  version.
- **The ⚙ menu** picks the **Theme**, *Ink* (dark, the default) or *Parchment*
  (light), and has two switches: *Minimise when off the World Map*, and *Mark
  sites on the World Map*, which turns off everything the panel draws on the
  game's map.
- **The ⓘ** links to the licence and copyright notice.
- **The keyboard works too.** Tab reaches the results and the claim grid, the
  arrow keys move through them, Enter or Space opens a site or clicks a
  tile, and Escape closes a site.

## Site Search

Pan or zoom so the area you care about is on screen, then press **Scan**. Every
tile there that you could settle is ranked by the highest tax a city on it could
sustain.

<img src="docs/images/site-search.png" alt="Site Search after a scan, listing the ten best sites" width="420">

A tile is left out if it already has a town or is already claimed, if it is
closer to another town than the distances you set, if it is not on a terrain you
ticked, if too few of the 8 tiles around it are on the surrounding terrain you
ticked, if its plots do not match your plot allocation when you ask them to, or
if it cannot reach your Minimum Tax. If you chose a military structure and set a
Minimum Military Bonus, sites that cannot reach it at any tax down to your
Minimum Tax are left out too.

Ground your own towns already claim is never planned for a new site.

The folded **Site Filters** section above **Scan** holds these settings. City
Configuration shows them too while you are configuring Site Search, so change them
in either place. Leave every terrain unticked, under Site Tile or Surrounding
Tiles, to list sites on any terrain.

**Match Your Plot Allocation** is for avoiding terraforming. It compares each
tile's plots with the Settle Tile allocation of the Site Search profile:

- **None** lists any site.
- **All Plots** lists only sites whose 25 plots are already split that way.
- **Food Only** lists only sites that already have that many food plots, and plans
  each on its own wood, clay, iron and stone. A site whose own plots cannot reach
  your Minimum Tax or Minimum Military Bonus is left out. **Optimise x|y →** plans
  the site the same way there, whatever *Use the Plot Allocation from City
  Configuration* says.

| Column | Shows |
|---|---|
| Site | The rank and the tile's coordinates. The top ten are ringed, matching the numbers drawn on the World Map |
| Max Tax | The highest whole-number tax the site can hold on its food claims alone. The small icon beside it shows what stops it going higher: food, research, a basic resource running out, or the game's tax cap |
| Food | Food per hour left over at that tax |
| Research | Research per hour the claims cost |
| Gold/hr | Gold per hour after paying for the claims |
| Military | The unit production bonus the site fits for free, if you chose a military structure, or a dash when none fits: hover it for why. A *min at* tag shows the tax at which the site reaches your Minimum Military Bonus |

The line above the table says where the scan looked and how many sites it found.
If some sites were skipped because their claims would reach off screen, a note
under the table says how many: zoom out or pan, then scan again. Another note
counts the sites hidden only by your Minimum Military Bonus.

The table lists the best 200, ordered by Max Tax and then by gold. Pressing
**Scan** while a scan is still running starts it over.

### A site's plan

Click a row to open its plan.

<img src="docs/images/site-plan.png" alt="A site's plan: tax slider, balance, military bonus and claim grid" width="420">

- **Tax slider** — runs from 0% to 100%. The green stretch is where the city
  pays its way: drag down it to see what a lower tax buys you, usually a bigger
  military bonus. Outside it the slider turns red and the plan says what runs
  short each hour: gold below the green, food or basic resources above it.
- **Balance** — for food, research, gold and the four basic resources, a bar of
  how much is spent out of what the city makes, and what is left over each hour.
  At the site's highest tax, *limit* marks the one that sets it.
- **Military** — the bonus and the units it trains faster, the buildings that
  give it, and their hourly upkeep.
- **Claim grid** — the tiles around the site, showing what to claim and at what
  level: green for food claims, amber for military, ✕ for tiles you cannot have.
  Hover a tile for its terrain bonus, distance, research cost and upkeep.
- **Choosing a tile yourself** — pick a claim above the grid (food, your
  military units, wood, clay, iron or stone), then click the tiles to put it on.
  Unclaimed tiles show their rating for the claim you picked, and tiles that
  cannot take it are dimmed. *No Sov* claims nothing on a tile, giving up any
  claim your town holds there. Click a tile again, or with *Auto*, to hand it back
  to the plan. The rest of the plan is worked out around your choices, which are
  outlined. They stand at every tax, so if something runs short, lower the tax.
- **Optimise x|y →** — takes the site to Optimal Sovereignty.

An open row keeps the settings its scan ran with; change City Configuration and
Scan again to see a change there.

### On the World Map

After a scan, the top ten are numbered on the World Map itself. Clicking a row
outlines its tile in blue, and clicking a numbered tile opens its row.

The numbers stay on their tiles as you move the map, so you can pan away and
back; ground that comes into view is not numbered until you scan it. They show
only while Site Search is open, and leaving the World Map clears them.

## Optimal Sovereignty

Where Site Search asks "which of these tiles is best?", this asks "what should I
build on *this* one?" It plans any tile, even one that is settled, claimed or too
close to a town, and warns you when the tile cannot be settled or another town
holds it.

**Choose the tile** in one of three ways: pick one of your towns from the list,
type its coordinates, or press **Pick on map** and click it on the World Map.
While Pick on map is waiting for your click it turns red; press it again to
cancel.

| Option | What it does |
|---|---|
| Sovereignty Radius | How far out to claim. Leave it blank to use the Claim Radius from City Configuration |
| Preserve Existing Sovereignty | For a town on the tile, yours or another player's: keep the claims it already holds, and every building on them, at every tax, and plan around them. Kept buildings take their building slots and pay their upkeep, and resource buildings add to production; the plan may raise a food claim to Sov V, or a building of the military structure you chose, paying only for the levels it adds. What the kept claims already cost is counted on the balance. Claims beyond the radius are counted too, but left as they stand, and a line above the plan says what they give. Leave it off to plan from scratch, for reworking a layout |
| Claim Basic Resources When Short | Lets the plan add Logging Camps, Earthworks, Mineshafts and Gravel Pits where wood, clay, iron or stone is what limits the town. See [Basic resources](#basic-resources) |

The folded **City Configuration** section below these holds three settings
shared with that tab — change them in either place:

- **Use the Plot Allocation from City Configuration** — on, the tile is planned
  as you will terraform it; off, on its plots as they are today.
- **The plot allocation** itself.
- **Treat Your Own Claims as Available** — on, tiles you already claim count as
  free ground, as if you gave them up; off, they are off limits except to the
  town that holds them.

Press **Optimise**. The result shows the tile's maximum tax, radius and how many
tiles around it can be claimed, then the same plan as a Site Search row, opened
at the tile's maximum tax: slider, balance, military and claim grid.

<img src="docs/images/optimal-sovereignty.png" alt="Optimal Sovereignty planning around one of your towns, keeping its existing claims" width="420">

The whole radius has to be on screen. If it is not, the result says so and offers
*Centre the map on x|y*, which moves the map there and optimises again once it
has loaded.

The plan is also drawn on the World Map: the tile outlined in blue, the radius as
a dashed square, food claims green, military claims amber, resource claims purple,
claims you are keeping blue-grey, and tiles you set to *No Sov* with a red ✕. It
follows the slider and the tiles you choose, and stays in place as you move the
map; leaving the World Map clears it. It is only a picture: clicking the map still
does what it normally does.

## City Configuration

Everything the planner needs to know about your city. Changes apply from the next
Scan or Optimise.

Each section folds down to its name and a one-line summary, so you can see the
whole configuration at a glance. Click a section to open it.

<img src="docs/images/city-configuration.png" alt="City Configuration with every section folded to its summary" width="420">

| Section | What you set |
|---|---|
| Settle Tile | How the settle tile's 25 plots will be split once terraformed. **Prefill from Selected Tile** copies the plots of the result row you last clicked |
| City Food | Food eaten per hour, Nature's Bounty and Geomancer Retreats, how many cities you have, and whether this one is your capital |
| Research | Allembine Research, Overflowing Insight, and an optional reading of your city's actual research output, which replaces the Library's estimated output |
| Production | For each production: whether its booster building is built (the Flourmill, for food), whether prestige is boosting it, how much per hour the plan must leave spare, and how much reaches the city each hour by trade or from your other towns |
| Crafting | Which advanced resources the city has in constant production, and what they use per hour at level 20. **Set from Crafting** fills in Production's Keep per hour with that, plus any extra you add as an amount or a percentage, so a plan leaves enough to keep crafting going |
| City Buildings | How many you have of each building that uses wood, clay, iron or stone every hour. Their upkeep is set aside before any sovereignty is paid for, and Chanceries of Estates also make the first level of every claim cheaper. Hover a building's resource icons for what it uses |
| Sovereignty | Claim radius, which units to train faster (Spear, Ranged, Infantry, Cavalry or Siege, each from its own military structure), and whether Optimal Sovereignty may count tiles you already claim as free ground |
| Site Filters | Shown for Site Search only. The Minimum Tax and Minimum Military Bonus a site needs to be listed, how far a site must be from other players, your own cities and alliance towns, whether its plots must already match your allocation, which terrain a site must stand on, and how many of the 8 tiles around it must be on which terrain |

Your configuration is saved in this browser as you edit it. **Reset to Defaults**
puts back the starting values of the profile being edited; it does not move the
panel or change the gear menu, *Number of Cities* or *Treat Your Own Claims as
Available*. If you edit it in two game tabs at once, the other tab follows along.
After an update, settings the new version no longer uses are dropped, new ones
start at their defaults, and the panel says when it has done so.

**Remove All Town Profiles**, in the gear menu, clears every town so you can read
them from the game afresh, and leaves Site Search as it was.

## How sites are scored

**Food comes first.** The tax a site can sustain on food claims alone is its
score, and decides the ranking.

**Military sovereignty uses what is left over** — the research, tiles, building
slots and resources the food plan did not need. So it never costs a site any tax
and never changes the ranking. You choose the structure; the planner decides how
many to build, at what levels and on which tiles.

That last choice is a balancing act. A claim's research cost grows with its
distance from the town, which favours a few buildings close in. But a building's
upkeep doubles with every level — 150, 300, 600, 1,200, then 2,400 per hour —
which favours many low-level buildings spread out. The planner weighs the two for
each site. To trade tax for a bigger military bonus, drag the tax slider down.

## Basic resources

A town's buildings and its military structures cost wood, clay, iron and stone
every hour, so one scarce resource can hold back both its tax and its military
bonus. With **Claim Basic Resources When Short** ticked, Optimal Sovereignty can
claim tiles for that resource: a Sov V Earthworks on a tile rated 9 for clay adds
9% to the town's clay production.

Those claims cost research, gold and building slots like any other, so the plan
makes them only where they raise the highest tax or the military bonus. Below
them it says what the town would have without them, and the higher tax at which
they would give that same military bonus, which is often the better use of them.

A resource the town has no plots of cannot be helped. Several Towns claims basic
resources too, and takes longer to plan with them. Site Search claims them only
where you put them yourself.

## Terrain bonuses

Most tiles give a small bonus — 1% to 3% of one product per level of a matching
building — shown when you hover the tile as, say, `+3% Bows`.

A bonus for the **military structure you chose is scored**: each building on such
a tile counts its terrain bonus on top of the usual 5% a level, so a Training
Ground on a `+2% Spear Units` tile gives 7% a level. The planner weighs that
bonus against the extra research a further tile costs, so a matching tile a
little further out wins whenever it is worth it, and always at equal distance.

Bonuses for crafting structures are **not scored**, since those products are
outside what the planner models. Treat them as a hint about what a tile is good
for.

A few terrain types have never been found in the game world, so their bonus is
unknown. Hovering a tile says whether its terrain gives nothing or simply has not
been recorded yet.

## Known limits

- **Crafting structures are not offered**, only the five military structures —
  Training Ground (spear), Target Range (ranged), Military Academy (infantry),
  Jousting Yard (cavalry) and Assembly Yard (siege) — and those for basic
  resources.
- **Only military terrain bonuses are scored.**
- **Buildings are assumed to be at level 20**, the level a finished city runs
  them at.
- **Only what is on screen is scanned.** Pan or zoom out to cover more ground.

## Development

Building, testing and releasing the script are covered in
[DEVELOPMENT.md](DEVELOPMENT.md).

## Licence

[PolyForm Strict 1.0.0](LICENSE) — free to use for any noncommercial purpose, but
not to modify or redistribute. It covers the code in this repository only; the bundled
fonts are under the [SIL Open Font License](src/ui/fonts/OFL.txt). The game's
icon art comes from the official Illyriad fansite kit; it, the game data and the
terrain names remain the intellectual property of Illyriad Games Limited, whose
[copyright notice](LICENSE#illyriad-content) applies wherever they appear. This
is an unofficial fan tool, not affiliated with or endorsed by Illyriad Games
Limited.
