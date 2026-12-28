# Stack to AGI — working rules

A ten-layer infrastructure investment thesis, published with GitHub Pages from
`main`. Static site, no build step for the pages themselves — generators and
guards instead.

---

## Standing constraints

These came from Mark directly. They override convenience.

1. **Never expose a private API key in frontend JavaScript.** Keys live in
   GitHub Actions secrets; the workflow writes a data file, the page reads it.
2. **Never insert a remote logo or asset URL.** Every production asset is
   vendored inside this repository. No CDN, no hotlinking. `check-offline.py`
   enforces it.
3. **Never generate a placeholder or stand-in company mark.** Fake logos once
   shipped here and had to be reverted; a company with no real mark shows its
   name alone. `brand/build-companies.py --logos` lists the ones still missing.
4. **Wording is preserved unless Mark says otherwise.** Every user-facing string
   is snapshotted in `content/copy-snapshot.json`. If `check-content.py` reports
   a change you did not intend, you broke something — do not `--accept` your way
   past it.
5. **When Mark has to do something by hand, give numbered click-by-click
   steps**: the exact URL, what he will see, which button to press, the exact
   text to paste in a copyable block, the one thing most likely to go wrong, and
   how to verify it worked. Say whether he is creating or editing a file.
6. **Do not date a figure that has not been checked.** A date implies
   verification. Where a claim is time-sensitive and unverified, it carries the
   layer-level as-of line and nothing more.

---

## Generated files — never edit these by hand

| Generated | Canonical source | Regenerate with |
|---|---|---|
| the company block in `assets/content.js` | `brand/COMPANY_VALUE_CHAIN_DATABASE.md` | `python3 brand/build-companies.py` |
| `assets/content-<page>.js`, and each page's `<noscript>` summary | `assets/content.js` + `content/page-tables.json` | `python3 build-content.py` |
| the footer on every page | `content/footer.html` + `content/REVISION` + `content/UPDATED` | `python3 bump-assets.py` |
| `?v=` hashes on every asset link | file contents | `python3 bump-assets.py` |
| `?v=` hashes on image links in the per-page content files | the image files | `python3 build-content.py` (keep plain paths in `content.js`) |
| `assets/market/fundamentals.json` | Financial Modeling Prep | `.github/workflows/fundamentals.yml` |
| `favicon.ico`, `assets/images/apple-touch-icon.png` | `assets/images/favicon.svg` | `python3 scripts/build-social-card.py` (needs Chrome) |
| `assets/images/social-card.png` | `assets/iso.js` + `style.css` palette | `python3 scripts/build-social-card.py` (needs Chrome) |

Generated blocks sit between `BEGIN`/`END` markers. Editing inside one is
silently overwritten on the next build, which is what the `--check` flags exist
to catch.

---

## Before every push

```bash
python3 build-content.py --check          # the per-page content files are current
python3 scripts/check-atlas.py            # the atlas layout is sound
python3 scripts/atlas-editor-server.py --selftest  # an editor save loses nothing
python3 brand/build-companies.py --check  # the company map matches its database
python3 check-content.py                  # wording matches the approved baseline
python3 scripts/check-figures.py          # no new figure lacks a date
python3 scripts/check-offline.py          # no page fetches from another server
python3 scripts/check-csp.py              # no inline script or handler; script hosts allowed
python3 scripts/check-site-links.py       # local links, anchors and assets resolve
python3 scripts/check-metadata.py         # metadata, social card and favicon are present
python3 scripts/check-a11y.py             # basic accessibility shell is sound
python3 scripts/check-visual-contract.py  # load-bearing visual selectors exist
python3 scripts/check-performance.py      # size budgets are respected
python3 scripts/check-public-surface.py   # local editor/tools stay out of deploy
python3 scripts/check-browsers.py         # three engines + axe; needs Playwright, CI always runs it
python3 bump-assets.py                    # re-stamp the hashes — always last
```

`bump-assets.py` runs **last**, after any change to `style.css`, `script.js`,
`assets/*.js` or the footer. Skipping it ships a page pointing at a stale hash.

The published footer's date is stamped by the deploy's staging step: the day
the published commit was made, written into `_site/` after every guard has run.
`content/UPDATED` is only the local preview's date and moves when you pass
`--today`. It used to come from the last commit, which meant the date changed
the moment you committed — CI then regenerated a different footer and the
asset-hash guard failed on a commit that had touched nothing.

---

**Links between pages carry no `.html`** (since 2026-12-22): write `race`,
`stack#layer-4`, `./` for the front page. GitHub Pages adds the ending, and so
does `python3 scripts/preview.py`, the local preview; plain `http.server` does
not. The files keep their names. `check-site-links.py` fails on a `.html` link.

---

## Where things are decided

