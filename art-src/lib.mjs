// Shared art library for "The Curious Minds" collection.
// Every character and scene is built from these tokens and helpers, so the whole set reads as one vintage
// illustrated science encyclopedia: gouache fills, delicate ink outlines, fine hatching, aged-paper grain and warm
// muted colours. Output is plain, static SVG: no scripts, no external references and no SVG filters, only url(#id).

/** Collection palette (see collection/ART_BIBLE.md). Extend only with in-between tones. */
export const C = {
  paper: "#F2E6CC", // aged plate paper
  paperShade: "#E4D2AE", // aged edges, warm shade
  paperDeep: "#CDB488", // deepest paper tone (vignette)
  ink: "#2B2420", // warm brown-black ink: outlines, pupils, lettering. Never pure black.
  inkSoft: "#5A4A3E", // soft ink for hatching, secondary lines
  navy: "#1F3350", // night skies, coats, deep shadows
  navyDeep: "#132139",
  navyLight: "#3B5578",
  green: "#6F8A5B", // botanical green
  greenDark: "#4A6141",
  greenLight: "#9DB07F",
  ochre: "#C8963E", // brass, warm light, ochre cloth
  ochreDeep: "#A2732A",
  ochreLight: "#E3BC72",
  burgundy: "#7E2E35", // fabric, books, accents
  burgundyDark: "#5A1F26",
  burgundyLight: "#A9525A",
  skin: "#E8C29A",
  skinShade: "#C99A72",
  cream: "#FBF5E6", // highlights, white hair, chalk-dust whites
  rose: "#D29A82", // cheeks
  board: "#33453B", // chalkboard green
  chalk: "#EFE9D6", // chalk, pale highlights
  wood: "#A97C3F", // warm furniture wood
  woodDark: "#7A5729",
  glass: "#B7CDBE", // flask and chimney glass
  glowGreen: "#9DC46B", // the laboratory's faint glow
  mouth: "#4A1E1F",
  tongue: "#B8585A",
};

/** Font stack for any lettering: chalkboards, encyclopedia plate labels, titles. */
export const FONT = "Georgia, 'Times New Roman', serif";

/** Deterministic PRNG (mulberry32) so builds are reproducible. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const r1 = (n) => Math.round(n * 10) / 10;

/** Compact whitespace in generated markup without touching attribute values. */
export function tidy(svg) {
  return svg
    .split("\n")
    .map((l) => l.replace(/\s+$/, ""))
    .filter((l) => l.trim().length)
    .join("\n") + "\n";
}

export function svgDoc(viewBox, body) {
  return tidy(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">
${body}
</svg>`);
}

// ---------------------------------------------------------------------------
// Gouache helpers
// ---------------------------------------------------------------------------

/**
 * Hand-drawn wobble: nudges every coordinate of an absolute path by up to `amp` px, deterministically.
 * Use it on big gouache shapes so edges are never ruler-straight. The first point of the path stays put.
 * Paths containing relative commands (lowercase) are returned unchanged.
 */
export function wobble(d, seed = 1, amp = 0.7) {
  if (/[a-z]/.test(d)) return d;
  const rand = rng(seed);
  const j = () => r1((rand() * 2 - 1) * amp);
  let started = false;
  return d.replace(/([A-Z])([^A-Z]*)/g, (_, cmd, raw) => {
    const nums = (raw.match(/-?\d*\.?\d+/g) || []).map(Number);
    if (!nums.length) return cmd;
    const out = nums.slice();
    if (cmd === "H" || cmd === "V") {
      out[0] = r1(nums[0] + j());
    } else if (cmd === "A") {
      // rx ry rotation large-arc sweep x y — only the endpoint moves
      const p = out.length - 2;
      out[p] = r1(nums[p] + j());
      out[p + 1] = r1(nums[p + 1] + j());
    } else {
      for (let i = 0; i + 1 < out.length; i += 2) {
        if (!started && i === 0) continue;
        out[i] = r1(nums[i] + j());
        out[i + 1] = r1(nums[i + 1] + j());
      }
    }
    started = true;
    return cmd + out.join(" ");
  });
}

/** An organic hand-painted oval (a soft closed blob): a jittered ellipse as a smooth quadratic path. */
export function oval(cx, cy, rx, ry, seed = 1, { amp = 0.05, n = 8 } = {}) {
  const rand = rng(seed);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + (rand() * 2 - 1) * amp;
    pts.push([r1(cx + Math.cos(a) * rx * k), r1(cy + Math.sin(a) * ry * k)]);
  }
  const mid = (p, q) => [r1((p[0] + q[0]) / 2), r1((p[1] + q[1]) / 2)];
  const start = mid(pts[n - 1], pts[0]);
  let d = `M${start[0]} ${start[1]}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[(i + 1) % n], m = mid(p, q);
    d += ` Q${p[0]} ${p[1]} ${m[0]} ${m[1]}`;
  }
  return d + " Z";
}

