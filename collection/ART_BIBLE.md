# The Curious Minds — art bible

The visual rules for every character and plate in this collection. Each piece should look as if it came from the same
vintage illustrated science encyclopedia of the 1950s–1970s: hand-painted gouache fills, delicate ink outlines, warm
aged paper, muted botanical greens, ochre, burgundy and deep navy, fine hatching and careful pencil-like detail. The
tone is curious, educational, nostalgic and timeless — never glossy, never modern flat-vector minimalism.

All art is generated from `art-src/` by `node scripts/build-art.mjs`, so most of these rules already live in code
(`art-src/lib.mjs`). This page explains *why* they exist, so new work keeps to them.

![Key art](key-art.png)

## The world

**The Curious Minds** is a timeless illustrated encyclopedia of discovery, and each tutor is a real historical
scientist drawn as a warm, storybook character. Every tutor lives in one **plate** of the encyclopedia — a room, a
garden or a rooftop — and each plate has its own light.

| Tutor | Character | Prefix | Body colour | Location | Light |
| --- | --- | --- | --- | --- | --- |
| Albert | woolly white hair halo, big walrus moustache, burgundy cardigan, navy trousers, wooden pipe | `ae-` | burgundy | the **Study**: chalkboard with E=mc², evening window, pendulum clock, book stacks, oil lamp | warm lamp-glow inside, cool navy night outside |
| Marie | dark hair, calm face, navy dress, white collar | `mc-` | navy | the **Laboratory**: flasks, electrometer, shelves, faint green glow | cool daylight from a tall window |
| Isaac | long wavy hair, ochre/brown period coat, cravat | `in-` | ochre | the **Orchard**: apple tree, prism rainbow on a wall, reflecting telescope | bright day |
| Charles | bald crown, long white beard, green Victorian coat | `cd-` | green | the **Greenhouse**: ferns, specimen box, finches | soft morning light through glass |
| Galileo | reddish-grey beard, cap, burgundy-ochre Renaissance robe | `gg-` | burgundy-ochre | the **Rooftop Observatory**: deep night, moon, Jupiter and four moons, armillary sphere | deep night |

Each tutor also owns a prop and a thought icon: Albert a pipe and the light cone / E=mc²; Marie a glowing green vial
and an atom; Isaac an apple / prism and an apple with an orbit; Charles a magnifying glass and a finch / tree of life;
Galileo a brass telescope and Jupiter with its four moons.

## Originality and respect

- These are **real people, respectfully imagined**. Keep each figure recognisable through the features in the table
  above, but storybook-stylised. Do not invent scandalous, cruel or mocking claims; the curiosity, patience and care
  that made their work possible is the point.
- Every drawing is original. Do not reproduce, trace or "nod to" existing cartoon characters, studio mascots or
  franchise designs, or recognisable scenes, including famous silhouettes and feature combinations from vintage
  cartoons, films or toy lines.
- Period vocabulary is shared heritage and fine to use: gouache, ink hatching, brass instruments, glass flasks,
  chalkboards, architectural plates, encyclopedia figure labels ("Fig. 1"), botanical specimen drawings. What must
  stay original is the *specific* character: silhouette, colours, props and personality.
- Avoid modern clichés: no neon, no chrome sci-fi, no photographic realism, no emoji faces, no dark edgy brooding.
- No real logos, brands or trademarked lettering. Lettering uses the serif stack in `FONT`
  (`Georgia, 'Times New Roman', serif`).

## Palette

Use these tokens (from `C` in `art-src/lib.mjs`) before inventing new colours. New colours should sit in between two
tokens.

| Role | Token | Hex |
| --- | --- | --- |
| Aged plate paper | `paper`, `paperShade`, `paperDeep` | `#F2E6CC`, `#E4D2AE`, `#CDB488` |
| Warm ink: outlines, pupils, lettering (never pure black) | `ink`, `inkSoft` | `#2B2420`, `#5A4A3E` |
| Deep navy: night skies, coats, deep shadows | `navy`, `navyDeep`, `navyLight` | `#1F3350`, `#132139`, `#3B5578` |
| Botanical greens | `green`, `greenDark`, `greenLight` | `#6F8A5B`, `#4A6141`, `#9DB07F` |
| Ochre: brass, warm light, ochre cloth | `ochre`, `ochreDeep`, `ochreLight` | `#C8963E`, `#A2732A`, `#E3BC72` |
| Burgundy: fabric, books, accents | `burgundy`, `burgundyDark`, `burgundyLight` | `#7E2E35`, `#5A1F26`, `#A9525A` |
| Skin | `skin`, `skinShade`, `rose` (cheeks) | `#E8C29A`, `#C99A72`, `#D29A82` |
| Cream: highlights, white hair, chalk-dust whites | `cream`, `chalk` | `#FBF5E6`, `#EFE9D6` |
| Material accents | `board` (chalkboard), `wood`, `woodDark`, `glass`, `glowGreen` | `#33453B`, `#A97C3F`, `#7A5729`, `#B7CDBE`, `#9DC46B` |
| Mouth parts | `mouth`, `tongue` | `#4A1E1F`, `#B8585A` |