| Question | Answer lives in |
|---|---|
| What the ten layers are and what colour each is | `assets/taxonomy.js` |
| Which companies appear at each value-chain stage | `brand/COMPANY_VALUE_CHAIN_DATABASE.md` |
| Where a database position maps to a site stage | `brand/stage_map.py` |
| How the atlas is built, and where to change it | `assets/atlas/README.md` |
| Which content tables each page needs | `content/page-tables.json` |
| The exact wording of everything | `content/copy-snapshot.json` |
| Logos, their rights and what is still missing | `brand/README.md` |
| Open work and known gaps | `TODO.md` |
| Release checklist and publishing rules | `docs/RELEASE.md`, `docs/PUBLISHING.md` |
| Atlas/data model and visual QA | `docs/ATLAS_DATA_MODEL.md`, `docs/VISUAL_QA.md` |

`assets/content.js` holds all prose and data tables; `script.js` holds logic
only. Adding copy to `script.js` is how the wording guard lost eighteen strings
once — put it in `content.js`. It is the **source**, not what pages load: each
page loads its own slice, generated from it.

**A builder must gate itself on its own mount point.** There used to be a shim
that made `getElementById` return a detached element for an absent id, so every
builder ran on every page and wrote into the void. It silently disabled every
`if(!el) return` in the file, and made every table load-bearing everywhere. Use
`onPage('id')`, an early `if(!el) return`, or `put(id, html)` — never assume the
element is there. Add a builder and you must also re-derive
`content/page-tables.json`; see `scripts/probe-page-deps.md`.

`CLEAN/` — the source databases the site was built from — was moved out of
the repository on 2026-09-11 and is kept outside it by Mark, for provenance.
Nothing loads it; the `.gitignore` and deploy excludes for it stay as a guard
against it being copied back in.

---

## The atlas

The overview's map is `assets/atlas/` — geometry, adapter, renderer and styles
in separate files. Read its README before changing it. Two rules from it are
worth repeating here:

- **Geometry and prose stay apart.** `atlas-layout.js` holds rectangles and
  routes; every word is in `assets/content.js` like all other copy.
- **Anything the markup template calls must be a function declaration.** A
  `const` arrow is unreachable before its own line, and the template runs
  partway down the file.

The hand-drawn schematic it replaced is archived in `diagrams/archive/`, with
its generator and its four guards retired. `scripts/check-atlas.py` guards what
replaced them.

**Mark edits the layout visually.** `python3 scripts/atlas-editor-server.py`
serves `atlas-editor.html` on `127.0.0.1:8766`: drag cards, columns, icons,
route bends and the Earth, or edit the map's text, then **Save + GitHub**. The
server writes `atlas-layout.js` and the `ATLAS_*` tables in `content.js`, runs
every guard, commits and pushes. It approves only the map's own words
(`check-content.py --accept-only=content.js/ATLAS_`), so an unrelated pending
wording change still fails the save. Commits titled "Update atlas layout from
visual editor" are these saves — expect coordinates to move under you, and
re-read `atlas-layout.js` before editing it. The editor is local-only and is
excluded from the deploy.

## Things that have gone wrong here before

Written down because each cost real time.

- **`typeof X` does not protect a `let` or `const` in its temporal dead zone** —
  it throws. Reading a hoisted-looking constant before its declaration took out
  every panel on the page.
- **`getBBox()` is local, `getBoundingClientRect()` is screen.** Comparing one
  against the other silently always passes. That is why an icon-clash checker
  reported success while a mark sat under its title.
- **Verify the paint, not the property.** An element filter looked correct
  because `hidden` was set; a class rule was beating the UA `[hidden]` rule and
  nothing actually hid.
- **A hidden browser pane pauses CSS transitions**, so a computed `opacity` read
  mid-transition is the value it started from. Disable the transition before
  measuring, or you will conclude a working rule is broken.
- **`.slice(-1)` on `#layer-N` broke at ten layers** — `#layer-10` ends in `0`,
  which is the physical world. Parse with a regex.
- **A selector is dead if *any* class it requires is never emitted**, not only
  if its first class is unused.
- **The layers were renumbered on 2026-09-10**: 6 is now Data, 7 Models,
  8 Agents, 9 Connectivity (they had been 7, 8, 9, 6). Names, colours and the
  company mapping all moved with them. The atlas card ids did not: `l6` is layer
  9, `l7` is layer 6, `l8e` is 7 and `l9e` is 8. Go by a card's `layer:`, never
  by its id. Charts in `script.js` that pick a colour with `LC(n)` now draw the
  new layer's colour. Five tables (`HOWTO`, `LAYER_METRICS`, `SOURCES`,
  `LAYER_ICONS`, `ENVIRO.layers`) were missed and showed 6–9 the wrong text until
  2026-12-22, and `COMETA` (country and share in Top companies) until 2026-12-28;
  `check-content.py` now fails if one slips again.
- **The layer description is `STORY`**: the layer's value chain told from start to
  finish, under the overview's campus drawing with that layer lit. There is one
  drawing, moved into the open layer by `placeCampus()`, so the id `dcmap` stays
  unique. Change `CHAIN[n]` and check its story still follows it, and its text in
  `CHAINTXT` (the words shown per stage on The Infrastructure; the companies of
  `CHAIN` show on Investor Space only); a new branch
  also needs its `SUB` drawing in `iso.js`.
