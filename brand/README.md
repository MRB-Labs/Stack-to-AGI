# Companies in the value chains

`brand/COMPANY_VALUE_CHAIN_DATABASE.md` decides which companies appear at each
stage. The builder reads that file directly — names, tickers and value-chain
positions all come from it. Edit the tables there to change the company map;
nothing else needs touching.

```bash
python3 brand/build-companies.py           # rebuild the market map and CT rows
python3 brand/build-companies.py --check   # fail if script.js is out of date
python3 brand/build-companies.py --logos   # list named companies with no logo
python3 bump-assets.py                     # re-stamp the asset hashes afterwards
```

It writes a block into `script.js` between `BEGIN generated-company-data` and
`END generated-company-data` holding `MARKET_MAP` and the `CT` rows those
companies need, plus `brand/company_registry.csv` for reference. **Do not edit
the block in `script.js`** — `--check` will say so, and the next build would
overwrite it.

## Logos are not generated here

Company marks come from `assets/logos/`, vendored from CompaniesLogo.com and
from company sites. This builder does not touch them and never creates one.

A company with no mark shows a **blank plate** with its name and ticker. That is
the correct behaviour. An earlier version of this script generated neutral
initial tiles for every entity, and it was a mistake: a generated tile sits in
the same place as a real logo and reads as the company's own mark, so the
reader cannot tell which marks are real. No mark is honest; an invented one is
not.

Currently 696 of the 841 companies the database names have no logo. To add one,
put the file in `assets/logos/` and add the entry to `LOGO` in `script.js`;
`--logos` lists what is missing.

Generic groups — "Hyperscalers", "Utilities", "Frontier labs" — are excluded
from the registry entirely. They are categories, not companies.

## How positions map onto this report's chains

The database uses its own value-chain positions; this report's chains were
written to their own brief and carry their own prose, ordering and
chokepoint qualifications. Neither is wrong, so `brand/stage_map.py` maps all
126 database positions onto the stage each belongs to here, by hand, with
deliberate omissions marked `None` and their reason given.

In a stage the curated entries come first and carry the argument — what that
company supplies at that point. The rest follow in a collapsed block carrying
coverage. Conflating the two would lose the distinction.

## Interpretation

The database is a curated global market map, not an exhaustive registry.
Inclusion means relevance to the stage, not market leadership, endorsement or
investment suitability. A company can appear at several stages and in several
layers. Ownership and listing status are time-sensitive and should be refreshed
before publication.

## Marks added in December 2026

- `nebius.png` — the colour logo from Nebius's own media kit
  (nebius.com/media-kit), scaled to 96 px wide. Nebius allows its brand assets
  in articles and commentary, unaltered.
- `spacex.png` — the SpaceX "X" mark from CompaniesLogo.com, scaled to 96 px.
  SpaceX's site offers no logo file.
- `nscale.png` — the wordmark from Nscale's own brand-asset site
  (assets.nscale.com, `img/nscale/blue/logo.svg`), drawn at 96 px wide.
- `iren.png` — the logo from IREN's own website (iren.com/icons/logo.svg),
  drawn at 96 px wide.
- `bytedance.png` — the mark ByteDance serves as the icon of bytedance.com,
  from its own CDN, scaled to 96 px. ByteDance publishes no press kit.
- `cerebras.png` — the colour logo for white backgrounds from Cerebras's own
  press kit (cerebras.ai/company/press-kit), scaled to 144 px wide.
- `fluidstack.png` — the picture of Fluidstack's own GitHub account
  (github.com/fluidstackio, verified and linked to fluidstack.io), white on
  black as they show it, empty margin trimmed. Its site refuses automated
  requests and publishes no press kit that we found.

## Rack, tray and chip images in section 1 of the AI accelerators page

`assets/images/racks/` holds 39 images, added on 2026-12-23, from the makers'
own pages and stored here (no hotlinking). None of the pages states a
licence for reuse. NVIDIA's slide images are cropped to the hardware and its
callouts; AMD's cut-outs are placed on a dark canvas. If a maker objects,
delete the file and its row in `ACCEL.hall`.