Each tutor owns one body colour (see the table) and wears at least two of the others, so the five read as a set when
they stand together.

## Texture: gouache, ink and paper — with patterns only

The sanitizer strips SVG filters, so **never use `<filter>`, `feTurbulence`, `feDisplacementMap` or similar**. All
texture is built from shapes, patterns and layered fills:

- **Gouache edge wobble:** pass large painted outlines through `wobble(d, seed, amp)` (from `lib.mjs`) so edges are
  never ruler-straight. Small mechanical details (clock hands, compasses) may stay precise.
- **Layered translucent fills:** two or three tonal steps per object (base, shade, highlight) rather than smooth
  rendering; small shapes at low opacity are welcome.
- **Ink hatching for shadow:** diagonal line patterns (`hatch`, `hatch-dense`, `hatch-cross` in `sceneDefs`, or a
  per-character pattern such as `ae-hatch`) laid over a clipped shadow side. Widths 0.5–0.9, opacity ~0.3–0.5.
- **Stipple:** dot patterns (`stipple`, `stipple-fine`) for printed soft fades — `halftoneFade()` stacks three bands
  of growing density.
- **Paper grain and foxing:** `printOverlay()` adds a seeded grain pattern, faint ochre/burgundy foxing blotches, an
  aged-paper vignette and a thin ink trim rule. Scenes and the key art end with it; characters stay transparent.
- **Line work:** ink outlines `stroke="#2B2420"`, width 1.2–2.5, `stroke-linecap="round" stroke-linejoin="round"`.
  Most shapes get theirs from `ink()`; lines use `L()`. Keep them slightly irregular in weight by hand rather than
  mechanically uniform.

## Characters (`character.svg`, 200×200)

**Construction**

- **Silhouette first.** Each member must read from the outline alone: the white hair halo, pipe and cardigan of
  Albert; Marie's dress and determined posture; Isaac's long hair and period coat; Charles's bald crown and white
  beard; Galileo's cap, beard and robe. Slightly enlarged storybook head, recognisable historical features.
- **Full figure, feet on y≈191**, centred on x=100, with a soft ink ground shadow (`ellipse` at y≈193, opacity ~0.2).
  The app draws the character over the lower middle of the scene, so every member stands on the same baseline.
- **Ink outlines on everything:** `ink([P(...), E(...)])` gives a gouache fill with an ink stroke; `flat()` is for
  un-outlined overlays, pattern fills or soft shadows; `limb()` draws a round-capped sleeve/skin stroke with an ink
  edge; `mitt()` draws a hand (`fist`, `open`, `point`, `cup`); `placed()` places a group of shapes around a local
  origin.
- **Shading:** flat gouache fills plus ink hatch/stipple inside a `clipPath` on the shadow side, and a pale highlight
  stroke on the light side. No glossy gradients on bodies.
- **The club badge:** every member wears `clubBadge()`, a small ochre medal with a cream sparkle and two green laurel
  sprigs, on the chest or lapel.
- **Ids are prefixed** per character (`ae-`, `mc-`, `in-`, `cd-`, `gg-`) because the key art inlines all five in one
  document. Prefix any `<clipPath>`, `<pattern>`, `<radialGradient>` and extra keyframe names too.
- **Proportions and canvas:** `viewBox="0 0 200 200"`, character within x≈34–166 and y≈6–196 so nothing is cut off.

**Face and animation contract**

- **Eyes:** `eye()` draws a cream socket with a thin ink outline, an ink pupil group (`.pupil`) and a highlight. The
  shared CSS blinks every `.eye`, moves pupils up and to the side while thinking and to the side while listening. Eye
  count is a design choice; give extra eyes the `side` `c` so they blink with a small delay.
