# DESIGN.md · Hogtown application

Derived from the Field Notes board (`field-notes.html`) and the ten references in
`assets/inspiration/`. Governs the eight builds in `versions/`.

**Selected: 07 Telemetry, on the warm ground.** Builds 01–06 and 08 remain on the
dark ground and are kept as the review record, not as candidates.

## Design soul

Precise systems with an inhabitable atmosphere. The page should feel like a place
you enter and then operate, not a brochure you scroll. Technical confidence with a
door left open — and, since the ground turned warm, a room you would actually want
to be in.

## Ground

**Cream.** Reversed on 2026-07-25, at Albert's direction.

The dark ground was argued from the use scene: a hiring manager opening this at
night, climbing video reading best against black. That argument lost to a stronger
one. Hogtown Boulders is a cream-walled room full of coloured holds and loud
people, and a near-black page describes a different gym. The application is judged
by people who work in that room; looking like it is worth more than looking like a
video player.

So the archived page's palette comes back — cream paper, pear, cyan, coral — while
the Field Notes typography stays, because the typeface was pinned separately and was
never what read as cold.

The dark builds are not deleted. They are the evidence that the choice was made
rather than defaulted to.

## Color — the warm ground (`warm.css`)

This is the live palette. It overrides the shared token names rather than adding
parallel ones, so `common.css` turns warm with it. Load order:
`tokens.css → common.css → warm.css → the build's own file`.

Tuned at the rail on 2026-07-26 and checked on the way in. Paper went to ivory,
accent punch came down to 67%, and every hue rotated warm.

| Role | Token | Value | On paper |
|---|---|---|---|
| Page | `--color-paper` | `oklch(99% 0.030 95)` → `#FFFCE6` | — |
| Raised plate | `--color-paper-2` | `oklch(96% 0.034 95)` | — |
| Recessed well | `--color-paper-3` | `oklch(92.5% 0.040 92)` | — |
| Headlines | `--color-ink` | `oklch(28% 0.020 62)` | 14.2:1 |
| Body | `--color-ink-soft` | `oklch(41% 0.020 62)` | 8.6:1 |
| Secondary | `--color-muted` | `oklch(48% 0.020 66)` | 6.4:1 |
| Labels, captions | `--color-faint` | `oklch(51% 0.022 70)` | 5.6:1 · **4.6:1 on paper-3** |
| Control boundary | `--color-edge` | `oklch(63% 0.030 80)` | 3.4:1 |
| Activation | `--color-pear` | `oklch(85.5% 0.111 75)` | 1.4:1 — surface only |
| Pear as type | `--color-pear-deep` | `oklch(50% 0.080 61)` | 5.6:1 |
| System, links | `--color-cyan-deep` | `oklch(48% 0.097 214)` | 6.0:1 |
| Live signal | `--color-coral` | `oklch(65.5% 0.144 20)` | 3.3:1 — graphic only |
| Coral as type | `--color-coral-deep` | `oklch(51% 0.131 20)` | 6.0:1 |

Ink is a warm charcoal, not the archive's cool navy — on cream, a navy ink is the
single fastest way to make a warm palette read cold again.

Three things about this palette are worth knowing before touching it:

**Paper is out of gamut and the browser clips it.** `oklch(99% 0.030 95)` resolves to
`#FFFCE6`. At 99% lightness anything above roughly 0.028 chroma renders identically,
so the warmth dial is pinned here — more warmth has to come from *lowering* paper
lightness, not from raising chroma.

**`--color-faint` sits one percent darker than it was tuned to.** At 52% it measured
4.44:1 against `paper-3`, and `paper-3` is exactly where the small mono labels live.
51% clears it at 4.63:1 and is not a visible change. The derivation in `tweaks.js`
was corrected to match, so the rail cannot hand out a failing value again.

**`--color-edge` is new, and it fixes an old fault rather than a new one.**
`--color-rule-strong` has always been about 1.9:1 on paper — fine for a decorative
hairline, but `.btn--ghost` was drawing its *only* boundary with it, which puts it
under WCAG 1.4.11's 3:1 for anything that identifies a control. It has its own colour
now. The earlier contrast sweeps missed this because they only measured text.

Every accent has a deepened twin, and the rule is absolute: **pear and coral at full
chroma are surfaces to put ink on, never inks to write with.** Pear carries ink at
10.3:1 and fails as type at 1.4:1; the deepened twins exist for the times an accent
has to be a word. Each of the three roles appears once per region — pear activates,
coral marks live, cyan explains structure.

Measured on the built page: 180 text elements checked at 1280 and 375, zero failures
against WCAG 2.1 AA. The one flag is a false positive — SVG diagram labels, where
the checker reads `color` while the glyphs are painted by `fill` at 6.3:1 and render
at 11.5px.

### Material

Corners open up (`--radius-card: 1.15rem`) and shadows carry the paper's own hue —
a neutral-grey shadow on cream reads as dirt. The body carries a fine SVG grain so
the cream is a wall rather than a fill.

