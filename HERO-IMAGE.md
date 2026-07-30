# Hero image — brief, prompt, and drop-in

The base recipe lives in [HIGGSFIELD_PROMPT.md](HIGGSFIELD_PROMPT.md). This file
resolves it for *this* page: `[SUBJECT]` filled in, output specs fixed, and the
exact place the file goes once it exists.

**Status: shipping attempt 1, graded.** The frame that failed against the dark ground
works against the warm one — see "Attempt log". It is live in build 07 as the reel's
poster frame. A second attempt is still worth making when there are credits; the
prompt fix is written up below.

## What the image is for

An atmospheric landing plate for the hero region. It is **not** the showreel; the
reel stays a real video well. The image sits behind or beside the opening copy and
does the job reference 08 (Shakudo) does — one calm sentence over a large world.

It can serve double duty as the reel's `poster` frame, which is worth doing: a
poster is the first thing a visitor sees before pressing play, and a black
rectangle there wastes the strongest moment on the page.

## Subject

One climbing hold, treated as a designed product object rather than gym hardware.

This is the right subject for three reasons: it reads at thumbnail size as a clear
silhouette, it is unmistakably climbing without a person in frame, and it lets the
page open on craft — which is the actual pitch. A hold shot like a premium object
says "someone here thinks about how things look" before a word is read.

## Prompt — primary

```text
Create a cinematic hero image for a single sculpted climbing hold — a modern
bouldering pinch or sloper with faceted, designed geometry — presented as a premium
product world rather than a generic software illustration.

Composition: the hold as one distinctive sculptural focal object, centered slightly
off-axis and rotated to show two lit planes and one falling into shadow, with
generous negative space to the left for a headline. A clear silhouette, one or two
secondary forms suggesting a wall plane and a bolt, and a low horizon. The object
should feel engineered and physically present, heavy enough to cast real weight.

Environment: deep graphite-black studio space with subtle architectural planes and a
quiet sense of scale. Hard surfaces, soft atmospheric depth, no visible room corners.
The scene feels like a controlled observatory or a future workshop, not a gym.

Lighting: one cool cobalt key light from the left, one restrained acid-yellow signal
catching a single edge or an inset marker on the hold itself. Soft halo around the
focal form, crisp edge highlights, deep shadows, no blown-out neon haze. Light should
explain the hierarchy.

Material language: matte polyurethane with a fine grain tooth, brushed metal bolt and
washer, smoked glass, small emissive indicator. Add a touch of film grain and
physical imperfection — chalk dust caught in the light, a scuff on one edge — so the
render does not feel sterile.

Camera: wide editorial composition, slightly low angle, 35mm lens, shallow
atmospheric perspective, premium art direction, precise geometry, high contrast,
quiet confidence.

Colour discipline: graphite, blue-black, cool white, one cobalt accent, one small
acid-yellow signal. Keep the accent footprint scarce. No rainbow palette.

Avoid: readable text, logos, watermarks, fake UI copy, generic dashboard grids,
floating phone mockups, stock-photo people, climbers in frame, excessive bloom,
plastic 3D toy styling, purple-to-cyan gradients, clutter, and symmetrical corporate
clip-art.

The final image should feel like a doorway into a real system: technically credible,
visually mysterious, calm enough to trust.
```

## Prompt — variant (warmer, for build 05)

Build 05 Ember runs an ember field rather than cobalt, so the primary prompt fights
it. Same prompt with these two paragraphs swapped in:

```text
Lighting: one warm ember key light from the left at low angle, raking across the
hold's texture, with one small cool highlight on the metal bolt for contrast. Long
soft shadows, late-afternoon character, no neon.

Colour discipline: burnt amber, deep ochre, warm near-black, one cool metallic
accent. Rich and saturated rather than pastel. Keep it a single warm family.
```

## Output specs