/** A botanical leaf descriptor rooted at (cx, cy), pointing along `rot` degrees (0 = up). */
export function leaf(cx, cy, len, wid, rot = 0, fill = C.green, extra = {}) {
  const d = `M0 0 C${r1(wid)} ${r1(-len * 0.28)} ${r1(wid * 0.82)} ${r1(-len * 0.74)} 0 ${r1(-len)} C${r1(-wid * 0.82)} ${r1(-len * 0.74)} ${r1(-wid)} ${r1(-len * 0.28)} 0 0 Z`;
  return P(d, fill, { transform: `translate(${r1(cx)} ${r1(cy)}) rotate(${rot})`, ...extra });
}

// ---------------------------------------------------------------------------
// Ink-outlined shapes
// ---------------------------------------------------------------------------
// A shape is a small description ({ tag, a, fill, line }). `ink()` draws shapes with their gouache fill and a
// delicate ink outline; `flat()` draws them with no outline. `L` is a round-capped ink line.

const attrs = (o) => Object.entries(o)
  .filter(([, v]) => v !== undefined && v !== null && v !== false)
  .map(([k, v]) => `${k}="${typeof v === "number" ? r1(v) : v}"`)
  .join(" ");

/** Filled path. */
export const P = (d, fill, extra = {}) => ({ tag: "path", a: { d, ...extra }, fill });
/** Filled ellipse. */
export const E = (cx, cy, rx, ry, fill, extra = {}) => ({ tag: "ellipse", a: { cx, cy, rx, ry, ...extra }, fill });
/** Filled circle. */
export const O = (cx, cy, r, fill, extra = {}) => ({ tag: "circle", a: { cx, cy, r, ...extra }, fill });
/** Filled rounded rectangle. */
export const R = (x, y, w, h, rx, fill, extra = {}) => ({ tag: "rect", a: { x, y, width: w, height: h, rx, ...extra }, fill });
/** Stroked line (round caps and joins). `color` is the stroke, `w` its width. */
export const L = (d, color, w, extra = {}) => ({ tag: "path", a: { d, ...extra }, fill: color, line: w });

function el(s, inkStroke) {
  const extra = { ...s.a };
  if (s.line) {
    const col = extra.stroke ?? s.fill;
    const wdt = extra["stroke-width"] ?? s.line;
    delete extra.stroke;
    delete extra["stroke-width"];
    return `<path ${attrs({ ...extra, fill: "none", stroke: col, "stroke-width": wdt, "stroke-linecap": "round", "stroke-linejoin": "round" })}/>`;
  }
  let stroke = inkStroke ? inkStroke.stroke : null;
  let sw = inkStroke ? inkStroke.sw : 0;
  if (extra.stroke !== undefined) { stroke = extra.stroke; delete extra.stroke; }
  if (extra["stroke-width"] !== undefined) { sw = extra["stroke-width"]; delete extra["stroke-width"]; }
  const full = { ...extra, fill: s.fill };
  if (stroke) { full.stroke = stroke; full["stroke-width"] = sw; full["stroke-linejoin"] = "round"; }
  return `<${s.tag} ${attrs(full)}/>`;
}

/** Shapes in their own colours, no outline. */
export const flat = (shapes) => [].concat(shapes).map((s) => el(s, null)).join("");

/** Shapes with a gouache fill and a delicate ink outline (the house rendering). */
export function ink(shapes, { w = 1.8, color = C.ink, op = 1 } = {}) {
  const list = [].concat(shapes);
  const o = op < 1 ? ` opacity="${op}"` : "";
  return `<g${o}>${list.map((s) => el(s, { stroke: color, sw: w })).join("")}</g>`;
}

