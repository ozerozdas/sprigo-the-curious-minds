// The Greenhouse: Charles's soft morning glasshouse in the Curious Minds encyclopedia.
// A great arched Victorian iron-and-glass wall (the framing shape) looks out on a pale morning sky and sun; inside,
// botanical study sheets are pinned to the side walls, ferns and terracotta pots crowd the left, and on the right a
// potted shrub carries a bobbing finch above a bench with a glass-topped beetle specimen box and an open field notebook.
// Light: soft morning sun through the glass, warm cream beams on a quiet tiled floor and a pale woven mat on stage.
import {
  C, FONT, P, E, O, R, L, ink, flat, leaf, placed, sceneDefs, printOverlay, halftoneFade, sceneCss, svgDoc, r1, wobble,
} from "../lib.mjs";

const W = 400, H = 300;

// Terracotta sits between ochre (C.ochre) and burgundy (C.burgundy).
const TERRA = "#B4623C";
const TERRA_DARK = "#8C4A2E";

const ARCH = "M72 196 V104 C72 46 118 18 200 18 C282 18 328 46 328 104 V196 Z";

/** Iron glazing bar: ink edge, painted dark-green iron, a thin pale highlight. */
const iron = (d, w = 4) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${r1(w + 2.6)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.board}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${C.greenLight}" stroke-width="${r1(Math.max(0.8, w * 0.2))}" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`;

/** Terracotta pot standing at cx, rim top at y (drawn in front of its plant). */
const pot = (id, cx, y, wt, wb, h, rimH = 8) => {
  const x0 = r1(cx - wb / 2 + 1), x1 = r1(cx + wb / 2 - 1), by = r1(y + h - 3);
  const body = wobble(`M${x0} ${r1(y + rimH - 1)} H${x1} L${r1(x1 - 4)} ${by} Q${cx} ${r1(y + h + 3)} ${r1(x0 + 4)} ${by} Z`, cx + 7, 0.6);
  return `<g>
<ellipse cx="${cx}" cy="${r1(y + h + 3.4)}" rx="${r1(wb * 0.62)}" ry="4.6" fill="${C.ink}" opacity="0.16"/>
${ink([P(body, TERRA)], { w: 1.8 })}
<g clip-path="url(#${id})">
<path d="M${r1(cx + 3)} ${r1(y)} H${r1(cx + wb / 2)} V${r1(y + h + 6)} H${r1(cx + 1)} Q${r1(cx + 7)} ${r1(y + rimH + 10)} ${r1(cx + 3)} ${r1(y)} Z" fill="${TERRA_DARK}" opacity="0.5"/>
<path d="M${r1(cx - wb / 2 + 6)} ${r1(y + rimH + 4)} Q${r1(cx - wb / 2 + 7)} ${r1(y + rimH + 12)} ${r1(cx - wb / 2 + 9)} ${r1(y + h - 8)}" fill="none" stroke="${C.ochreLight}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
</g>
${ink([R(r1(cx - wt / 2), y, wt, rimH, 2.6, TERRA)], { w: 1.8 })}
<rect x="${r1(cx - wt / 2 + 2.4)}" y="${r1(y + 1.7)}" width="${r1(wt - 4.8)}" height="1.7" rx="0.8" fill="${C.ochreLight}" opacity="0.5"/>
</g>`;
};