The archive's button comes back whole: a pear slab with a hard bottom edge that
compresses on press. It was the one piece of the old page that was pure personality,
and a flat rectangle in its place was most of what made the dark builds feel cold.

## Color — the dark ground (builds 01–06, 08)

Retained for the review record. Strategy: **Restrained** for builds 01–04 (graphite ground, one accent doing the
explaining). **Committed** for build 05, where one warm field owns a whole region.

| Role | Token | Use |
|---|---|---|
| Ground | `--color-void` / `--color-paper` | Page and raised planes |
| Ink | `--color-ink` / `--color-ink-soft` | Headlines, body |
| Quiet | `--color-muted` / `--color-faint` | Labels, captions, metadata |
| Rules | `--color-rule` / `--color-rule-strong` | Hairlines, frames, gutters |
| System | `--color-cobalt` | Structure, links, diagrams, trust |
| Signal | `--color-ember` | Live state, the single warm mark |
| Activation | `--color-acid` | Reserved: one per page, the thing to click |

Accent footprint stays scarce in 01–04: cobalt for the system, one of ember or acid
per page for the live signal. Never both at full strength in the same viewport.
Build 05 deliberately breaks the scarcity rule for one drenched region — that is the
argument it exists to make.

Per build: 01 cobalt + acid · 02 cobalt only · 03 cobalt + ember · 04 cobalt + ember ·
05 ember field + graphite.

### Contrast floor (established by the build)

`tokens.css` belongs to the direction board and is left as authored. Its two quiet
greys measure 3.0–3.1:1 on the graphite ground — below the 4.5:1 body floor — and
both are used here for 11px mono labels and captions. `versions/common.css` raises
them for the builds only:

| Token | Board value | Build value | On graphite |
|---|---|---|---|
| `--color-muted` | `oklch(64% 0.014 258)` | `oklch(74% 0.016 258)` | 8.8:1 |
| `--color-faint` | `oklch(48% 0.014 258)` | `oklch(62% 0.016 258)` | 5.6:1 |

Build 05's warm ink is `--ember-ink oklch(22% 0.055 55)` (6.3:1) and
`--ember-ink-2 oklch(29% 0.055 55)` (5.2:1) on the ember field. The softer 34%
reads better and fails at 4.29:1, so it is not used.

## Type

Settled at the rail on 2026-07-26. The board's faces were the starting point, not
the destination.

- **Display:** Gloock, roman only. A high-contrast didone that is the *pause*, not
  the voice — one or two moments per page, at real size. (Was Instrument Serif.)
- **Body & UI:** Figtree. Large x-height, which is what lets the scale come down to
  86% without the page turning grey. (Was Geist.)
- **Labels & data:** Geist Mono. Earned only for measurement, coordinates, figure
  numbers, timecodes, and status — never as a costume for "technical."

Scale at 86%, headlines at 107%, line-height 1.4, measure 71ch. Display ceiling
6rem outside the hero — the sign-off is the tallest thing on the page at 5.564rem.

**One open question.** `--text-xs` lands at 9.4px and carries the mono labels: FIG
stamps, the telemetry strip, table column heads, the footer. It is legible on a
desktop display and it is small. If any of it turns out to be doing real work rather
than setting a tone, raise that one step to about 0.66rem and leave the rest of the
scale alone.

## Motion

One authored moment per page, orchestrated — not an entrance animation bolted to
every section. Slow light travel, measured reveals, small changes in depth. Content
is visible by default; reveals add, never gate. Exponential ease-out
(`--ease-out`). No bounce, no spring, no spectacle without meaning.
`prefers-reduced-motion: reduce` drops every build to static, with all content shown.

`common.css` supplies only the arming (`.js [data-reveal]`) and the resting state.
It defines no appearance, because one identical entrance across five builds is the
bolted-on pattern this rule exists to prevent. Each build authors arrival from its
own material:

| Build | Signature moment | Arrival |
|---|---|---|
| 01 Observatory | Light travels the chamber hairline; the object turns | Opacity only — nothing moves in a vacuum |
| 02 Specimen | The index rail tracks the section being read | Blur resolving — a plate developing, no sliding |
| 03 Topo | The route line draws with scroll; a marker rides it | Rise from below; the station marker sets a beat late |
| 04 Broadcast | The key light follows the pointer across the stage | Pushed in from depth and pulled into focus |
| 05 Ember | The header takes the temperature of the section behind it | Exposure resolving out of the grain |
| 06 Console | Key light plus a rail that tracks the section | Sheet develops, then its panels rise from depth |
| 07 Telemetry | Sun tracking the pointer across a cream wall; annotated hero rig | Rig lands, then the instruments come up on it |
| 08 Contact Sheet | Pulling a frame onto the light table | Sheet laid down; frame changes read as a cut, not a crossfade |

## Structure rules

- Hairlines and framing carry the grid. Heavy cards do not.
- More space above a heading than below it.
- Every media well is a real aspect-ratio box with an authored placeholder that
  states what belongs there — never a gray rectangle with no instruction.
- Section eyebrows are not automatic. Each build picks one labeling grammar and
  keeps it; a tracked kicker over every section is grammar nobody chose.