/**
 * Shapes drawn around a local origin, then placed with translate/rotate/scale. Outlines are applied in local space
 * (so they stay even all round) and the outer group carries `cls` for CSS animation.
 */
export function placed(shapes, x, y, { rot = 0, s = 1, flip = false, cls = "", w = 1.6, color = C.ink } = {}) {
  const list = [].concat(shapes);
  const sx = flip ? -s : s;
  const c = cls ? ` class="${cls}"` : "";
  return `<g${c}><g transform="translate(${r1(x)} ${r1(y)}) rotate(${rot}) scale(${sx} ${s})">${list.map((sh) => el(sh, { stroke: color, sw: w })).join("")}</g></g>`;
}

// ---------------------------------------------------------------------------
// Characters
// ---------------------------------------------------------------------------

/** A limb: a thick round stroke in the sleeve/skin colour with a thin ink outline. */
export function limb(d, color, w = 8, { cls = "", sw = 1.8 } = {}) {
  const c = cls ? ` class="${cls}"` : "";
  return `<g${c}><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${r1(w + sw * 2)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

/**
 * A storybook hand around (0,0), wrist toward +y. Poses: fist, open, point, cup.
 * Three chunky fingers and a thumb, outlined in ink.
 */
export function mitt(pose, x, y, color, { rot = 0, s = 1, flip = false, cls = "", w = 1.5 } = {}) {
  let shapes;
  if (pose === "fist") {
    shapes = [E(0, -5, 7.2, 7.6, color), E(-6.4, -7.4, 3, 4.2, color, { transform: "rotate(-25 -6.4 -7.4)" }), R(-3, -1, 6, 6, 2.5, color)];
  } else if (pose === "open") {
    shapes = [
      E(-5.6, -15, 2.6, 5.6, color, { transform: "rotate(-18 -5.6 -15)" }),
      E(0, -17, 2.7, 6, color),
      E(5.6, -15, 2.6, 5.6, color, { transform: "rotate(18 5.6 -15)" }),
      E(-8.6, -5, 2.6, 4.8, color, { transform: "rotate(-55 -8.6 -5)" }),
      E(0, -6, 7, 7.4, color), R(-3, -1, 6, 6, 2.5, color),
    ];
  } else if (pose === "point") {
    shapes = [E(0.6, -17, 2.6, 7.4, color), E(0, -5, 7.2, 7.6, color), E(-6.4, -7, 3, 4.2, color, { transform: "rotate(-25 -6.4 -7)" }), R(-3, -1, 6, 6, 2.5, color)];
  } else {
    // cup: fingers curled to one side, a hand held behind an ear
    shapes = [
      E(4, -14, 2.6, 5.4, color, { transform: "rotate(40 4 -14)" }),
      E(7, -10, 2.6, 5, color, { transform: "rotate(60 7 -10)" }),
      E(-7.6, -6, 2.6, 4.6, color, { transform: "rotate(-40 -7.6 -6)" }),
      E(0, -6, 7, 7.6, color), R(-3, -1, 6, 6, 2.5, color),
    ];
  }
  return placed(shapes, x, y, { rot, s, flip, cls, w });
}

/**
 * One storybook eye: a cream socket with a thin ink outline, an ink pupil group (class "pupil") and a highlight.
 * `side` is "l", "r" or "c" (a centre eye; the shared CSS blinks it with a small delay).
 */
export function eye(cx, cy, { rx = 8, ry = 10, pupil = 4.8, look = [0.6, 1.4], white = C.cream, side = "l", cls = "" } = {}) {
  const px = r1(cx + look[0]), py = r1(cy + look[1]);
  return `<g class="eye eye-${side}${cls ? " " + cls : ""}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${white}" stroke="${C.ink}" stroke-width="1.6"/>
<g class="pupil"><ellipse cx="${px}" cy="${py}" rx="${r1(pupil * 0.88)}" ry="${pupil}" fill="${C.ink}"/><circle cx="${r1(px + pupil * 0.36)}" cy="${r1(py - pupil * 0.42)}" r="${r1(Math.max(1.2, pupil * 0.3))}" fill="${C.cream}"/></g></g>`;
}

/** A brow: a short ink arc (class brow brow-l / brow-r). */
export function brow(x1, y1, x2, y2, lift = 4, side = "l", w = 2.6) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - lift;
  return `<path class="brow brow-${side}" d="M${x1} ${y1} Q${r1(mx)} ${r1(my)} ${x2} ${y2}" fill="none" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round"/>`;
}