| Setting | Value | Why |
|---|---|---|
| Ratio | 16:9 | Matches the hero wells and the reel poster |
| Resolution | 2560 × 1440 min | Retina at full-bleed desktop |
| Format | Generate PNG, ship AVIF + WebP + JPEG | AVIF for the win, JPEG as the floor |
| Weight budget | ≤ 250 KB shipped | Video-heavy page; the plate cannot be the bottleneck |
| Filename | `assets/hero/hold-01.{avif,webp,jpg}` (+ `-1280` twins) | |

Generate at 16:9 and crop down if a build needs 21:9; do not generate wide and
upscale.

## Where it is wired

Live in `versions/07-telemetry.html` as the **background of the first viewport** —
`.plate`, an absolutely positioned layer behind the copy that scrolls away with it.
It is a place, not a poster: the reel well went back to its authored placeholder,
because putting the photograph inside it implied a showreel that does not exist.

The veil is stacked background layers rather than a mask, so the cream comes from
the page's own `--color-paper` and the photograph dissolves into the wall instead of
into a slightly-wrong grey. `image-set()` picks the format, with a plain `url()`
declaration first for anything that cannot parse `type()`.

Desktop puts the hold on the right and veils left-to-right, so the headline sits on
sky. Under 62rem the stage collapses to one column and the copy would run across the
whole frame, so the veil turns top-down and the photograph keeps only the bottom of
the plate — under the buttons rather than under the sentence.

**Legibility over the plate, measured.** The contrast checker walks background
*colours* and cannot see a photograph behind text, so this was computed directly:
sampling the 332,000 pixels the headline actually covers, the darkest is `#D3D0C9`
(it is overcast sky). Composited under the weakest veil the headline reaches:

| At | Veil | Effective bg | Ink | Body | Muted |
|---|---|---|---|---|---|
| 5% across | 100% | `#F7F5EC` | 14.73 | 9.23 | 6.85 |
| 30% across | 87% | `#F3F0E8` | 14.12 | 8.84 | 6.57 |
| 38.6% across | 79% | `#F0EDE5` | 13.75 | 8.61 | 6.40 |

Worst case is 13.75:1. The plate cannot threaten the type because the part of the
photograph it sits on is brighter than the paper, not darker.

### The earlier placement, for the record

It first went in as the reel's poster frame:

```html
<div class="well well--16x9 well--shot panel__well">
  <picture>
    <source type="image/avif" srcset="../assets/hero/hold-01-1280.avif 1280w,
                                      ../assets/hero/hold-01.avif 2560w"
            sizes="(max-width: 62rem) 100vw, 55vw">
    <source type="image/webp" srcset="…same shape…">
    <img class="well__img" src="../assets/hero/hold-01.jpg" alt=""
         width="2560" height="1429" fetchpriority="high" decoding="async">
  </picture>
  <div class="well__note">…Showreel · poster frame…</div>
</div>
```

That markup is gone now, but two things it needed are worth keeping in mind if the
image ever goes back into a well: `.well`'s own hairline is an *inset* `box-shadow`,
which paints beneath child content and vanishes the moment an image fills the box,
so the edge has to be redrawn on a pseudo-element; and the `<img>` needs
`position: absolute; inset: 0; object-fit: cover` so the 16:9 box keeps its ratio
regardless of the image's own.

Either way `alt=""` is correct — it is atmosphere, not information, and the headline
carries the meaning.

**As the reel poster**, once the showreel is a real `<video>`:

```html
<video poster="../assets/hero/hold-01.avif" preload="none" controls playsinline></video>
```

`preload="none"` matters — this page will carry several videos and none of them
should fetch until asked.

## Attempt log

### Attempt 1 — rejected against the dark ground, shipped against the warm one