- The four social numbers are proof, not a hero-metric strip. Each build presents
  them in its own vocabulary (readout, table, elevation marks, channel meters,
  handwritten ledger) rather than as four big-number cards.

## The builds

All builds carry identical product truth and identical content. They differ in
**structure**, which is what is being reviewed.

### Round one — from the direction board

| # | Build | Core move | References |
|---|---|---|---|
| 01 | Observatory | One sculptural object in a black field; content descends as chambers | 10, 04 |
| 02 | Specimen | Technical field guide; fine-line diagrams, figure numbers, data table | 09, 05 |
| 03 | Topo | The page as a climbing topo; contour terrain and a drawn route line | 03, 01, 08 |
| 04 | Broadcast | Product theatre; tilted media panels on a lit stage, control-room chrome | 02, 06 |
| 05 | Ember | The human counterweight; grain, halftone, one drenched warm room | 07 |

### Round two — Specimen × Broadcast

Selected after review: 02's structure and 04's components. The three crosses differ
in which parent leads, not in how much of each is present.

| # | Build | Lead | The cross |
|---|---|---|---|
| 06 | Console | Specimen | Indexed sheet in Broadcast's materials; patch-bay rail, lit panels, reel pulled into the first viewport |
| 07 | Telemetry | Broadcast | **Selected.** Lit stage with the teardown drawn over it; leader lines and callout stamps annotate the reel itself. Rebuilt on the warm ground: the key light becomes daylight on a cream wall, the glowing plates become objects casting shadows, and the panels read as bolted to the wall rather than floating in a void. Structure unchanged. |
| 08 | Contact Sheet | Neither | Synthesis via a third form both share: numbered cells on one sheet, the pulled frame lifting onto a lit table |

Build 08 is the only one whose first viewport depends on an interaction. Its
selection model — pull a frame, it lands on the table — is the fusion itself, not a
decoration on top of one.

**Console furniture** (rail, channel labels, live dot, running clock, FIG stamps) is
shared across 06–08 and reads as one family. The ember signal marks live state and
sign-off in all three; cobalt carries structure, selection, and diagram ink.

## Placeholders (user must supply)

Showreel, 4 vertical climbing videos, 2 animation clips, CruxCoach desktop + mobile
screenshots, portrait, résumé PDF, real social handle URL. Every one is marked in
place in all eight builds.

Build 07 carries one real image (`assets/hero/hold-01.*`, see
[HERO-IMAGE.md](HERO-IMAGE.md)) as the background of its first viewport. It is not in
a well: putting a photograph inside the reel box would imply a showreel that does not
exist, so the well kept its placeholder and the picture became the room.

## The tweaks rail (`tweaks.css` + `tweaks.js`)

A decision instrument attached to build 07 — face, size, rhythm, colour, material —
so the remaining calls get made by looking rather than by imagining. The review
console has a **Tweaks** button that opens it across the frame boundary; the rail
itself lives in the build, so it works standalone too. Delete its two tags to ship.

Two rules make it trustworthy:

- **Accents are tuned by hue, never by lightness.** Each accent's oklch L and C are
  pinned to the values measured against the cream, and every deepened twin derives at
  its own pinned L. Turning a hue dial cannot quietly drop you below the contrast
  floor, because the dial does not touch the axis contrast lives on.
- **Nothing is trusted anyway.** The panel rasterises each colour and computes real
  WCAG ratios for seven pairings, live. Push the paper and ink dials together and six
  of them go red before you have committed to anything.

Every control writes into one generated `<style>` block of literal values, and that
block is exactly what **Copy CSS** hands over — so what is tuned is what gets pasted
into `warm.css`, with no translation step where a decision can be lost.

`DEFAULTS` in `tweaks.js` holds the shipped design, so **Reset** returns to what
`warm.css` actually contains rather than to an abandoned draft. Change the two
together or the rail will quietly disagree with the page it is attached to.

### Colours are mixed, never restated

Any surface that wants the paper colour at partial opacity uses
`color-mix(in oklch, var(--color-paper) N%, transparent)` rather than a literal.
This is not style preference: the first warm pass left a dozen hardcoded copies of
`oklch(97% 0.012 95 / …)` across the HUD, callouts, FIG stamps and the plate veil,
and the moment paper moved to ivory every one of them became a stale, colder cream
sitting on top of the new ground. Mixed values cannot drift.

Headline sizes are `clamp()`s rather than tokens, so they get their own dial and
their own emitted rules; otherwise "text size" would silently mean "text size except
the big ones". That dial caps at 115%, which puts the sign-off at 5.98rem — just
inside the 6rem display ceiling below. The tool enforces the system's own rule.

## Never

- Set pear or coral at full chroma as type. They are surfaces; use the deep twins.
- Use a cool navy ink on the cream. It undoes the warmth in one declaration.
- Invent clients, testimonials, awards, or metrics beyond the four supplied numbers.
- Gradient text, decorative glass, purple-to-cyan washes, glowing edges as ambience.
- Italic Instrument Serif (roman only, per the direction board).