/**
 * Four mouth frames in the house "D-shape": a flat upper lip and a round lower lip, outlined in ink.
 *   0: closed smile with small upturned corners (also the resting face)
 *   1: small open D, a hint of tongue
 *   2: medium open D, upper teeth and tongue
 *   3: wide open D, upper teeth and tongue
 */
export function mouthFrames(cx, cy, { w = 10, smile = 1 } = {}) {
  const k = w / 10;
  const D = (hw, depth, lift = 0) => `M${r1(cx - hw)} ${r1(cy - lift)} Q${cx} ${r1(cy - lift - 1.6 * k)} ${r1(cx + hw)} ${r1(cy - lift)} Q${r1(cx + hw * 0.92)} ${r1(cy + depth)} ${cx} ${r1(cy + depth)} Q${r1(cx - hw * 0.92)} ${r1(cy + depth)} ${r1(cx - hw)} ${r1(cy - lift)} Z`;
  const tongue = (hw, y, h) => `<path d="M${r1(cx - hw)} ${r1(y)} Q${cx} ${r1(y - h)} ${r1(cx + hw)} ${r1(y)} Q${cx} ${r1(y + h * 0.55)} ${r1(cx - hw)} ${r1(y)} Z" fill="${C.tongue}"/>`;
  const teeth = (hw, y, h) => `<path d="M${r1(cx - hw)} ${r1(y)} Q${cx} ${r1(y - 1.4 * k)} ${r1(cx + hw)} ${r1(y)} L${r1(cx + hw * 0.9)} ${r1(y + h)} Q${cx} ${r1(y + h - 1 * k)} ${r1(cx - hw * 0.9)} ${r1(y + h)} Z" fill="${C.cream}"/>`;
  const outline = `stroke="${C.ink}" stroke-width="${r1(Math.max(1.2, 1.8 * Math.min(1.2, Math.max(0.8, k))))}" stroke-linejoin="round"`;
  const f0 = `<path d="M${r1(cx - w)} ${r1(cy - 1.2 * k)} Q${cx} ${r1(cy + 7.4 * k * smile)} ${r1(cx + w)} ${r1(cy - 1.2 * k)}" fill="none" stroke="${C.ink}" stroke-width="${r1(2.8 * Math.max(0.8, k))}" stroke-linecap="round"/>
<path d="M${r1(cx - w - 2.4 * k)} ${r1(cy - 3 * k)} Q${r1(cx - w - 0.4 * k)} ${r1(cy - 0.4 * k)} ${r1(cx - w + 1 * k)} ${r1(cy - 1.2 * k)} M${r1(cx + w + 2.4 * k)} ${r1(cy - 3 * k)} Q${r1(cx + w + 0.4 * k)} ${r1(cy - 0.4 * k)} ${r1(cx + w - 1 * k)} ${r1(cy - 1.2 * k)}" fill="none" stroke="${C.ink}" stroke-width="${r1(2 * Math.max(0.8, k))}" stroke-linecap="round"/>`;
  const f1 = `<path d="${D(w * 0.62, 6.4 * k)}" fill="${C.mouth}" ${outline}/>${tongue(w * 0.32, cy + 5 * k, 2.4 * k)}`;
  const f2 = `<path d="${D(w * 0.86, 10.6 * k, 0.6 * k)}" fill="${C.mouth}" ${outline}/>${teeth(w * 0.66, cy - 0.4 * k, 2.6 * k)}${tongue(w * 0.46, cy + 8.6 * k, 4.4 * k)}`;
  const f3 = `<path d="${D(w * 1.04, 15 * k, 1.2 * k)}" fill="${C.mouth}" ${outline}/>${teeth(w * 0.82, cy - 1 * k, 3 * k)}${tongue(w * 0.6, cy + 12.4 * k, 6.4 * k)}`;
  return `<g class="mouth">
<g data-mouth-frame="0">${f0}</g>
<g data-mouth-frame="1">${f1}</g>
<g data-mouth-frame="2">${f2}</g>
<g data-mouth-frame="3">${f3}</g>
</g>`;
}