/** A pinned study sheet: cream card, inner rule, pin and an italic "Fig." caption. `inner` is drawn in sheet coords. */
const sheet = (seed, cx, cy, w, h, rot, inner, caption) => {
  const hw = w / 2, hh = h / 2;
  const d = wobble(`M${r1(cx - hw)} ${r1(cy - hh)} H${r1(cx + hw)} V${r1(cy + hh)} H${r1(cx - hw)} Z`, seed, 0.8);
  return `<g transform="rotate(${rot} ${cx} ${cy})">
<rect x="${r1(cx - hw + 1.6)}" y="${r1(cy - hh + 2)}" width="${w}" height="${h}" fill="${C.ink}" opacity="0.16"/>
${ink([P(d, C.cream)], { w: 1.5 })}
<rect x="${r1(cx - hw + 3)}" y="${r1(cy - hh + 3)}" width="${w - 6}" height="${h - 6}" fill="none" stroke="${C.inkSoft}" stroke-width="0.6" opacity="0.4"/>
${inner}
<text x="${cx}" y="${r1(cy + hh - 4.6)}" text-anchor="middle" font-family="${FONT}" font-size="6.2" font-style="italic" fill="${C.ink}">${caption}</text>
<circle cx="${cx}" cy="${r1(cy - hh + 4.8)}" r="2.2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.9"/>
<circle cx="${r1(cx - 0.7)}" cy="${r1(cy - hh + 4.1)}" r="0.7" fill="${C.ochreLight}"/>
</g>`;
};

/** A little pinned beetle study helper: one beetle centred on (cx, cy). */
const beetle = (cx, cy, s, fill) => `<g transform="translate(${cx} ${cy}) scale(${s})">
<path d="M-8 -4 L-15 -8 M-9 1 L-16 2 M-7 6 L-13 12 M8 -4 L15 -8 M9 1 L16 2 M7 6 L13 12" fill="none" stroke="${C.ink}" stroke-width="1.5" stroke-linecap="round"/>
<path d="M-2.6 -11 Q-6 -16 -9 -16 M2.6 -11 Q6 -16 9 -16" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-linecap="round"/>
${ink([E(0, 6, 9.6, 8, fill), E(0, -4.4, 5.8, 4, C.inkSoft), E(0, -9.4, 3.4, 2.6, C.inkSoft)], { w: 1.5 })}
<path d="M0 -2 V13" fill="none" stroke="${C.ink}" stroke-width="1.1" opacity="0.7"/>
<path d="M-5 2 Q-6 8 -4 12 M5 2 Q6 8 4 12" fill="none" stroke="${C.cream}" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
</g>`;