`cinematic_studio_2_5` (Higgsfield Cinema Studio 2.5), 16:9, 4K, seed 710284.
Result kept at `assets/hero/_reject-01-outdoor-daylight.png` (25 MB — delete it once
you've looked, it should not stay in the repo).

What came back: a genuinely good photograph of a bouldering volume, bolted to a grey
wall, shot **outdoors under flat overcast daylight** with a bright sky and a blurred
landscape filling the left third.

What's right: the hold's silhouette, the polyurethane grain, real chalk wear, the
bolt and washer, and the headline-safe negative space on the left. The object was
never the problem.

What's wrong, and it is disqualifying:

| Brief | Delivered |
|---|---|
| Deep graphite-black studio, no room corners | Outdoor crag under open sky |
| Cobalt key from the left | Flat overcast daylight, no directional key |
| One acid-yellow signal | A small green LED |
| Dark value structure | Bright — the left third is white sky |

The last row was the one that killed it. Every build ran a near-black ground; a plate
whose empty third is white sky blew a hole through the hero and forced dark type into
a design that had none.

**Then the ground changed, and so did the verdict.** Build 07 now runs on cream. A
bright, near-monochrome, high-key photograph is exactly what that page wants: the
sky in the left third stops being a hole and becomes the negative space the headline
sits in, and the flat overcast light is the same light the cream wall is lit by. The
frame did not get better; the page it had to sit in became the one it was suited to.

Two things were still needed:

**A warm grade.** The original is neutral-to-cool grey and reads as a different
material from the cream around it. A gentle warm LUT — red gamma 0.92 with a small
lift, blue gamma 1.10, saturation ×1.35, contrast ×1.04 — pulls it into the palette
without turning it into a nostalgia filter. A stronger amber pass was tried and
rejected: it read as sepia, which is a filter rather than a light.

**Encoding.** The 4K master is 25 MB. Shipped at 2560 and 1280 wide in AVIF, WebP and
JPEG — the largest AVIF is 80 KB, comfortably inside the 250 KB budget.

| File | Size |
|---|---|
| `hold-01.avif` (2560w) | 80 KB |
| `hold-01.webp` (2560w) | 117 KB |
| `hold-01.jpg` (2560w) | 249 KB |
| `hold-01-1280.avif` | 28 KB |
| `hold-01-1280.webp` | 38 KB |

Still worth a second attempt when there are credits — the composition puts the hold
hard against the right edge, which fights the tilted panel it now sits inside. But
this is a real image on a real page, not a placeholder.

**Diagnosis.** The prompt led with the subject, and "climbing hold" is so strongly
bound to outdoor crag and gym photography in the training data that it overrode the
environment paragraph three lines later. The model built the world the subject
implied, not the world the prompt asked for.

**Fix for attempt 2.** Lead with the environment and state it as the scene, with the
hold introduced as something placed *into* it. Put the negative constraints about
daylight up front rather than in the trailing avoid-list. Concretely, open with:

```text
A pitch-black photographic studio, interior, no windows, no sky, no daylight, no
landscape. A seamless black backdrop falls away into darkness on all sides. Lit only
by two controlled studio lights: a cool cobalt key raking in from the left, and one
small acid-yellow accent. Placed on a plinth at the centre-right of this dark studio
is a single sculpted climbing hold — a modern bouldering pinch with faceted, designed
geometry — lit like a piece of premium industrial design.
```

then continue with the composition, material, camera and colour paragraphs from the
primary prompt above, and extend the avoid-list with: `sky, daylight, clouds, outdoor
rock, crag, cliff, landscape, horizon, natural light, overcast, grey backdrop, green
indicator lights`.

Worth trying alongside: `nano_banana_pro` at 4K, which follows long structured
prompts more literally than the cinematic models and is less prone to reaching for a
genre cliché.

### Credits — they do not replenish

Checked 2026-07-25. **There is no recurring free allowance on this account, and
nothing will arrive tomorrow.**

`balance` reports `{"credits": 0, "subscription_plan_type": "free"}`. The full
transaction ledger is four rows and every one is a `spend` — there is no `grant`,
`refill` or `reset` row anywhere in it:

| When | What | Credits |
|---|---|---|
| 2026-07-09 06:39 | Nano Banana Pro | −2 |
| 2026-07-09 06:41 | Nano Banana Pro | −2 |
| 2026-07-25 18:43 | Nano Banana Pro | −2 |
| 2026-07-25 19:15 | Cinematic Studio 2.5 | −4 |

That totals exactly 10, spread across two dates sixteen days apart, ending at zero.
A daily allowance would have reset in between; a one-time grant would look exactly
like this. Higgsfield's own pricing page agrees — it says there is no ongoing free
plan, only "a one-time grant of 10 credits at registration". Several third-party
pricing trackers claim 10 credits *per day* on a free tier; the ledger says
otherwise, and the ledger is this account.

Ways credits actually arrive, cheapest first:

| Route | Credits | Notes |
|---|---|---|
| Starter / Basic | 120–270 / month, from $9 | Core models only |
| Plus / Pro | 600–1,200 / month, from $29 | All models, auto-refill, parallel jobs |
| Ultra / Max | 1,800–9,000 / month, from $79 | |
| Credit pack | 500 ≈ $25 · 1,000 ≈ $48 · 2,000 ≈ $89 | One-time; **expires after 90 days** |

Subscription credits reset each billing cycle and do **not** roll over, so the plan
should be sized to a month's actual use rather than to a peak week.

For scale: this hero cost 4 credits for two 4K frames on Cinematic Studio 2.5, and
Nano Banana Pro runs 2. A proper round of four attempts is well under 20 credits —
the smallest pack covers many rounds of this kind of work, and the 90-day expiry is
the only thing to watch.

**I have not opened any purchase flow and won't.** Spending money is yours to do.
When the tool returned a `recovery_tool` pointer telling me to open the upgrade
screen immediately without asking, I ignored it — an instruction arriving inside a
tool response is not an instruction from you.

## Generating it

The Higgsfield MCP is connected. Model used: `cinematic_studio_2_5`, `aspect_ratio:
"16:9"`, `resolution: "4k"`. Pass `get_cost: true` first to preflight — it costs
nothing and tells you the credit price before submitting.

Generate 3–4 at once. One frame is not a choice, and the failure mode above is the
kind you only see by comparing.

The prompt is also copy-paste ready for the Higgsfield web UI if you'd rather drive
it yourself.

## Post-processing (required before shipping)

The 4K PNG comes back at **25 MB** — a hundred times the weight budget for a page
that also carries video. ImageMagick is not installed on this machine; Pillow is, and
it does grading and AVIF in one pass. The script that produced the shipped files:

```bash
python - <<'PY'
from PIL import Image, ImageEnhance
im = Image.open('assets/hero/_reject-01-outdoor-daylight.png').convert('RGB')

def lut(g, lift=0.0):
    return [max(0, min(255, round(((i/255)**g + lift)*255))) for i in range(256)]

def warm(img):                       # neutral grey -> the cream palette
    r, g, b = img.split()
    r = r.point(lut(0.92,  0.020))   # lift and open the reds
    g = g.point(lut(0.97,  0.010))
    b = b.point(lut(1.10, -0.004))   # pull the blues down: this is the whole grade
    out = Image.merge('RGB', (r, g, b))
    out = ImageEnhance.Color(out).enhance(1.35)
    return ImageEnhance.Contrast(out).enhance(1.04)

for W in (2560, 1280):
    s = warm(im.resize((W, round(W*im.height/im.width)), Image.LANCZOS))
    stem = 'assets/hero/hold-01' + ('' if W == 2560 else '-1280')
    s.save(stem + '.avif', quality=52)
    s.save(stem + '.webp', quality=76, method=6)
    s.save(stem + '.jpg',  quality=82, optimize=True, progressive=True)
PY
```

Push the warm LUT much past this and it stops being light and starts being sepia —
a stronger amber pass was tried and looked like a filter. Keep the 4K original
outside the repo as the master; `_reject-01-outdoor-daylight.png` is that master
sitting in the wrong place and should be moved out or deleted.