/** Starburst polygon (ornaments, clock faces, badges). */
export function starburstPath(cx, cy, r, points = 8, inner = 0.42, rot = -90) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const a = ((rot + (i * 180) / points) * Math.PI) / 180;
    const rr = i % 2 ? r * inner : r;
    pts.push(`${r1(cx + Math.cos(a) * rr)} ${r1(cy + Math.sin(a) * rr)}`);
  }
  return `M${pts.join(" L")} Z`;
}

/** Four-point sparkle (stars, glints, ornaments). */
export function sparklePath(cx, cy, r, waist = 0.18) {
  const w = r * waist;
  return `M${cx} ${r1(cy - r)} Q${r1(cx + w)} ${r1(cy - w)} ${r1(cx + r)} ${cy} Q${r1(cx + w)} ${r1(cy + w)} ${cx} ${r1(cy + r)} Q${r1(cx - w)} ${r1(cy + w)} ${r1(cx - r)} ${cy} Q${r1(cx - w)} ${r1(cy - w)} ${cx} ${r1(cy - r)} Z`;
}

/** The Curious Minds club pin every tutor wears: a small ochre medal with a sparkle and two green laurel sprigs. */
export function clubBadge(cx, cy, r = 6.2) {
  const sprig = (dir) => {
    const leaf = (k, off) => {
      const lx = r1(cx + dir * r * k), ly = r1(cy + r * off);
      return `<ellipse cx="${lx}" cy="${ly}" rx="${r1(r * 0.3)}" ry="${r1(r * 0.14)}" fill="${C.green}" stroke="${C.ink}" stroke-width="0.6" transform="rotate(${dir * (off > 0 ? 42 : -42)} ${lx} ${ly})"/>`;
    };
    return `<path d="M${r1(cx + dir * r * 1.02)} ${r1(cy + r * 0.52)} Q${r1(cx + dir * r * 1.5)} ${cy} ${r1(cx + dir * r * 1.04)} ${r1(cy - r * 0.56)}" fill="none" stroke="${C.greenDark}" stroke-width="1.2" stroke-linecap="round"/>
${leaf(1.36, 0.22)}${leaf(1.3, -0.28)}${leaf(1.12, 0)}`;
  };
  return `<g class="badge">${sprig(-1)}${sprig(1)}
<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.5"/>
<circle cx="${cx}" cy="${cy}" r="${r1(r * 0.68)}" fill="${C.ochreLight}" stroke="${C.ochreDeep}" stroke-width="0.9"/>
<path d="${sparklePath(cx, cy, r * 0.5)}" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.7" stroke-linejoin="round"/>
</g>`;
}