export default function greenhouse() {
  const defs = `<defs>${sceneDefs(24)}
<linearGradient id="gh-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.paper}"/><stop offset="1" stop-color="${C.paperShade}"/></linearGradient>
<linearGradient id="gh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE0D8"/><stop offset="0.52" stop-color="${C.paper}"/><stop offset="1" stop-color="#F1DDB6"/></linearGradient>
<linearGradient id="gh-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.paperShade}"/><stop offset="1" stop-color="${C.paperDeep}"/></linearGradient>
<clipPath id="gh-arch"><path d="${ARCH}"/></clipPath>
<clipPath id="gh-potA"><path d="M22 212 H59 L55 238 Q40 244 26 238 Z"/></clipPath>
<clipPath id="gh-potB"><path d="M68 269 H93 L89 285 Q80 291 71 285 Z"/></clipPath>
<clipPath id="gh-potC"><path d="M367 261 H395 L391 280 Q380 286 370 280 Z"/></clipPath>
</defs>`;

  // Wall behind everything, with printed shading at the edges.
  const wall = `<rect width="${W}" height="${H}" fill="url(#gh-wall)"/>
${halftoneFade(0, 0, W, 44, "up", 0.22)}
<rect x="0" y="0" width="14" height="150" fill="url(#hatch)" opacity="0.2"/>
<rect x="386" y="0" width="14" height="150" fill="url(#hatch)" opacity="0.2"/>
<path d="M8 60 h18 M12 74 h14 M378 58 h16 M382 78 h14 M352 16 h22 M20 16 h20" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round" opacity="0.15"/>`;

  // Side walls: painted green wainscot under a wooden rail, with pinned botanical study sheets above.
  const wainscot = `<g>
<rect x="0" y="151" width="72" height="43" fill="${C.green}" opacity="0.85"/>
<rect x="328" y="151" width="72" height="43" fill="${C.green}" opacity="0.85"/>
${[12, 30, 48, 60].map((x) => `<path d="M${x} 156 V192 M${400 - x} 156 V192" stroke="${C.greenDark}" stroke-width="1.2" opacity="0.6"/>`).join("")}
${[0, 328].map((x) => `<rect x="${x}" y="151" width="72" height="6" fill="${C.ink}" opacity="0.15"/>`).join("")}
${ink([R(0, 145, 72, 7, 0, C.wood), R(328, 145, 72, 7, 0, C.wood)], { w: 1.5 })}
<path d="M0 146.8 H72 M328 146.8 H400" stroke="${C.ochreLight}" stroke-width="1.2" opacity="0.55"/>
</g>`;

  // Study sheet 1: a flowering sprig with roots (left, top).
  const sprig = (() => {
    const lvs = [
      leaf(36.5, 74, 19, 5.6, -58, C.green), leaf(37, 68, 19, 5.6, 58, C.greenDark),
      leaf(37, 60, 18, 5.4, -52, C.greenLight), leaf(36.6, 53, 17, 5.2, 52, C.green),
      leaf(36.4, 46, 15, 4.8, -44, C.greenDark),
    ];
    const petals = [0, 72, 144, 216, 288].map((a) => {
      const rad = (a * Math.PI) / 180;
      return O(r1(37 + Math.cos(rad) * 3.4), r1(33.4 + Math.sin(rad) * 3.4), 2.7, C.burgundyLight);
    });
    return `<path d="M37 76 C36 68 38 58 36 46 C35.4 42 36 38 37 35" fill="none" stroke="${C.greenDark}" stroke-width="1.8" stroke-linecap="round"/>
<path d="M37 76 C34 79 30 80 27 82 M37 76 C39 79 42 81 46 82 M36.6 76 L36.4 82" fill="none" stroke="${C.inkSoft}" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>
${ink(lvs, { w: 1.1 })}
${ink(petals, { w: 0.9 })}
${ink([O(37, 33.4, 2.1, C.ochre)], { w: 0.9 })}`;
  })();
  const sheet1 = sheet(31, 36, 48, 56, 64, -2.4, `<g transform="translate(0 -10)">${sprig}</g>`, "Fig. 1");

  // Study sheet 2: three finch beaks, short to long (left, lower).
  const beaks = [5.5, 9, 13].map((len, i) => {
    const y = 97.5 + i * 7.5;
    return `${ink([O(21, y, 3.8, C.ochreLight)], { w: 1.2 })}
${ink([P(`M24.8 ${r1(y - 1.8)} L${r1(24.8 + len)} ${y} L24.8 ${r1(y + 1.8)} Z`, C.inkSoft)], { w: 1.1 })}
<text x="50" y="${r1(y + 2)}" text-anchor="middle" font-family="${FONT}" font-size="5.6" font-style="italic" fill="${C.ink}">${"abc"[i]}</text>`;
  }).join("");
  const sheet2 = sheet(32, 36, 104, 48, 46, 2.4, beaks, "Fig. 2");

  // Study sheet 3: a large beetle (right, top).
  const sheet3 = sheet(33, 366, 56, 54, 68, 2.2, beetle(366, 57, 1.02, C.burgundy), "Fig. 3");

  // Study sheet 4: a branching tree-of-life sketch (right, lower) — the same motif as Charles's thought icon.
  const tree = `<g fill="none" stroke="${C.ink}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M367 124 V116 M367 118 C363 116 361 113 360 110 M367 117 C371 115 373 112 374 109"/>
<path d="M360 110 C358 108 357 105 356 103 M360 110 C362 107 364 106 365 104 M374 109 C373 106 372 104 371 102 M374 109 C376 107 378 105 379 104"/>
</g>
<circle cx="356" cy="102.4" r="2.4" fill="${C.green}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="365" cy="103.4" r="2.4" fill="${C.greenLight}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="371" cy="101.4" r="2.4" fill="${C.green}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="379" cy="103.4" r="2.4" fill="${C.greenLight}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="367" cy="123.4" r="2.2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.8"/>`;
  const sheet4 = sheet(34, 367, 116, 50, 42, -2.4, tree, "Fig. 4");

  // The great arched glasshouse wall: morning sky, low sun, pale tree line and glass panes.
  const glass = `<g clip-path="url(#gh-arch)">
<rect x="72" y="16" width="256" height="182" fill="url(#gh-sky)"/>
<circle cx="240" cy="42" r="76" fill="url(#glowCream)"/>
<circle cx="240" cy="42" r="14.5" fill="${C.ochreLight}" opacity="0.95"/>
<circle cx="240" cy="42" r="20.5" fill="none" stroke="${C.cream}" stroke-width="1.8" opacity="0.55"/>
<g fill="${C.cream}" opacity="0.5"><ellipse cx="116" cy="68" rx="26" ry="7"/><ellipse cx="136" cy="62" rx="18" ry="6"/><ellipse cx="292" cy="92" rx="24" ry="6"/><ellipse cx="276" cy="87" rx="14" ry="5"/></g>
<g fill="${C.glass}" opacity="0.22"><rect x="136" y="62" width="64" height="42"/><rect x="200" y="104" width="64" height="44"/><rect x="72" y="148" width="64" height="48"/><rect x="264" y="148" width="64" height="48"/></g>
<g fill="${C.cream}" opacity="0.3"><path d="M148 74 H158 L138 104 H128 Z"/><path d="M276 116 H286 L264 150 H254 Z"/><path d="M86 162 H94 L80 188 H72 Z"/><path d="M214 162 H222 L208 188 H200 Z"/></g>
<path d="M72 196 V173 Q96 158 120 168 Q142 150 168 166 Q190 154 214 166 Q240 152 264 166 Q290 154 312 168 Q326 162 328 170 V196 Z" fill="${C.greenLight}" opacity="0.55"/>
<path d="M72 196 V181 Q100 171 130 181 Q160 169 192 179 Q224 167 256 179 Q288 169 328 181 V196 Z" fill="${C.green}" opacity="0.5"/>
<path d="M250 40 L214 150 M258 44 L234 150" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round" opacity="0.35"/>
</g>`;

  // Iron glazing bars (clipped to the arch), then the frame, finial and sill bars.
  const bars = `<g clip-path="url(#gh-arch)">
${iron("M136 14 V196 M200 14 V196 M264 14 V196", 4)}
${iron("M72 62 H328 M72 148 H328", 3.6)}
${iron("M72 104 H328", 5.4)}
${iron("M100 104 Q104 76 136 68 M300 104 Q296 76 264 68", 3)}
</g>
${iron(ARCH, 8)}
<rect x="62" y="98" width="20" height="10" rx="2.4" fill="${C.board}" stroke="${C.ink}" stroke-width="1.6"/>
<rect x="318" y="98" width="20" height="10" rx="2.4" fill="${C.board}" stroke="${C.ink}" stroke-width="1.6"/>
<circle cx="72" cy="103" r="2.2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1"/>
<circle cx="328" cy="103" r="2.2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1"/>
${iron("M200 20 V10", 2.6)}
<circle cx="200" cy="10.4" r="3.5" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.4"/>
<circle cx="199" cy="9.4" r="1.1" fill="${C.ochreLight}"/>
${iron("M64 190 H336", 6)}`;

  // Tiled floor: warm stone bands, then a quiet woven mat and the soft morning light pool in the stage zone.
  const tileRows = [[196, 208, [58, 152, 246, 338]], [208, 224, [22, 108, 196, 286, 372]], [224, 244, [70, 162, 252, 342]], [244, 268, [34, 124, 212, 302, 390]], [268, 296, [80, 172, 262, 352]]];
  const floor = `<g>
<rect x="0" y="194" width="${W}" height="${H - 194}" fill="url(#gh-floor)"/>
${flat([P("M0 196 H58 L64 208 H0 Z", C.ochreLight, { opacity: 0.2 }), P("M342 224 H400 V244 H336 Z", C.greenLight, { opacity: 0.16 }), P("M0 244 H70 L80 268 H0 Z", C.greenLight, { opacity: 0.14 }), P("M302 268 H400 V296 H318 Z", C.ochreLight, { opacity: 0.16 })])}
${tileRows.slice(1).map(([y]) => `<path d="M0 ${y} H${W}" stroke="${C.ochreDeep}" stroke-width="1.3" opacity="0.38"/>`).join("")}
${tileRows.map(([y0, y1, xs]) => xs.map((x) => `<path d="M${x} ${y0} V${y1}" stroke="${C.ochreDeep}" stroke-width="1.1" opacity="0.32"/>`).join("")).join("")}
<rect x="0" y="194" width="${W}" height="4" fill="${C.ink}" opacity="0.22"/>
${halftoneFade(0, 204, W, 96, "down", 0.2)}
</g>`;

  const mat = `<g>
<ellipse class="pulse" cx="200" cy="237" rx="148" ry="52" fill="url(#glowCream)" opacity="0.55"/>
${ink([E(200, 243, 98, 27, "#EADCC0")], { w: 1.4 })}
${flat([E(200, 243, 86, 22.4, C.paper, { opacity: 0.55 }), E(200, 243, 64, 15.6, C.cream, { opacity: 0.42 })])}
<ellipse cx="200" cy="243" rx="86" ry="22.6" fill="none" stroke="${C.ochre}" stroke-width="1.9" stroke-dasharray="7 5" opacity="0.6"/>
<ellipse cx="200" cy="243" rx="72" ry="18" fill="none" stroke="${C.green}" stroke-width="1.4" stroke-dasharray="3 5" opacity="0.45"/>
</g>`;

  // Morning sunbeams slanting from the arch onto the floor.
  const beams = `<g opacity="0.85">
<path d="M236 30 L262 38 L178 262 L116 250 Z" fill="${C.cream}" opacity="0.13"/>
<path d="M258 40 L276 50 L240 258 L200 254 Z" fill="${C.cream}" opacity="0.1"/>
<path d="M212 28 L228 31 L138 246 L114 240 Z" fill="${C.ochreLight}" opacity="0.1"/>
</g>`;

  // Left: a tall fern in a terracotta pot, and a small foreground pot.
  const fernFronds = [
    leaf(0, 0, 50, 12, -46, C.greenLight), leaf(0, 0, 64, 14, -30, C.greenDark),
    leaf(0, 0, 74, 15, -14, C.green), leaf(0, 0, 80, 16, 2, C.greenDark),
    leaf(0, 0, 72, 15, 17, C.green), leaf(0, 0, 58, 13, 32, C.greenLight),
    leaf(0, 0, 42, 11, 46, C.green),
  ];
  const fern = `<g>
${placed(fernFronds, 40, 212, { cls: "sway", w: 1.6 })}
<path d="M40 214 Q32 196 27 184 M40 214 Q27 202 19 194 M40 214 Q52 198 60 188" fill="none" stroke="${C.greenDark}" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
${pot("gh-potA", 40, 205, 44, 38, 36, 8.5)}
</g>`;

  const littlePlant = placed([
    leaf(0, 0, 28, 8.5, -32, C.green), leaf(0, 0, 34, 9, -4, C.greenDark),
    leaf(0, 0, 30, 8.5, 14, C.greenLight), leaf(0, 0, 22, 7.5, 36, C.green),
  ], 80, 268, { cls: "sway", w: 1.4 });
  const smallPot = `<g>${littlePlant}${pot("gh-potB", 80, 263, 30, 26, 25, 7)}</g>`;

  // Right: low bench with the glass-topped beetle specimen box, the open field notebook and the potted shrub.
  const boxBeetles = `${beetle(327, 197.4, 0.3, C.ink)}${beetle(344, 196.8, 0.32, C.ochreDeep)}${beetle(361, 197.6, 0.3, C.greenDark)}`;
  const box = `<g>
<ellipse cx="344" cy="219" rx="37" ry="3.8" fill="${C.ink}" opacity="0.2"/>
${ink([P("M316 190 H372 L376 202 H312 Z", C.paperShade)], { w: 1.5 })}
${boxBeetles}
<path d="M316 190 H372 L376 202 H312 Z" fill="${C.glass}" opacity="0.42"/>
<path d="M320 192.6 H334 L325 199.6 H313.6 Z" fill="${C.cream}" opacity="0.55"/>
${ink([P("M316 190 H372 L376 202 H312 Z", "none")], { w: 1.4 })}
${ink([R(312, 202, 64, 14.5, 2, C.wood)], { w: 1.8 })}
<rect x="314.4" y="212.6" width="59" height="2.4" fill="${C.woodDark}" opacity="0.65"/>
<circle cx="315.4" cy="205" r="1.6" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.7"/>
<circle cx="372.6" cy="205" r="1.6" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.7"/>
${ink([R(332, 204.2, 25, 8.6, 1.4, C.cream)], { w: 1 })}
<text x="344.5" y="210.6" text-anchor="middle" font-family="${FONT}" font-size="5.6" font-style="italic" fill="${C.ink}">Fig. 5</text>
</g>`;

  const bench = `<g>
<ellipse cx="345" cy="259" rx="44" ry="5" fill="${C.ink}" opacity="0.15"/>
${ink([R(303, 217.6, 86, 6, 2.2, C.wood), R(311, 229, 6, 28, 1.6, C.woodDark), R(375, 229, 6, 28, 1.6, C.woodDark), R(312, 225, 68, 6, 1.4, C.woodDark)], { w: 1.6 })}
<path d="M306 219.6 H386" stroke="${C.ochreLight}" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
</g>`;

  // The potted shrub whose branch carries the finch.
  const branch = `M381 252 C387 232 388 208 386 186 C384 172 378 166 366 164 C352 162 340 167 330 162 C322 159 316 158 310 153`;
  const branchLeaves = [
    leaf(350, 163, 10, 3.6, -38, C.green), leaf(346, 165, 10, 3.6, 62, C.greenDark),
    leaf(320, 160, 10, 3.6, -52, C.green), leaf(316, 157, 9, 3.2, 40, C.greenLight),
    leaf(388, 214, 12, 4, 64, C.green), leaf(386, 199, 11, 3.8, -58, C.greenLight),
    leaf(386, 234, 12, 4, -52, C.greenDark),
  ];
  const shrub = `<g>
<path d="${branch}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${branch}" fill="none" stroke="${C.woodDark}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="${branch}" fill="none" stroke="${C.wood}" stroke-width="1.1" stroke-linecap="round" opacity="0.6"/>
${ink(branchLeaves, { w: 1.3 })}
</g>`;

  // The finch (local origin at its feet, facing left) bobs gently on the branch.
  const finch = `<g class="bob-a"><g transform="translate(338 164)">
${ink([
    P("M5 -9 C10 -10.5 14 -12.5 17.5 -13.5 C16.5 -9 14 -6 10.5 -5 C8 -4.8 6 -6 5 -7 Z", C.inkSoft),
    E(0, -8.6, 8, 6, C.ochreDeep),
    P("M-1 -11.4 C4 -12.6 8.4 -9.6 8 -6.4 C5 -4.2 1 -6 -1 -9 Z", C.woodDark),
    O(-6.8, -13.6, 4.7, C.ochreDeep),
    P("M-10.4 -15.4 C-9 -18.6 -4 -18.4 -2.2 -16.2 C-5.4 -16.6 -8 -15.6 -10.4 -14.2 Z", C.woodDark),
    P("M-10.8 -15 L-16 -13.4 L-10.6 -11.4 Z", C.inkSoft),
  ], { w: 1.3 })}
${flat([E(-1.6, -6.4, 5, 3.5, C.ochreLight, { opacity: 0.85 }), L("M-1.8 -3 V0 M1.8 -3 V0", C.ink, 1.2)])}
<circle cx="-7.4" cy="-13.8" r="1.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.7"/>
<circle cx="-7.8" cy="-13.8" r="0.75" fill="${C.ink}"/>
<path d="M-11.2 -14.4 L-13.2 -13.6" fill="none" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round"/>
</g></g>`;

  // Open field notebook on the floor, with a pencil sketch and a ribbon.
  const notebook = `<g transform="rotate(-7 330 264)">
<ellipse cx="330" cy="279" rx="35" ry="4.6" fill="${C.ink}" opacity="0.16"/>
${ink([P("M296 247 L362 247 L366 274 L293 274 Z", C.burgundy)], { w: 1.6 })}
${ink([P("M298 248 Q313 244 329 248 L329 271 Q313 267 296 271 Z", C.cream), P("M329 248 Q345 244 360 248 L363 271 Q345 267 329 271 Z", C.cream)], { w: 1.4 })}
<path d="M329 248 V271" fill="none" stroke="${C.ink}" stroke-width="1.1" opacity="0.45"/>
<path d="M302 254 Q312 252 324 254 M302 258 Q312 256.4 322 258 M302 262 Q310 260.8 318 262" fill="none" stroke="${C.inkSoft}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
<circle cx="311" cy="264.4" r="2.2" fill="none" stroke="${C.greenDark}" stroke-width="1"/>
<path d="M311 266.6 L311 270 M311 268.4 L308.4 267 M311 269 L313.6 267.8" fill="none" stroke="${C.greenDark}" stroke-width="0.9" stroke-linecap="round"/>
<path d="M334 254 Q344 252 356 254.4 M334 258.4 Q343 256.8 353 258.8" fill="none" stroke="${C.inkSoft}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
<path d="M336 265.6 Q342 259.4 352 260.4 Q354 263.6 349 265.6 Q343 267.4 338 268.6 Z" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M352 260.4 L356.6 263.2 L351.4 264.2" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="344.6" cy="262.6" r="0.9" fill="${C.ink}"/>
<path d="M329 271 L331.6 278.6 L328.8 277.4 L326.4 278.6 Z" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.8"/>
</g>`;

  const shrubPot = pot("gh-potC", 380, 254, 33, 28, 29, 8.5);

  // Drifting pollen and motes in the morning light.
  const motes = `<g>
<circle class="mote" cx="128" cy="88" r="1.7" fill="${C.cream}"/>
<circle class="mote mote-b" cx="172" cy="60" r="1.3" fill="${C.ochreLight}"/>
<circle class="mote mote-c" cx="212" cy="90" r="1.5" fill="${C.cream}"/>
<circle class="mote" cx="270" cy="76" r="1.9" fill="${C.ochreLight}"/>
<circle class="mote mote-b" cx="296" cy="118" r="1.3" fill="${C.cream}"/>
<circle class="mote mote-c" cx="118" cy="140" r="1.5" fill="${C.cream}"/>
<circle class="mote" cx="150" cy="116" r="1.2" fill="${C.ochreLight}"/>
<circle class="mote mote-b" cx="242" cy="128" r="1.4" fill="${C.cream}"/>
<circle class="mote mote-c" cx="284" cy="166" r="1.4" fill="${C.cream}"/>
<circle class="mote" cx="262" cy="204" r="1.8" fill="${C.ochreLight}"/>
<circle class="mote mote-b" cx="136" cy="212" r="1.4" fill="${C.cream}"/>
<circle class="mote mote-c" cx="308" cy="212" r="1.3" fill="${C.cream}"/>
<circle class="mote" cx="96" cy="176" r="1.3" fill="${C.cream}"/>
</g>`;

  return svgDoc(`0 0 ${W} ${H}`, `${defs}
${wall}
${wainscot}
${sheet1}
${sheet2}
${sheet3}
${sheet4}
${glass}
${bars}
${floor}
${mat}
${beams}
${fern}
${smallPot}
${bench}
${shrub}
${shrubPot}
${box}
${finch}
${notebook}
${motes}
${printOverlay(W, H)}
${sceneCss()}`);
}