| Files | Source |
|---|---|
| vera-rubin-pod, vera-rubin-rows, vera-cpu-board, vera-cpu, rubin-gpu | developer.nvidia.com: Vera Rubin POD post |
| vera-rubin-compute-tray, vera-rubin-superchip, nvlink6-switch-chip, connectx9-chip, bluefield4-chip, spectrum6-switch | developer.nvidia.com: Inside the Vera Rubin platform |
| nvlink6-switch-tray | nvidia.com: NVLink page |
| vera-rubin-google, vera-rubin-coreweave | blogs.nvidia.com: Vera Rubin partners post (photo courtesy of Google Cloud; CoreWeave's rack) |
| helios-hall, helios-row | newsroom.amd.com: Helios launch gallery |
| helios-rear, helios-compute-tray, helios-switch-tray, epyc-venice, pensando | amd.com: Helios page |
| mi455x-in-tray | amd.com: Instinct MI400 series page |
| ironwood-superpod-hall, ironwood-cooling, ironwood-network, ironwood-cold-plates | cloud.google.com: Ironwood general availability post |
| ironwood-board | blog.google: Ironwood, things to know |
| trainium-hall | aboutamazon.com: Project Rainier post (Trainium2) |
| trainium3-racks | aboutamazon.com: Trainium3SR post, December 2026 |
| trainium-chip-to-rack | aws.amazon.com: Trainium page |
| maia200-racks, maia200-tray, maia200-in-place | news.microsoft.com: Maia 200 media page, January 2026 |
| cerebras-cs4-racks, cerebras-cs4-open, cerebras-exploded | cerebras.ai: CS-4 page |
| groq3-lpx-tray | developer.nvidia.com: Inside Groq 3 LPX |
| groq3-lpx-open, groq3-lpu | nvidia.com: LPX page |

Section 1 also reuses ironwood-chip, trainium3-board, trainium3-chip-dark,
maia200-chip and wse3-wafer-hand from `assets/images/chips/`.

NVIDIA's photo of eight cabled racks is left out on purpose: it shows a
GB200-based prototype, not Vera Rubin.

## Pictures on the Inside the FAB page

`assets/images/fab/` holds the page's own pictures, added on 2026-12-23, resized
to at most 1500 px and stored here (no hotlinking). If an owner objects, delete
the file and its row in `FAB`.

| Files | Source | Terms |
|---|---|---|
| layout-floorplan, layout-clock, layout-routed | OpenROAD repository, docs/images, cropped to the drawing | BSD 3-Clause |
| polysilicon | Wikimedia Commons, Warut Roonguthai | CC BY-SA 3.0 |
| float-zone | Wikimedia Commons, Matthias Renner, cropped | CC BY-SA 3.0 |
| ingot, wafers-sliced, wafers-notch, wafer-polished, freiberg, burghausen, singapore | siltronic.com press media | Free for editorial use, not for advertising, not distorted |
| masks, mask-wafer, wafer-close, nxe-cutaway, euv-*, highna-full, highna-lift, duv-*, yieldstar, ebeam, zeiss-mirror | asml.com product, technology and story pages | ASML's media library allows editorial use only, credited to ASML |
| fab52, xeon-hand | intel.com press kit, Technology Tour 2025, white side bars trimmed | No written licence found |
| highna-intel | intel.com, High-NA article of September 2026 | No written licence found |
| pack-frame, pack-emib | intel.com, advanced packaging article of July 2026 | No written licence found |
| pack-wafer, pack-attach, pack-place, pack-robot | intel.com, Foundry Direct Connect 2024 | No written licence found; the page gives no captions |
| tel-* | tel.com product pages, set on a wider white sheet | No written licence found |
| implant | axcelis.com, Purion H6 | No written licence found |
| tsmc-arizona | Wikimedia Commons, Hunter Trick, cropped; added 2026-12-24 | CC BY-SA 4.0 |
| tsmc-fab14-*, tsmc-fab16-* | pr.tsmc.com gallery, supplied by Mark | TSMC gallery terms, see below |
| tsmc-arizona-front, tsmc-arizona-side | supplied by Mark; the file names give Okland (builder) and SmithGroup (architect) | No written licence found |
| gas-plant | linde-engineering.com, air separation page | No written licence found |
| clean-room, suit, rails-white, rails-yellow, foup-open | supplied by Mark on 2026-12-24, sources not confirmed; foup-open is set on a wider sheet | No written licence found |
| tsmc-rd | Wikimedia Commons, 曾 成訓; added 2026-12-24 | CC BY 2.0 |
| hbm3e | news.skhynix.com | No written licence found |
| hbm4 | micron.com | No written licence found |

The four TSMC gallery files were supplied by Mark on 2026-12-24. Its terms, which
the download form asks to accept, want the credit "Taiwan Semiconductor Manufacturing Co., Ltd."
and forbid editing: keep the files byte for byte, and show them uncropped (the `f`
or `a` ratio in `FAB` is each file's own). If TSMC asks, delete them.

## Data-centre photos on the Race to AGI page

`assets/images/datacenters/` holds eight site photos, added on 2026-12-21, each
cropped to 16:9 and at most 1600 px wide. They come from the builders' own
newsrooms and pages and are stored here (no hotlinking). Each is shown with a
caption naming the company. None of these pages states terms, so the photos
are not under a written licence. If a company objects, delete the file and its
row in `RACE.photos`.

| File | Shows | Source |
|---|---|---|
| google-the-dalles.jpg | The Dalles, Oregon, at dusk | datacenters.google — Oregon location page |
| meta-hyperion.jpg | Hyperion, Louisiana, under construction | about.fb.com — Richland Parish post, December 2025 |
| amazon-rainier-aerial.jpg | Project Rainier, Indiana, at sunset (first frame of an animation) | aboutamazon.com — Project Rainier post |
| amazon-rainier-dusk.jpg | Project Rainier lit at dusk | aboutamazon.com — Project Rainier post |
| microsoft-fairwater-atlanta.jpg | Fairwater, Atlanta, from the air | news.microsoft.com — AI superfactory feature, November 2025 |
| microsoft-fairwater-wisconsin.jpg | Cooling fans at Fairwater, Wisconsin, during construction (1072 px, the largest published) | blogs.microsoft.com — Fairwater post, September 2025 |
| openai-stargate-abilene.jpg | Stargate, Abilene, Texas | openai.com — five new Stargate sites post |
| xai-colossus.jpg | Colossus, Memphis | spacexsi.com/colossus |

## Power photos on the Race to AGI page

`assets/images/power/` holds seventeen pictures, added on 2026-12-23 and 24. One is
freely licensed, from Wikimedia Commons. The rest come from the owners' or
builders' own pages unless the table says otherwise, and no written reuse
licence was found for them.

| File | Where it came from |
|---|---|
| google-quantum-solar | intersect.com: Quantum project page |
| megapack-field, megapack-solar | tesla.com: Megapack page. Grid storage projects Tesla does not name, not data centres |
| abilene-gas-turbines | gevernova.com: Crusoe article, image credited to Crusoe |
| gas-turbine-rows | gevernova.com: TM2500 case study, Birr, Switzerland. A reserve plant, not a data centre |
| gas-turbine-package | supplied by Mark on 2026-12-24. Carries the GE logo; the model and the page it came from are not confirmed |
| gas-turbine-cutaway | supplied by Mark on 2026-12-24. Maker and source not confirmed |
| zaya-transformer | Austrian Power Grid (APG) press photo, file marked (c)APG, supplied by Mark on 2026-12-24. The date and weight are from APG's July 2024 press release. A grid substation, not a data centre |
| substation-illustration, transformer-closeup | supplied by Mark on 2026-12-24. Sources not confirmed; the first looks computer-made |
| bloom-korea | Bloom Energy photo, from delawarebusinessnow.com; bloomenergy.com has the same one at 600 px |
| bloom-row | bloomenergy.com: press kit, labelled "offices" |
| peru-ridge-render, starbase-render | measuredai.substack.com: covers of the Nevada and Starbase articles. Computer images: neither campus was finished in December 2026. The maker is not named |
| susquehanna-campus | measuredai.substack.com: article on the Susquehanna campus. The photographer is not named there |
| crane-nuclear | constellationenergy.com: Crane page |
| backup-generators | Wikimedia Commons: Rsparks3, 2025, CC0 |

## Product images on the AI accelerators page

`assets/images/chips/` holds the chip and rack images, downloaded from the
maker's own newsroom, product page, blog or press kit, or supplied by Mark, and
stored here (no hotlinking). Each is shown with a caption naming the maker.
Only Google states terms ("Source: Google"); the others give none, so these
images are not under a written licence. If a maker objects, delete the file and
the entry's `img`, `cap` and `cr` fields in `ACCEL`, and the card shows its text
alone.

The first set, nine 760 px images, was retired and deleted on 2026-12-21 in
favour of the 3:2 set below; git history keeps them.

### The 3:2 image set

A second set was added on 2026-12-21 for a consistent look, and the page now
uses it. Each image is on a 3:2 canvas, at most
1800 px wide and never enlarged beyond its source. Cut-outs were placed on white
with a 10% margin; photos were centre-cropped. The same terms apply as above:
the makers publish these for press use, and none gives a written licence.

| File | Shows | Background | Source page |
|---|---|---|---|
| b200-chip.jpg | Blackwell GPU (render) | White: **black replaced with white by us** | nvidianews.nvidia.com — Blackwell platform release, March 2024 |
| b300-rack.jpg | Blackwell Ultra rack | Black | nvidianews.nvidia.com — Blackwell Ultra release, March 2025 |
| rubin-nvl4-board.jpg | Vera Rubin NVL4 board | Black | nvidia.com — Rubin platform page |
| mi355x-module.jpg | Instinct MI350-series module | White | amd.com — MI355X product page |
| mi355x-module-dark.jpg | MI350-series module and heatsink | Dark | amd.com — MI355X product page |
| mi455x-die.jpg | MI400-series package, half lidded | White (cut-out) | amd.com — MI400 product page |
| mi455x-lidded.jpg | MI450X package, lidded | White (cut-out) | amd.com — MI400 product page |
| gaudi3-module.jpg | Gaudi 3 module | White | Supplied by Mark on 2026-12-21; source page not recorded |
| gaudi3-exploded.jpg | Gaudi 3 software-stack diagram | White (cut-out) | intel.com — Gaudi product page |
| ironwood-chip.jpg | Ironwood chip | Dark photo | cloud.google.com/blog — Ironwood TPUs and Axion VMs post |
| trainium3-chip-dark.jpg | Trainium3 package | Black photo | aboutamazon.com — Trainium3 UltraServer story |
| trainium3-board.jpg | Trainium3 on its board | Photo | aboutamazon.com — Trainium3 UltraServer story |
| maia200-chip.jpg | Maia 200 chip | Photo | blogs.microsoft.com — Maia 200 post, January 2026 |
| maia200-blade.jpg | Maia 200 server blade | White (cut-out) | blogs.microsoft.com — Maia 200 post, January 2026 |
| mtia-chip.jpg | MTIA chip, from above | Photo, cropped to 3:2 (621 px wide, all the source gives) | Supplied by Mark on 2026-12-21, replacing an earlier one with white margins; source page not recorded |
| wse3-wafer.jpg | WSE-3 wafer | White (cut-out) | cerebras.ai/company/press-kit — Wafer-Scale Engine zip |
| wse3-wafer-hand.jpg | WSE-3 wafer held in gloves | Photo | cerebras.ai/company/press-kit — Wafer-Scale Engine zip |
| groq3-lpx-rack.jpg | NVIDIA Groq 3 LPX rack | Black | nvidianews.nvidia.com — Vera Rubin release, March 2026 |

Added the same day for the page itself:

| File | Shows | Background | Source page |
|---|---|---|---|
| b300-chip.jpg | Blackwell Ultra GPU (render) | White: **black replaced with white by us** | developer.nvidia.com — Inside NVIDIA Blackwell Ultra |
| rubin-chip.jpg | Rubin GPU (render) | White, cropped from NVIDIA's comparison graphic | developer.nvidia.com — Inside NVIDIA Groq 3 LPX |
| groq3-lpu-chip.jpg | Groq 3 LPU (render) | White, cropped from the same graphic | developer.nvidia.com — Inside NVIDIA Groq 3 LPX |
| gb200-nvl72-rack.jpg | GB200 NVL72 racks | Black | nvidianews.nvidia.com — Blackwell platform release, March 2024 |
| vera-rubin-nvl72-rack.jpg | Vera Rubin NVL72 racks | Black | nvidianews.nvidia.com — Rubin platform release, January 2026 |
| helios-rack.jpg | AMD Helios rack | White (cut-out) | amd.com — MI400 product page |
| ironwood-superpod.jpg | An Ironwood board beside a row of Ironwood racks | Photo, cropped to 3:2 | Supplied by Mark on 2026-12-21; source page not recorded |
| trainium-racks.jpg | A Trainium chip and two racks | Black | aws.amazon.com — Trainium page |
| maia200-rack.jpg | Maia 200 racks and cooling unit | Photo | blogs.microsoft.com — Maia 200 post, January 2026 |
| cerebras-cs3.jpg | The CS-4 rack, front and side (same rack as on the Cerebras CS-4 page, despite the file name) | White | Supplied by Mark on 2026-12-21; source page not recorded |

**What the page uses.** Section 2 (the chip cards) uses the `-chip`, `-module`,
`-die` and `-wafer` files; its rack cards use the rack files above plus
`b300-rack.jpg` and `groq3-lpx-rack.jpg`.

No Trainium3 UltraServer photo was published; the rack card shows the Trainium
hardware AWS shows on its Trainium page.