/** Shared character CSS: blink, breathe, talk bounce, state glances, arm wave, reduced-motion safety. */
export function characterCss(extra = "") {
  return `<style>
    .eye, .pupil, .brow, .bob, .head, .arm-wave, .orb, .dot, .wave, .tip-glow, .spin, .twinkle { transform-box: fill-box; }
    .eye { transform-origin: center; }
    .pupil { transform-origin: center; transition: transform 0.25s ease; }
    .brow { transform-origin: center; transition: transform 0.25s ease; }
    .head { transform-origin: 50% 92%; transition: transform 0.35s ease; }
    .bob { transform-origin: 50% 100%; }
    .arm-wave { transform-origin: 0% 100%; }
    .tip-glow { transform-origin: center; opacity: 0.35; transition: opacity 0.3s ease; }
    :host([data-state="listening"]) .tip-glow { opacity: 1; }
    :host([data-state="thinking"]) .pupil { transform: translate(2.4px, -3.2px); }
    :host([data-state="listening"]) .pupil { transform: translate(2.8px, 0.4px); }
    :host([data-state="thinking"]) .brow-l { transform: translateY(-2.4px) rotate(-8deg); }
    :host([data-state="thinking"]) .brow-r { transform: translateY(0.8px) rotate(6deg); }
    :host([data-state="talking"]) .brow { transform: translateY(-2.2px); }
    :host([data-state="listening"]) .brow-r { transform: translateY(-3px) rotate(-6deg); }
    :host([data-state="listening"]) .head { transform: rotate(4deg); }
    :host([data-state="thinking"]) .head { transform: rotate(-3deg); }
    :host([data-state="talking"]) .cheek { opacity: 0.85; }
    @media (prefers-reduced-motion: no-preference) {
      .eye { animation: blink 4.8s ease-in-out infinite; }
      .eye-r { animation-delay: 0.05s; }
      .eye-c { animation-delay: 0.1s; }
      .bob { animation: float 4s ease-in-out infinite; }
      :host([data-state="talking"]) .bob { animation: talk-bounce 0.6s ease-in-out infinite alternate; }
      .arm-wave { animation: wave-hand 1.1s ease-in-out infinite alternate; }
      .orb { animation: orb-bob 2.6s ease-in-out infinite alternate; }
      .dot { animation: dot-pulse 1.6s ease-in-out infinite; }
      .dot-2 { animation-delay: 0.3s; }
      .wave { animation: wave-pulse 1.2s ease-in-out infinite; }
      .wave-2 { animation-delay: 0.2s; }
      .wave-3 { animation-delay: 0.4s; }
      .tip-glow { animation: tip-pulse 2.4s ease-in-out infinite; }
      .spin { transform-origin: center; animation: spin 9s linear infinite; }
      .twinkle { transform-origin: center; animation: twinkle 2s ease-in-out infinite; }
    }
    :host([data-reduced]) * { animation: none !important; transition: none !important; }
    @keyframes blink { 0%, 91%, 100% { transform: scaleY(1); } 94.5% { transform: scaleY(0.08); } }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.6px); } }
    @keyframes talk-bounce { from { transform: translateY(0) scaleY(1); } to { transform: translateY(-2.4px) scaleY(1.02); } }
    @keyframes wave-hand { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }
    @keyframes orb-bob { from { transform: translateY(0); } to { transform: translateY(-3px); } }
    @keyframes dot-pulse { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
    @keyframes wave-pulse { 0%, 100% { opacity: 0.15; } 50% { opacity: 1; } }
    @keyframes tip-pulse { 0%, 100% { transform: scale(0.85); } 50% { transform: scale(1.15); } }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes twinkle { 0%, 100% { opacity: 0.7; transform: scale(0.86); } 50% { opacity: 1; transform: scale(1.1); } }
${extra}
  </style>`;
}

/**
 * The club's thought bubble: a vintage cream medallion with a double ink rule and a beaded ochre rim, trailing two
 * dots toward (fromX, fromY). The caller draws the member's own icon inside (centred on cx, cy, about r * 0.7 across).
 */
export function thoughtOrb(cx, cy, r, from, inner) {
  const [fx, fy] = from;
  const mx = r1(fx + (cx - fx) * 0.42), my = r1(fy + (cy - fy) * 0.42);
  return `<g class="dot dot-1"><circle cx="${r1(fx)}" cy="${r1(fy)}" r="2.4" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.1"/></g>
<g class="dot dot-2"><circle cx="${mx}" cy="${my}" r="3.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.2"/></g>
<g class="orb">
<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<circle cx="${cx}" cy="${cy}" r="${r1(r - 4)}" fill="${C.cream}" stroke="${C.ochre}" stroke-width="1.2" stroke-dasharray="1.4 2.8"/>
${inner}
</g>`;
}

/** Listening sound-lines opening away from (x, y): dir 1 = right, -1 = left. Ink lines with an ochre middle one. */
export function signalWaves(x, y, dir = 1, colors = [C.ink, C.ochreDeep, C.ink]) {
  const arc = (k, cls) => {
    const rr = 6 + k * 6;
    const col = colors[k % colors.length];
    const d = `M${r1(x + dir * rr * 0.5)} ${r1(y - rr)} Q${r1(x + dir * rr * 1.35)} ${y} ${r1(x + dir * rr * 0.5)} ${r1(y + rr)}`;
    return `<g class="wave ${cls}"><path d="${d}" fill="none" stroke="${col}" stroke-width="${r1(2.4 - k * 0.3)}" stroke-linecap="round"/></g>`;
  };
  return arc(0, "wave-1") + arc(1, "wave-2") + arc(2, "wave-3");
}