- **Brows:** `.brow-l` / `.brow-r` lift while talking, knit while thinking and one rises while listening. Use `brow()`
  or a custom ink-outlined brow that keeps those class names.
- **Mouth frames:** `mouthFrames()` draws all four `data-mouth-frame` groups in the house D-shape (flat upper lip,
  round lower lip) with an ink outline, so every member talks with the same rhythm. Scale it with `w`; frame 3 is
  about `1.5 × w` deep, so leave clear chin room under the mouth.
  - `0`: closed smile with upturned corners (also the resting face);
  - `1`: small open D, a hint of tongue;
  - `2`: medium open D, upper teeth and tongue;
  - `3`: wide open D, upper teeth and tongue.
- **States** (`data-when`). Each one changes the free arm's pose, so the state reads even at thumbnail size:
  - `idle`: the prop (pipe, vial, apple, magnifying glass, telescope) in one hand, the other hand resting at the side;
  - `talking`: the free arm raised in an open-handed wave that sways from the shoulder (class `arm-wave`), and the
    body bounces;
  - `thinking`: a pointing finger at the chin or temple, plus the **thought medallion** (`thoughtOrb()`): a cream
    medallion with a double ink rule and a beaded ochre rim holding the member's own icon;
  - `listening`: a cupped hand beside the head, ink **sound-lines** (`signalWaves()`, an ochre middle line between two
    ink ones), a slight head tilt, and `.tip-glow` highlights that brighten if the design has one.
- **Arm layering:** the arm that holds the prop is in the base art. The free arm is redrawn inside each `data-when`
  group.
- **Never put an animated class on an element that also has a `transform` attribute.** A CSS transform replaces the
  attribute. Wrap the element in a positioned `<g transform>` and animate the inner `<g>`.
- **CSS:** every character ends with `characterCss(extra)`, which carries the shared state rules, blink/breathe
  keyframes, `:host([data-reduced])` stop and reduced-motion wrapping. Put your own animations inside
  `@media (prefers-reduced-motion: no-preference)` in `extra`, with prefixed keyframe names.

## Locations (`scene.svg`, 400×300)

**Composition**

- **Stage-safe zone:** the app places the character in roughly `x 108–292, y 104–288`. Keep that area quiet: a rug, a
  bench, a path, a clear floor. Put interest on the thirds and the edges.
- **Floor at y≈182–210**, so the character stands *on* something (boards, grass, tile, roof parapet).
- **Layer order:** sky or wall → window or view → architecture → floor → rug → side props → print overlay.
- **One big shape per scene** frames the stage from behind: an arched window, a tree canopy, a glasshouse roof, the
  night sky behind a parapet.
- **Encyclopedia touch:** chalked figures, specimen labels, small serif captions such as `Fig. 1`, plate-like
  ornaments, an instrument in brass and wood.

**Printing and lighting**

- **Printed look:** flat gouache fills and simple two- or three-stop gradients for walls and skies only; hatch and
  stipple overlay shapes for shadow and fade; ink-outlined props via `ink()`; `stars()` for night sparkles; seeded
  wobble and grain for the hand-made surface.
- **Print finish:** end every scene with `printOverlay(W, H)`: foxing, grain, aged vignette and a thin ink trim rule.
  Patterns and shapes only — no SVG filters.
- **Light:** one dominant source per plate and one warm glow accent (`url(#glow)`, `url(#glowCream)` or
  `url(#glowGreen)`). Keep one key per tutor: warm interior evening (Study), cool daylight lab (Laboratory), bright
  day (Orchard), soft morning (Greenhouse), deep night (Rooftop Observatory). No two plates share a lighting key.
- **No characters in a plate:** a scene never shows a character or a face; the tutor is added by the app over the
  stage-safe zone.

**Motion and size**

- **Motion:** slow and ambient, driven by `sceneCss()` classes: twinkling stars (`.star`), blinking lamps
  (`.blink-a/b/c`), bobbing objects (`.bob-a/b`), swaying foliage (`.sway`), pulsing glow (`.pulse`), a flickering
  flame (`.flicker`), a swinging clock pendulum (`.pendulum`), drifting dust (`.mote`) and steam. Nothing should pull
  the eye from the tutor. Reduced motion stops it all.
- **Size budget:** under 100 KB per scene SVG (the limit is 512 KB). Raster exports are 1600×1200 PNG and WebP in
  `exports/scenes/`.

