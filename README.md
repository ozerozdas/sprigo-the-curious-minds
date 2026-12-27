# Sprigo — The Curious Minds

![The Curious Minds](collection/key-art.png)

An original vintage-encyclopedia universe for [Sprigo](https://github.com/ozerozdas/sprigo), where learning English feels
like opening a favourite illustrated science book from the 1950s–70s. Five tutors — Albert, Marie, Isaac, Charles and
Galileo — each live in a plate of the encyclopedia: the Study, the Laboratory, the Orchard, the Greenhouse and the
Rooftop Observatory. Everything is drawn like a hand-painted gouache plate: delicate ink outlines, warm aged paper,
muted botanical greens, ochre, burgundy and deep navy, fine hatching and paper grain.

These are **format 2 animated SVG tutors**. Every character has four mouth frames and idle, talking, thinking and
listening states. Every scene works on its own as an SVG and is also exported as PNG and WebP.

Licence: [MIT](LICENSE).

## The cast

| | Tutor | In the encyclopedia | Where | Teaches |
| --- | --- | --- | --- | --- |
| ![Albert](collection/exports/sheets/einstein-the-thinker.png) | **Albert**, the woolly-haired professor | the gentle thinker in a burgundy cardigan, pipe in hand | the **Study**: chalkboard with E=mc², evening window, pendulum clock, books and an oil lamp | imagining ("what if", if/would), clocks and time, explaining ideas step by step, why questions |
| ![Marie](collection/exports/sheets/curie-the-explorer.png) | **Marie**, the calm explorer | the determined scientist in a navy dress | the **Laboratory**: cool daylight from a tall window, flasks and shelves, a faint green glow | lab instructions and imperatives, describing materials, a past life story, patience and practice |
| ![Isaac](collection/exports/sheets/newton-the-observer.png) | **Isaac**, the patient observer | the long-haired observer in an ochre period coat | the **Orchard**: apple tree, prism rainbow, reflecting telescope, bright day | cause and effect, everyday physics, why and how questions, light and colour |
| ![Charles](collection/exports/sheets/darwin-the-naturalist.png) | **Charles**, the wandering naturalist | the bald, white-bearded naturalist in a green Victorian coat | the **Greenhouse**: ferns, specimen box, finches, soft morning light | animals and nature vocabulary, describing differences, a travel diary in the past |
| ![Galileo](collection/exports/sheets/galileo-the-stargazer.png) | **Galileo**, the bright-eyed stargazer | the bearded astronomer in a burgundy-ochre robe and cap | the **Rooftop Observatory**: deep night, the moon, Jupiter and its four moons, an armillary sphere | the night sky, comparisons, telling the time and planning, arguing politely |

The scenes, one per tutor:

| Study | Laboratory | Orchard | Greenhouse | Rooftop Observatory |
| --- | --- | --- | --- | --- |
| ![](collection/exports/scenes/einstein-the-thinker.webp) | ![](collection/exports/scenes/curie-the-explorer.webp) | ![](collection/exports/scenes/newton-the-observer.webp) | ![](collection/exports/scenes/darwin-the-naturalist.webp) | ![](collection/exports/scenes/galileo-the-stargazer.webp) |

The visual rules are in the [art bible](collection/ART_BIBLE.md): palette, gouache and hatching, ink outlines,
character construction, mouth-frame and state conventions, scene composition and lighting, and the originality
guardrails.

## Quick start

1. Push this repository to a **public** GitHub repository.
2. Run `node scripts/validate.mjs`, then paste the repository URL into Sprigo under
   **My tutors → Import a tutor → From a repo**.
3. Add the **`sprigo-tutor`** topic to the repository (About → ⚙ → Topics) so others can find it:
   [all repositories tagged `sprigo-tutor`](https://github.com/topics/sprigo-tutor).

## What is in here

```
sprigo-tutors.json                     index: the five tutors of the collection
tutors/<slug>/
  sprigo-tutor.json                    manifest (format 2)
  character.svg                        animated character (200×200 viewBox, mouth frames 0–3, four states)
  scene.svg                            animated scene (400×300, stateless)
art-src/
  lib.mjs                              palette, gouache wobble, ink-outlined shapes, limbs and mitts, eyes, mouth frames,
                                       thought medallion, sound-lines, hatching, stipple, grain, foxing, scene kit
  characters/*.mjs, scenes/*.mjs       one source file per character and per location
  collection.mjs, keyart.mjs           tutor ↔ location pairing; the key art
collection/
  ART_BIBLE.md                         the art direction rules
  key-art.svg / .png                   1280×640 key art
  exports/scenes/*.png / *.webp        1600×1200 raster scenes
  exports/sheets/*.png                 model sheets: every state and mouth frame
scripts/build-art.mjs                  art-src → tutors/*/character.svg, scene.svg, key art (no dependencies)
scripts/export-art.mjs                 raster exports with headless Chrome (+ WebP with ImageMagick)
schema/                                JSON Schemas for sprigo-tutor.json and sprigo-tutors.json
preview/index.html                     standalone preview (no dependencies, no build step)
scripts/validate.mjs                   dependency-free validator (Node)
.github/workflows/validate.yml         CI: checks the generated art is up to date, then runs the validator
.github/social-preview.svg / .png      GitHub social preview card (upload the PNG in Settings → Social preview)
```

## Working on the art

The SVGs in `tutors/` are generated, so edit `art-src/` and rebuild:

```bash
node scripts/build-art.mjs     # writes every character.svg, scene.svg and the key art
node scripts/validate.mjs      # Sprigo's contract and sanitizer rules
node scripts/export-art.mjs    # PNG/WebP scenes, model sheets, key-art PNG (needs Chrome; WebP needs `magick`)
```

The build is deterministic: seeded randomness for stars, wobbled gouache edges, foxing blotches and paper grain.
Rebuilding without changes produces no diff, and CI fails if the committed SVGs are out of date.

## Build your own tutor

To add a club member in the same style, follow
[Adding a character or a location](collection/ART_BIBLE.md#adding-a-character-or-a-location) in the art bible. To
hand-draw a tutor instead:

1. Copy a tutor folder, for example `tutors/einstein-the-thinker` → `tutors/<your-slug>`. The slug is lowercase letters,
   digits and single hyphens (`yes`/`no` — no spaces, no underscores), max 64 characters.
2. Edit `sprigo-tutor.json`:
   - `id` must match your folder name (unique in this repository) and `version` is semver (`1.0.0`).
   - `name`, `gender` (`f`/`m`), `color` (hex like `#7E2E35`), `kokoroVoice` (one of the app's Kokoro voices, matching
     the gender — e.g. `am_michael`, `bf_emma`), `persona` (max 1500 characters), `topics` (1–6) and optional `story`.
   - `art.character` / `art.scene` are paths **relative to your tutor folder**: `character.svg`, `scene.svg`, `bg.png`…
     No `..`, no leading `/`, no URLs, no backslashes, no query/fragment. `character` must be `.svg`; `scene` may be
     `.svg`, `.png` or `.webp`.
3. Draw and animate the art (see the contract below). Every tutor here uses every feature:
   - a blink keyframe;
   - four mouth frames;
   - `idle` / `talking` / `thinking` / `listening` parts;
   - `:host` state styling;
   - CSS that honours reduced motion;
   - a stateless animated scene.
4. Add your folder to the root `sprigo-tutors.json`:

   ```json
   {
     "format": 2,
     "tutors": ["tutors/einstein-the-thinker", "tutors/your-slug"]
   }
   ```

   Up to 20 folders per index. A repository without an index can still put a single `sprigo-tutor.json` at its root.
5. Run `node scripts/validate.mjs` and fix anything it reports.

## Preview locally

The preview needs no install:

```bash
python3 -m http.server 8080
# then open http://localhost:8080/preview/
```

It reads the repository's `sprigo-tutors.json` automatically (first tutor, or pick another from the list). If you open
`preview/index.html` directly from disk (no web server), use the **folder picker** to choose `tutors/<your-slug>/` (or
the whole repository folder), or pick a single exported tutor `.json` bundle.

The preview is intentionally lightweight: it **does not run the app's sanitizer**. Run `node scripts/validate.mjs`
and import the repository in Sprigo (which runs DOMPurify, the CSS allowlist and the contract check) for the final
check.

The preview renders the character in a **Shadow DOM** with the same scoped stylesheet the Sprigo app injects, and gives
you the same controls the app drives:

- **state buttons** — `Idle`, `Talking`, `Thinking`, `Listening` set the host's `data-state` (and `data-parts`, which
  falls back to `idle` when the SVG has no `data-when` part for that state);
- **fake amplitude slider** — maps 0–1 to mouth frame 0–3 using the app's `amplitudeToMouth` thresholds
  (`< 0.1 → 0`, `< 0.35 → 1`, `< 0.65 → 2`, else `3`, clamped to the highest frame the SVG defines), applied while
  the state is `Talking`;
- **system reduced motion** — `prefers-reduced-motion: reduce` sets `data-reduced` on the host and pauses animations,
  just like the app.

## Validate

```bash
node scripts/validate.mjs
# or point it at another checkout / copy:
node scripts/validate.mjs path/to/repo
```

It runs without dependencies (Node 18+) and checks the essentials the app checks on import:

- `sprigo-tutors.json`: valid JSON, format 2, 1–20 unique relative folder paths passing the path rules, ≤ 512 KB.
- each `sprigo-tutor.json`: ≤ 128 KB, required fields, field rules and lengths, the allowed `kokoroVoice` list and
  gender match, unique topic ids and story levels, allowed keys, relative art paths and extensions, `art` has at least
  one file.
- files: character ≤ 256 KB, scene SVG ≤ 512 KB, PNG/WebP scene ≤ 2 MB (magic bytes checked), manifest + art ≤ 4 MB.
- SVGs: `<svg>` root, XML shape, character `viewBox="0 0 200 200"`, scene numeric 4-value `viewBox` and stateless
  (no `data-mouth-frame` / `data-when`), mouth frames 0, 1 and 2 present, no forbidden elements (`script`,
  `foreignObject`, `iframe`, `object`, `embed`, `audio`, `video`, `link`, `meta`, `base`, `form`, `input`, `button`,
  `textarea`, `a`), no `on*` event attributes, no external `href`/`xlink:href`/`src`, no external CSS: only
  `@media`/`@supports`/`@keyframes` at-rules, `url(#id)` only, no `url()`/`image-set()`/`attr()`/`expression()`/
  external schemes.
- `:host` selectors: only a leading `:host` or `:host(...)` followed by a descendant or child combinator is accepted
  (`:host([data-state="talking"]) .cheek`); bare `:host`, `:host(...)` without a combinator, `:is(:host)`,
  `:where(:host)`, `:host-context(...)` and `:host` with sibling combinators are errors.

The Sprigo app does the full job on import: XML parsing, DOMPurify sanitization, the CSS sanitizer and the contract
check. The CI workflow (`.github/workflows/validate.yml`) runs this script on every push and pull request.

The JSON Schemas in `schema/` are generated from Sprigo's Zod schemas (`TUTOR_MANIFEST_JSON_SCHEMA` in
`src/tutors.ts` and `TUTOR_INDEX_JSON_SCHEMA` in `src/tutorRepo.ts`) with Zod's `z.toJSONSchema`. JSON Schema cannot
express a few rules (the voice list and gender match, unique topic ids / story levels, path rules, at least one art
file), so the validator and the app enforce those too.

## Share it in Sprigo

1. Push this repository to a **public** GitHub repository. No tokens or sign-in are used, and private repositories are
   not supported.
2. In Sprigo open **My tutors → Import a tutor → From a repo**.
3. Paste one of:
   - `https://github.com/<owner>/<repo>` — reads the root `sprigo-tutors.json` index (or a root `sprigo-tutor.json`);
   - `https://github.com/<owner>/<repo>/tree/<ref>/<folder>` — the repository at a branch, tag or commit, in that
     folder (ref must be one path segment: branches with `/` in the name are not supported here — use a tag, commit or
     a direct manifest link);
   - `https://example.com/path/sprigo-tutor.json` — a direct https link to one manifest (assets must stay on the same
     origin).
4. **Find tutors**, tick the ones you want, preview them, confirm you are responsible for the content and **Import
   selected**.

Only `https` is accepted. Requests never follow redirects, and private, loopback and local-network hosts are refused.
Relative art paths are resolved against the manifest URL and must stay on the same origin. Repo tutors are stored as
imported (they never write learner memory).

### Make it findable

Add the `sprigo-tutor` topic to your repository so it shows up on
[github.com/topics/sprigo-tutor](https://github.com/topics/sprigo-tutor). A short description naming your tutors and a
release tag (for example `v1.0.0`) also help: learners can then pin a version with
`https://github.com/<owner>/<repo>/tree/v1.0.0`.

### Updating a tutor

Bump `version` in the tutor's manifest (any different string counts as an update) and push. In Sprigo, a tutor imported
from a repo shows **Update**: it refetches the manifest and art, shows the version change (for example
`v1.0.0 → v1.1.0`), and replaces the tutor's details and art while keeping the tutor's id, its relationship and its
memories. If you edited the tutor in the app first, Sprigo warns that updating replaces your edits. You can edit a repo
tutor's name, persona, topics and voice in **My tutors**; its art is locked to the package while editing.

Re-importing a `.json` file always creates a new tutor.

## Art contract (format 2)

The full specification is in Sprigo's `docs/TUTOR_SPEC.md`. The short version:

### Character (`character.svg`, ≤ 256 KB)

- Root `<svg viewBox="0 0 200 200">` — the app draws it inside a locked Shadow DOM host, 100% × 100%,
  `preserveAspectRatio="xMidYMid meet"`.
- **Mouth frames:** elements with `data-mouth-frame="0"` (closed) … `"3"` (widest). Frames `0`, `1` and `2` are
  required; `3` is optional. The app shows only the frame matching the host's `data-mouth="0..3"`.
- **State parts (optional extra art):** elements with `data-when="idle"`, `"talking"`, `"thinking"` or `"listening"`.
  The app shows only the matching part (and falls back to `idle` when the SVG has none for the current state). Use these
  for things that should appear only in a state — the thought medallion and the sound-lines here.
- **Do not try to style the host itself.** The app sets `data-state="idle|talking|thinking|listening"`,
  `data-mouth="0..3"` and `data-reduced` (empty, when reduced motion is on) on the host element. Author selectors may
  only target the host as a leading `:host` / `:host(...)` compound followed by a descendant or child combinator —
  for example `:host([data-state="talking"]) .cheek { opacity: 0.8; }`. Bare `:host { }`, `:host(...) { }`,
  `:is(:host)`, `:where(:host)`, `:host-context(...)` and sibling combinators are dropped.
- **Author CSS:** `<style>` is allowed and sanitized. Only `@media`, `@supports`, `@keyframes` (and
  `@-webkit-keyframes`) at-rules survive; `@import`, `@font-face`, `@namespace`, `@charset`, `@container` and any
  other at-rule are dropped. Only internal `url(#id)` references are allowed; `url(http…)`, `image-set()`,
  `attr()`, `expression()`, `behavior`, `-moz-binding`, URL-looking strings in custom properties and declarations are
  dropped. `@keyframes` selectors may be `from`, `to` or percentages. No backslash escapes survive (the sanitizer
  normalizes them). Wrap animations in `@media (prefers-reduced-motion: no-preference)` or neutralise them under
  `prefers-reduced-motion: reduce` — the app also pauses all animations and removes transitions while
  `data-reduced` is set.
- **No scripts or active content:** `<script>`, `<foreignObject>`, `<iframe>`, `<object>`, `<embed>`, `<audio>`,
  `<video>`, `<link>`, `<meta>`, `<base>`, forms, `<a>` (children are kept) are removed; every `on*` attribute is
  removed; `href`, `xlink:href` and `src` may only start with `#`. SVG filters are not part of the art style either:
  the texture is built from patterns and shapes.
- State values the app currently sends are `idle`, `talking` and `thinking`; `listening` is part of the same contract
  (the renderer and the preview support it) for screens or tools that drive it.
- Mouth output comes from the app's voice analyser (`onMouth`), mapped by `amplitudeToMouth` to 0–3 clamped to the
  frames present.

### Scene (`scene.svg`, ≤ 512 KB, or PNG/WebP ≤ 2 MB)

- Stateless: no mouth frames, no `data-when`; it only needs a numeric 4-value `viewBox` (for example
  `viewBox="0 0 400 300"`). It is sanitized with the same rules. PNG/WebP scenes follow the classic image rules.

### Limits

| Item | Limit |
| --- | --- |
| `sprigo-tutor.json` | 128 KB |
| `sprigo-tutors.json` | 512 KB, ≤ 20 folders |
| Character SVG | 256 KB |
| Scene SVG | 512 KB |
| Scene PNG / WebP | 2 MB |
| Whole tutor package (manifest + art) | 4 MB |
| `id` | ≤ 64 chars, lowercase slug |
| `name` | 1–40 chars (trimmed) |
| `persona` | 1–1500 chars |
| Topics | 1–6, id `^[a-z][A-Za-z0-9]{0,31}$` (not `free`), unique, goal ≤ 200 chars |
| Story | ≤ 8 moments, level 1–100 unique, text ≤ 160 chars |
| Art paths | ≤ 200 chars, relative, no `..`/empty segments/URLs/backslashes/query/fragment |

## Example manifest

```json
{
  "format": 2,
  "id": "einstein-the-thinker",
  "version": "1.0.0",
  "name": "Albert",
  "gender": "m",
  "color": "#7E2E35",
  "kokoroVoice": "am_michael",
  "persona": "Albert is the gentle, woolly-haired professor of the Curious Minds' Study, where the chalkboard is always covered in half-finished ideas…",
  "topics": [
    { "id": "imagining", "goal": "imagine a 'what if' situation and describe it with if and would" }
  ],
  "story": [
    { "level": 1, "text": "Albert says he does his best thinking with his eyes closed and a pencil in his hand, in case an idea falls out." }
  ],
  "art": { "character": "character.svg", "scene": "scene.svg" }
}
```