// ---------------------------------------------------------------------------
// Scenes
// ---------------------------------------------------------------------------

/**
 * Print defs shared by every scene: paper grain, foxing blotches, fine ink hatching patterns, stipple patterns,
 * a soft aged-paper vignette and warm/cream/green glow gradients. Patterns and gradients only: no SVG filters.
 */
export function sceneDefs(seed = 7) {
  const rand = rng(seed);
  const grain = [];
  for (let i = 0; i < 90; i++) {
    const x = r1(rand() * 64), y = r1(rand() * 64), rr = r1(0.2 + rand() * 0.55);
    const dark = rand() < 0.55;
    grain.push(`<circle cx="${x}" cy="${y}" r="${rr}" fill="${dark ? C.ink : C.cream}" opacity="${r1(dark ? 0.06 + rand() * 0.1 : 0.1 + rand() * 0.16)}"/>`);
  }
  for (let i = 0; i < 10; i++) {
    const x = r1(rand() * 60), y = r1(rand() * 60), l = r1(2 + rand() * 4);
    grain.push(`<path d="M${x} ${y} l${l} ${r1((rand() - 0.5) * 2)}" stroke="${C.inkSoft}" stroke-width="0.35" opacity="0.16"/>`);
  }
  const fox = [];
  for (let i = 0; i < 9; i++) {
    const x = r1(rand() * 140), y = r1(rand() * 140), rx = r1(6 + rand() * 14), ry = r1(4 + rand() * 10);
    fox.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${i % 3 ? C.ochreDeep : C.burgundy}" opacity="${r1(0.025 + rand() * 0.03)}" transform="rotate(${Math.round(rand() * 180)} ${x} ${y})"/>`);
  }
  const hatch = (id, step, w, ang, op) => `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><path d="M0 0 V${step}" stroke="${C.ink}" stroke-width="${w}" opacity="${op}"/></pattern>`;
  const stipple = (id, step, r, op) => `<pattern id="${id}" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="${r1(step / 2)}" cy="${r1(step / 2)}" r="${r}" fill="${C.ink}" opacity="${op}"/></pattern>`;
  return `<pattern id="grain" width="64" height="64" patternUnits="userSpaceOnUse">${grain.join("")}</pattern>
<pattern id="foxing" width="140" height="140" patternUnits="userSpaceOnUse">${fox.join("")}</pattern>
${hatch("hatch", 5, 0.7, 45, 0.5)}${hatch("hatch-dense", 3.4, 0.7, 45, 0.5)}${hatch("hatch-cross", 5.5, 0.6, -45, 0.4)}
${stipple("stipple", 5.5, 0.8, 0.38)}${stipple("stipple-fine", 3.6, 0.55, 0.36)}
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.ochreLight}" stop-opacity="0.85"/><stop offset="0.45" stop-color="${C.ochre}" stop-opacity="0.3"/><stop offset="1" stop-color="${C.ochre}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowCream" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.cream}" stop-opacity="0.8"/><stop offset="1" stop-color="${C.cream}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowGreen" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.glowGreen}" stop-opacity="0.6"/><stop offset="1" stop-color="${C.glowGreen}" stop-opacity="0"/></radialGradient>
<radialGradient id="vignette" cx="50%" cy="50%" r="72%"><stop offset="0.55" stop-color="${C.paperShade}" stop-opacity="0"/><stop offset="1" stop-color="${C.paperDeep}" stop-opacity="0.55"/></radialGradient>`;
}

/**
 * A printed shadow fade: three bands of growing ink density (fine stipple -> stipple -> hatch) across h.
 * dir "down" = densest at the bottom. Gives walls, skies and floors the engraved-book shadow without filters.
 */
export function halftoneFade(x, y, w, h, dir = "down", op = 1) {
  const bands = dir === "down" ? ["stipple-fine", "stipple", "hatch"] : ["hatch", "stipple", "stipple-fine"];
  const bh = h / 3;
  return `<g opacity="${op}">${bands.map((id, i) => `<rect x="${x}" y="${r1(y + i * bh)}" width="${w}" height="${r1(bh + 0.5)}" fill="url(#${id})"/>`).join("")}</g>`;
}