## `art-src/lib.mjs` — helper API

| Helper | Purpose |
| --- | --- |
| `C` | Palette tokens (see above). |
| `FONT` | Serif font stack for all lettering. |
| `rng(seed)`, `r1(n)` | Deterministic PRNG and 1-decimal rounding. |
| `svgDoc(viewBox, body)`, `tidy(svg)` | Wrap tidy SVG markup; compact whitespace. |
| `wobble(d, seed, amp)` | Hand-drawn wobble for absolute path data (first point fixed; returns relative paths unchanged). |
| `oval(cx, cy, rx, ry, seed, { amp, n })` | Organic hand-painted oval path (soft blob). |
| `leaf(cx, cy, len, wid, rot, fill, extra)` | Botanical leaf shape descriptor. |
| `P(d, fill, extra)`, `E(cx, cy, rx, ry, fill, extra)`, `O(cx, cy, r, fill, extra)`, `R(x, y, w, h, rx, fill, extra)`, `L(d, color, w, extra)` | Shape descriptors: path, ellipse, circle, rounded rect, round-capped line. |
| `flat(shapes)` | Shapes in their own colours, no outline. |
| `ink(shapes, { w, color, op })` | Shapes with gouache fill and ink outline (house rendering). |
| `placed(shapes, x, y, { rot, s, flip, cls, w, color })` | Place shapes around a local origin; outer group takes `cls`. |
| `limb(d, color, w, { cls, sw })` | Sleeve/skin stroke with ink outline. |
| `mitt(pose, x, y, color, { rot, s, flip, cls, w })` | Hand: `fist`, `open`, `point` or `cup`. |
| `eye(cx, cy, { rx, ry, pupil, look, white, side, cls })` | Storybook eye with `.eye`/`.pupil`. |
| `brow(x1, y1, x2, y2, lift, side, w)` | Ink brow with `.brow`/`.brow-l`/`.brow-r`. |
| `mouthFrames(cx, cy, { w, smile })` | Four `data-mouth-frame` groups in the house D-shape. |
| `starburstPath(cx, cy, r, points, inner, rot)`, `sparklePath(cx, cy, r, waist)` | Ornament paths. |
| `clubBadge(cx, cy, r)` | Ochre laurel-medal pin worn by every tutor. |
| `characterCss(extra)` | Shared character CSS (states, blink, bob, reduced motion). |
| `thoughtOrb(cx, cy, r, from, inner)` | Vintage cream medallion with two trailing dots; caller supplies the icon. |
| `signalWaves(x, y, dir, colors)` | Ink listening sound-lines (three arcs). |
| `sceneDefs(seed)` | Scene `<defs>`: `grain`, `foxing`, `hatch`, `hatch-dense`, `hatch-cross`, `stipple`, `stipple-fine`, `glow`, `glowCream`, `glowGreen`, `vignette`. |
| `halftoneFade(x, y, w, h, dir, op)` | Three bands of growing printed density (stipple → hatch). |
| `printOverlay(w, h)` | Last layer of every scene: foxing, grain, vignette, ink trim rule. |
| `stars(seed, x, y, w, h, n, { color, big })` | Twinkling night sky sparkles and dots. |
| `sceneCss(extra)` | Shared stateless scene CSS (ambient classes, reduced-motion stop). |

## Adding a character or a location

1. Create `art-src/characters/<name>.mjs` and/or `art-src/scenes/<place>.mjs`. Copy the nearest existing file and
   reuse the `lib.mjs` helpers: they carry the house style. Stub modules marked `// STUB — to be replaced` are
   placeholders: replace the whole file with the tutor's final art following this bible.
2. Register it in `art-src/collection.mjs` with a slug and its scene.
3. Build the SVGs and check the manifest:

   ```bash
   node scripts/build-art.mjs
   node scripts/validate.mjs
   ```

4. Export the raster files and look at the model sheet in `collection/exports/sheets/<slug>.png`:

   ```bash
   node scripts/export-art.mjs
   ```

   Check:
   - all four mouth frames read clearly;
   - all four states read clearly;
   - the feet sit on the baseline;
   - nothing is cut off at the edge of the 200×200 box;
   - the character still reads at 40 px;
   - the scene keeps the stage-safe zone quiet and stays under 100 KB.
5. Write the tutor's `sprigo-tutor.json` next to the art and add the folder to `sprigo-tutors.json`.