- **Real pictures are in `REAL`**, one entry per layer, shown by `realPane()` in the
  tab "In the real world" of The Infrastructure. Its branches and stages carry the
  names `CHAIN` gives them, in the same order: rename one there and
  `check-content.py` fails until `REAL` follows. Layer 4 also mounts the comparisons
  of `ACCEL` there. A new picture needs its credit in `cr` and its row in
  `brand/README.md`.
- **Every company logo is `logoMark()`**: one plate, `.co-ilogo`, always a button
  that opens the pop-up. A listed company needs `TVSYM` (and its ticker in `CT`);
  if its exchange is Korea, Tokyo, Taiwan, Hong Kong or London, TradingView's
  widgets refuse it and `TVALT` names a second listing. A page that shows logos
  needs `TVSYM`, `TVALT`, `CDESC`, `CODLG` and `LOGO`; `check-browsers.py` fails
  a logo that opens nothing.
- **`HOWTO` and `LAYER_METRICS` are shown on Technology & Physics**, not on the
  layer pages (`HOWTO[n].money` and `.econ` on Investor space). A point or a
  technology names its drawing in `FIG` (fourth item in `HOWTO`, `f:` in `TECH`);
  those without a name take the next one in `HOWFIG` or `TECHFIG`, in order.
- **A `backdrop-filter` (or `filter`, `transform`) makes an element the
  containing block for its `position:fixed` descendants.** The phone menu is
  fixed to the bottom of the screen but lives inside the top bar; once the bar
  carried a blur, the menu was anchored to the bar and drawn above the top of
  the screen — on Android from the start of the phone redesign, on iPhones once
  the Safari-prefixed blur was added. The top bar carries no blur on a phone,
  and `check-browsers.py` fails a phone page whose menu is off screen.
- **Two heredocs on one shell command line are read in the order their `<<`
  operators appear, not the order of their bodies.** Mixing them put a test
  script into commit eacf9f0's message. One heredoc per command line; write a
  commit message to a file and use `git commit -F`.
- **A push made with a workflow's own `GITHUB_TOKEN` starts no other
  workflow.** The daily fundamentals refresh committed new data every day from
  21 September to 16 December and none of it was published, because the deploy
  only runs on push. The refresh now starts "Checks and deploy" itself with
  `gh workflow run`, the one trigger that token is allowed. The canary had been
  failing the whole time; check the Actions tab, not only the deploys.
- **zsh does not word-split an unquoted `$c`** — a loop running guard commands
  reported five false failures until each was `eval`'d.

---

## The two ratchets

`check-figures.py`, `check-content.py` and the axe audit in
`check-browsers.py` each hold a baseline that you may only improve. A figure without a date is not a fact, and dating one means
verifying it — so the guard fails when the count of undated figures *rises*,
never merely because it is high. Never `--accept` a worse number to get past
it: date the figure or leave the prose alone.

## Publishing

**Hosting.** The site is served by GitHub Pages at `stacktoagi.com`, with
Cloudflare in front as a proxy (set up 2026-09-18). Some configuration lives in
Cloudflare, not in this repository: encryption mode **Full (strict)**, **Always
Use HTTPS**, and a Response Header Transform Rule named "Security headers" that
sets `X-Content-Type-Options`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`
and `Permissions-Policy`. HSTS comes from GitHub. The Content Security
Policy is `content/csp.txt`, and Cloudflare must carry it verbatim as a fifth
header in the same rule. It allows no inline script at all, so the theme starter
is `assets/boot.js` and the Sources page's script is `assets/sources.js`; never put
a `<script>` body or an `onclick=` back into a page or into generated HTML.
`check-csp.py` fails if one appears, `check-browsers.py` serves every page under
the policy, and the canary compares the live header with the file. If GitHub ever fails to renew its certificate behind the proxy, switch
the encryption mode to plain **Full**.

The guards and the deploy are one workflow: the site is published only if every
guard passes, so a broken commit leaves the previous version live.
The browser job (`check-browsers.py`) gates the deploy too: every page in
Chromium, Firefox and WebKit, plus an axe audit held to
`content/a11y-baseline.json`. External citations are checked every Monday by
`links.yml`, which keeps one "Dead source links" issue open while any is dead.
`CHANGELOG.md` is written for readers: add to **Unreleased** when a change is
visible, and move it under the revision's heading when one is published. Tag each
published revision (`git tag -a v10 -m "Revision 10" && git push --tags`) so
there is something to go back to, and bump `content/REVISION` when the number
changes.

The token in use **can write to `.github/workflows/`** — it was given the
`workflow` scope on 2026-09-09, and the deploy's staging step was changed from
here on 2026-09-11. A workflow change still ships the site, so run the guards
first and check the next deploy went green.