/** Overlay that sells the aged plate: foxing, paper grain, vignette and a thin ink trim rule. Put it last. */
export function printOverlay(w, h) {
  return `<g class="print" pointer-events="none">
<rect width="${w}" height="${h}" fill="url(#foxing)"/>
<rect width="${w}" height="${h}" fill="url(#grain)"/>
<rect width="${w}" height="${h}" fill="url(#vignette)"/>
<rect x="4.5" y="4.5" width="${w - 9}" height="${h - 9}" fill="none" stroke="${C.ink}" stroke-width="1.2" opacity="0.5"/>
</g>`;
}

/** Night sky of twinkling stars and dots (classes s1..s4 stagger the twinkle). */
export function stars(seed, x, y, w, h, n = 26, { color = C.cream, big = 0.18 } = {}) {
  const rand = rng(seed);
  const out = [];
  for (let i = 0; i < n; i++) {
    const cx = r1(x + rand() * w), cy = r1(y + rand() * h);
    if (rand() < big) {
      out.push(`<path class="star s${1 + (i % 4)}" d="${sparklePath(cx, cy, r1(3 + rand() * 3.4))}" fill="${i % 3 ? color : C.ochreLight}"/>`);
    } else {
      out.push(`<circle class="star s${1 + (i % 4)}" cx="${cx}" cy="${cy}" r="${r1(0.6 + rand() * 1.1)}" fill="${color}"/>`);
    }
  }
  return out.join("");
}

/** Shared scene CSS (stateless): slow ambient motion, plus a reduced-motion stop. */
export function sceneCss(extra = "") {
  return `<style>
    .star, .blink-a, .blink-b, .blink-c, .bob-a, .bob-b, .drift, .sway, .pulse, .flicker, .pendulum, .mote, .steam, .zoom, .spin { transform-box: fill-box; }
    .star, .pulse, .blink-a, .blink-b, .blink-c, .flicker, .mote { transform-origin: center; }
    .sway { transform-origin: 50% 100%; }
    .pendulum { transform-origin: 50% 0%; }
    .star { animation: twinkle 3.6s ease-in-out infinite; }
    .s2 { animation-delay: 0.9s; } .s3 { animation-delay: 1.8s; } .s4 { animation-delay: 2.7s; }
    .blink-a { animation: blink-light 2.2s steps(2, jump-none) infinite; }
    .blink-b { animation: blink-light 2.2s steps(2, jump-none) infinite 1.1s; }
    .blink-c { animation: blink-light 3.4s ease-in-out infinite 0.5s; }
    .bob-a { animation: bob 5s ease-in-out infinite alternate; }
    .bob-b { animation: bob 6.4s ease-in-out infinite alternate-reverse; }
    .pulse { animation: pulse 3s ease-in-out infinite; }
    .sway { animation: sway 4.6s ease-in-out infinite alternate; }
    .flicker { animation: flicker 2.8s ease-in-out infinite; }
    .pendulum { animation: pendulum 2.4s ease-in-out infinite alternate; }
    .mote { animation: mote 9s ease-in-out infinite; }
    .mote-b { animation-delay: 3s; }
    .mote-c { animation-delay: 6s; }
${extra}
    @media (prefers-reduced-motion: reduce) {
      * { animation: none !important; transition: none !important; }
    }
    @keyframes twinkle { 0%, 100% { opacity: 0.4; transform: scale(0.82); } 50% { opacity: 1; transform: scale(1.06); } }
    @keyframes blink-light { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
    @keyframes bob { from { transform: translateY(0); } to { transform: translateY(-4px); } }
    @keyframes pulse { 0%, 100% { opacity: 0.72; transform: scale(0.96); } 50% { opacity: 1; transform: scale(1.05); } }
    @keyframes sway { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }
    @keyframes flicker { 0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.95; } 35% { transform: scaleY(1.08) scaleX(0.95); opacity: 1; } 65% { transform: scaleY(0.94) scaleX(1.04); opacity: 0.88; } }
    @keyframes pendulum { from { transform: rotate(-9deg); } to { transform: rotate(9deg); } }
    @keyframes mote { 0%, 100% { transform: translate(0, 0); opacity: 0.15; } 50% { transform: translate(4px, -7px); opacity: 0.85; } }
  </style>`;
}
