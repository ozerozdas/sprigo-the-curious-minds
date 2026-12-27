// The Orchard: Isaac's bright-day plate in the Curious Minds encyclopedia.
// A large old apple tree frames the left side, its canopy holding apples and swaying sprigs, with one apple
// caught mid-fall. A warm garden wall on the right holds an arched window where a glass prism splits a beam of
// sunlight into a soft muted spectrum. A small reflecting telescope stands on its pedestal under the tree and a
// parchment "Fig. 1" orbit sketch lies on a wooden garden bench. Light: bright afternoon day.
import {
  C, FONT, P, E, O, R, L, ink, flat, leaf, oval, wobble, placed,
  sceneDefs, printOverlay, halftoneFade, sceneCss, svgDoc, r1,
} from "../lib.mjs";

const W = 400, H = 300;
const APPLE = C.burgundy;

/** A fresh apple around (x, y): burgundy body, stem, green leaf and a gouache highlight. */
const apple = (x, y, s = 1, rot = 0) => placed([
  P("M0 -4.6 C-2.2 -7.6 -8 -6.9 -8.4 -0.9 C-9 4.8 -4.8 9 0 9 C4.8 9 9 4.8 8.4 -0.9 C8 -6.9 2.2 -7.6 0 -4.6 Z", APPLE),
  L("M0 -4.4 Q-0.4 -8.2 2.2 -10.2", C.ink, 1.5),
  P("M2.6 -9.4 Q6.4 -12.6 9.4 -9.6 Q6.2 -6.6 2.6 -9.4 Z", C.green),
  L("M-5.6 -1.4 Q-6.4 2.2 -4.4 4.8", C.burgundyLight, 1.8, { opacity: 0.95 }),
], x, y, { s, rot, w: 1.4 });

/** A soft painterly cloud built from absolute coordinates (so the drifting group carries no transform). */
const cloud = (cx, cy, s, cls = "") => {
  const q = (x, y) => `${r1(cx + x * s)} ${r1(cy + y * s)}`;
  return `<g class="${cls}"><path d="M${q(-27, 0)} Q${q(-31, -8)} ${q(-19, -10)} Q${q(-16, -20)} ${q(-4, -16)} Q${q(7, -25)} ${q(16, -13)} Q${q(28, -12)} ${q(27, -3)} Q${q(28, 0)} ${q(22, 0)} Z" fill="#F8F2E2" opacity="0.93"/>
<path d="M${q(-19, -1.5)} H${q(18, -1.5)}" stroke="${C.paperShade}" stroke-width="${r1(2.4 * s)}" stroke-linecap="round" opacity="0.65"/>
<path d="M${q(-12, -9)} Q${q(-7, -13)} ${q(-2, -11)}" fill="none" stroke="${C.cream}" stroke-width="${r1(2 * s)}" stroke-linecap="round" opacity="0.9"/></g>`;
};

/** A little distant orchard tree on the hedge line (soft, un-outlined, to sit behind the stage). */
const farTree = (x, y, r, c) => `<g opacity="0.9"><rect x="${r1(x - 1.6)}" y="${y}" width="3.2" height="${r1(r * 0.95)}" fill="${C.inkSoft}" opacity="0.5"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/></g>`;

/** A small ox-eye daisy for the foreground grass. */
const daisy = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
<path d="M0 0 Q-1.5 6 -0.5 11" fill="none" stroke="${C.greenDark}" stroke-width="1.4" stroke-linecap="round"/>
${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4.2" rx="2.2" ry="3.3" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.8" transform="rotate(${a})"/>`).join("")}
<circle r="1.9" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.8"/></g>`;

/** A tuft of grass blades rooted at (x, y). */
const tuft = (x, y, s = 1, col = C.greenDark) => `<path d="M${r1(x - 5 * s)} ${y} Q${r1(x - 4.4 * s)} ${r1(y - 6 * s)} ${r1(x - 2.4 * s)} ${r1(y - 9 * s)} M${x} ${y} Q${r1(x - 0.4 * s)} ${r1(y - 6 * s)} ${r1(x + 0.4 * s)} ${r1(y - 12 * s)} M${r1(x + 3.6 * s)} ${y} Q${r1(x + 4.4 * s)} ${r1(y - 6 * s)} ${r1(x + 7.6 * s)} ${r1(y - 8 * s)}" fill="none" stroke="${col}" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>`;

// Canopy clumps: [cx, cy, rx, ry, seed, layer] — layer 0 dark back, 1 green mid; lights are added apart.
const CAN = [
  [22, 62, 40, 34, 3, 0],
  [74, 48, 44, 33, 5, 0],
  [112, 74, 30, 25, 8, 0],
  [12, 94, 26, 24, 11, 1],
  [56, 94, 38, 28, 13, 1],
  [88, 102, 22, 18, 17, 1],
];
const CAN_D = CAN.map(([cx, cy, rx, ry, sd]) => oval(cx, cy, rx, ry, sd, { amp: 0.06, n: 9 }));
const LIGHTS = [
  [28, 50, 22, 14, 21],
  [74, 38, 24, 14, 23],
  [106, 68, 14, 10, 25],
  [50, 82, 22, 11, 27],
];

export default function orchard() {
  const defs = `<defs>${sceneDefs(23)}
<linearGradient id="or-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFD7D1"/><stop offset="0.55" stop-color="#E6E2CC"/><stop offset="1" stop-color="${C.paper}"/></linearGradient>
<linearGradient id="or-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A6B77F"/><stop offset="0.42" stop-color="${C.green}"/><stop offset="1" stop-color="#557045"/></linearGradient>
<clipPath id="or-canopy">${CAN_D.map((d) => `<path d="${d}"/>`).join("")}</clipPath>
</defs>`;

  // ---- sky: pale daylight, a soft sun with fine rays, two drifting clouds ----
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    return `<path d="M${r1(250 + Math.cos(a) * 23)} ${r1(44 + Math.sin(a) * 23)} L${r1(250 + Math.cos(a) * 28.5)} ${r1(44 + Math.sin(a) * 28.5)}" stroke="${C.ochreDeep}" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>`;
  }).join("");
  const sky = `<rect width="${W}" height="${H}" fill="url(#or-sky)"/>
<circle class="pulse" cx="250" cy="44" r="62" fill="url(#glow)" opacity="0.55"/>
<circle cx="250" cy="44" r="18" fill="#F2D792" stroke="${C.ochreDeep}" stroke-width="1.5"/>
<circle cx="250" cy="44" r="12.4" fill="#F9E9B8" opacity="0.85"/>
${rays}
${cloud(178, 48, 0.92, "or-cloud")}
${cloud(304, 31, 1, "or-cloud or-cloud-2")}
${cloud(124, 86, 0.62, "or-cloud or-cloud-2")}
${cloud(228, 92, 0.55, "or-cloud")}
${halftoneFade(0, 0, W, 86, "down", 0.12)}`;

  // ---- distant hedge and orchard trees behind the stage ----
  const hedge = `<g>
<path d="M96 200 Q150 178 210 188 Q262 172 322 188 L400 186 V204 H96 Z" fill="#A6B788"/>
<path d="M118 200 Q166 184 214 192 Q262 180 318 194 L318 204 H118 Z" fill="#8FA47A" opacity="0.85"/>
${farTree(146, 178, 10, "#9CB181")}
${farTree(160, 173, 12, "#93A87E")}
${farTree(175, 175, 10, "#A6B788")}
${farTree(190, 170, 13, "#93A87E")}
${farTree(206, 174, 10, "#9CB181")}
${farTree(220, 171, 12, "#A6B788")}
${farTree(236, 175, 10, "#93A87E")}
${farTree(251, 172, 11, "#9CB181")}
${farTree(266, 176, 9, "#A6B788")}
${farTree(279, 173, 8, "#93A87E")}
</g>`;

  // ---- garden wall with the arched window and the prism experiment ----
  // Muted spectrum bands (red ochre -> violet), soft and chalky rather than neon.
  const BANDS = ["#A9525A", "#C8963E", "#E0BA70", "#9DB07F", "#3B5578", "#7C6B8A"];
  const bands = BANDS.map((col, i) => {
    const y0 = 132 + i * 8;
    return `<path d="M355.6 158.4 L396 ${r1(y0)} L396 ${r1(y0 + 8)} L355.6 161.4 Z" fill="${col}" opacity="0.8"/>`;
  }).join("");
  const wall = `<g>
${ink([P(wobble("M292 110 L400 110 L400 204 L292 204 Z", 31, 0.6), "#E7D7B6")], { w: 1.9 })}
<rect x="292" y="111" width="108" height="8" fill="${C.ink}" opacity="0.14"/>
<rect x="384" y="112" width="16" height="92" fill="url(#hatch)" opacity="0.32"/>
<rect x="292" y="180" width="108" height="24" fill="url(#hatch-dense)" opacity="0.24"/>
<path d="M298 126 Q310 122 318 128 M390 132 Q394 144 388 156 M300 170 Q312 166 322 172" fill="none" stroke="${C.paperShade}" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
${ink([R(286, 102, 118, 10, 2.5, "#EFE2C6")], { w: 1.8 })}
<path d="M289 112.6 H400" stroke="${C.ink}" stroke-width="1.4" opacity="0.32"/>
<path d="M292 103.6 H380" stroke="${C.cream}" stroke-width="1.6" opacity="0.65" stroke-linecap="round"/>
<!-- arched window onto the bright sky -->
${flat([P("M306 160 V132 Q306 114 336 114 Q366 114 366 132 V160 Z", "#D6E6DD")])}
<path d="M306 152 Q326 144 344 151 Q355 147 366 150 V160 H306 Z" fill="#B9CDB4" opacity="0.85"/>
<path d="M311 127 Q317 119 327 116.6" fill="none" stroke="${C.cream}" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
<path d="M306 160 V132 Q306 114 336 114 Q366 114 366 132 V160 Z" fill="none" stroke="${C.wood}" stroke-width="6"/>
<path d="M306 160 V132 Q306 114 336 114 Q366 114 366 132 V160 Z" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
<path d="M336 114 V160 M306 139 H366" fill="none" stroke="${C.wood}" stroke-width="4"/>
<path d="M336 114 V160 M306 139 H366" fill="none" stroke="${C.ink}" stroke-width="1"/>
<!-- sunbeam falling onto the prism -->
<path d="M290.4 95.9 L337.4 153.9 L344.6 148.1 L297.6 90.1 Z" fill="${C.cream}" opacity="0.38"/>
<path d="M292.5 94.2 L339.5 152.2 L342.5 149.8 L295.5 91.8 Z" fill="${C.cream}" opacity="0.92"/>
<!-- stone sill -->
${ink([R(299, 160, 80, 7.5, 2.5, "#EFE2C6")], { w: 1.7 })}
<rect x="302" y="167" width="74" height="2.6" rx="1" fill="${C.ink}" opacity="0.2"/>
<!-- the split spectrum, soft and chalky -->
<path d="M356 158 L397 123 L397 191 L356 162 Z" fill="${C.cream}" opacity="0.3"/>
${bands}
${ink([P("M346 147 L356.4 165 L335.6 165 Z", C.glass)], { w: 1.7 })}
<path d="M345.4 150.4 L341.6 162.2" fill="none" stroke="${C.cream}" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>
<path d="M342 160.4 H353" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.6"/>
<path d="M344.6 143.4 L342.8 141.2 M347.4 143.4 L349.2 141.2 M346 142.4 V139.4" fill="none" stroke="${C.ochreLight}" stroke-width="1.3" stroke-linecap="round"/>
<text x="352" y="191" text-anchor="middle" font-family="${FONT}" font-size="6.6" font-style="italic" fill="${C.inkSoft}" opacity="0.9">Fig. 2.</text>
<circle class="mote" cx="312" cy="118" r="1.6" fill="${C.cream}" opacity="0.85"/>
<circle class="mote mote-b" cx="325" cy="132" r="1.2" fill="${C.cream}" opacity="0.85"/>
<circle class="mote mote-c" cx="303" cy="110" r="1.4" fill="${C.cream}" opacity="0.85"/>
</g>`;

  // ---- lawn: bright grass, soft mowing sweeps and a quiet sunlit clearing in the stage zone ----
  const lawn = wobble("M-4 197 Q60 190 130 195 Q200 190 280 195 Q340 191 404 195 L404 304 L-4 304 Z", 41, 0.8);
  const grass = `<g>
<path d="${lawn}" fill="url(#or-grass)"/>
<path d="M0 197 Q60 190 130 195 Q200 190 280 195 Q340 191 400 195" fill="none" stroke="#7C9462" stroke-width="1.3" opacity="0.55"/>
<g opacity="0.55">
<path d="M0 212 Q200 200 400 214 L400 228 Q200 214 0 226 Z" fill="#B5C58E" opacity="0.32"/>
<path d="M0 242 Q200 228 400 244 L400 262 Q200 246 0 260 Z" fill="#57724A" opacity="0.26"/>
<path d="M0 274 Q200 258 400 276 L400 304 L0 304 Z" fill="#4D6842" opacity="0.3"/>
</g>
<ellipse cx="200" cy="242" rx="110" ry="30" fill="${C.ochreLight}" opacity="0.13"/>
${halftoneFade(0, 264, W, 36, "down", 0.2)}
</g>`;

  // ---- the big apple tree, left: bark, shadow, canopy clumps, leaves and apples ----
  const backClumps = CAN.filter((c) => c[5] === 0).map((c, i) => ink([P(CAN_D[i], C.greenDark)], { w: 2 }));
  const midClumps = CAN.map((c, i) => (c[5] === 1 ? ink([P(CAN_D[i], C.green)], { w: 1.9 }) : ""));
  const lightClumps = flat(LIGHTS.map(([cx, cy, rx, ry, sd]) => P(oval(cx, cy, rx, ry, sd, { amp: 0.08, n: 8 }), C.greenLight, { opacity: 0.8 })));
  const tree = `<g>
<ellipse cx="47" cy="262" rx="42" ry="7.5" fill="${C.ink}" opacity="0.16"/>
${ink([P(wobble("M27 256 C33 230 35 200 34 112 L62 112 C60 190 62 228 69 258 C56 264 39 262 27 256 Z", 37, 0.8), C.woodDark)], { w: 2 })}
<path d="M40 250 C43 226 42 190 41 150 M52 252 C50 226 51 190 51 150" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.42"/>
<path d="M45 246 C47 222 46 190 46 152" fill="none" stroke="${C.wood}" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
<path d="M58 246 C58 220 57 184 58 136" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" opacity="0.3"/>
<ellipse cx="50" cy="208" rx="3.4" ry="5.4" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity="0.5"/>
<circle cx="50" cy="208" r="1.3" fill="${C.ink}" opacity="0.4"/>
${backClumps.join("")}
${midClumps.join("")}
${lightClumps}
<g clip-path="url(#or-canopy)">
<rect x="58" y="8" width="94" height="122" fill="url(#hatch)" opacity="0.3"/>
<path d="M-10 98 Q60 112 144 94 L152 130 L-10 130 Z" fill="${C.greenDark}" opacity="0.42"/>
<path d="M68 30 Q84 20 102 22" fill="none" stroke="${C.cream}" stroke-width="2.6" stroke-linecap="round" opacity="0.35"/>
</g>
${ink([
  leaf(70, 20, 16, 6.4, 4, C.green),
  leaf(104, 28, 17, 6.6, 30, C.greenLight),
  leaf(134, 60, 17, 6.6, 54, C.green),
  leaf(140, 82, 17, 6.6, 82, C.greenDark),
  leaf(134, 100, 16, 6.4, 112, C.green),
  leaf(104, 114, 16, 6.4, 148, C.greenDark),
  leaf(72, 120, 17, 6.6, 176, C.green),
  leaf(28, 118, 17, 6.6, 205, C.greenDark),
  leaf(2, 86, 17, 6.6, 275, C.green),
  leaf(6, 36, 17, 6.6, -44, C.green),
  leaf(32, 25, 15, 6.2, -14, C.greenLight),
], { w: 1.3 })}
${apple(38, 56, 0.95, -8)}
${apple(80, 42, 0.9, 6)}
${apple(104, 66, 0.88, 10)}
${apple(58, 86, 1, -4)}
${apple(22, 86, 0.92, 7)}
${apple(118, 84, 0.8, -10)}
${apple(70, 72, 0.74, 14)}
<g class="sway">
<path d="M104 121 Q110 112 112 100" fill="none" stroke="${C.woodDark}" stroke-width="2.6" stroke-linecap="round"/>
${ink([leaf(108, 112, 14, 5.4, 60, C.green), leaf(112, 104, 15, 5.6, 24, C.greenLight), leaf(112, 101, 13, 5.2, -18, C.greenDark)], { w: 1.2 })}
${apple(110, 110, 0.62, 8)}
</g>
<g class="sway">
<path d="M18 122 Q14 112 10 102" fill="none" stroke="${C.woodDark}" stroke-width="2.6" stroke-linecap="round"/>
${ink([leaf(14, 112, 14, 5.4, -58, C.green), leaf(10, 104, 15, 5.6, -26, C.greenLight), leaf(9, 100, 13, 5.2, 18, C.green)], { w: 1.2 })}
</g>
${ink([P("M12 264 Q44 248 84 264 Q44 271 12 264 Z", C.green)], { w: 1.5 })}
${tuft(24, 262, 0.9)}
${tuft(64, 262, 0.8)}
</g>`;

  // ---- the falling apple under the canopy, with a dotted trail above it ----
  const falling = `<g>
<circle cx="93" cy="125" r="1.1" fill="${C.inkSoft}" opacity="0.35"/>
<circle cx="92" cy="132" r="1.3" fill="${C.inkSoft}" opacity="0.35"/>
<circle cx="91" cy="139" r="1" fill="${C.inkSoft}" opacity="0.35"/>
<g class="or-fall">${apple(88, 150, 0.95, -10)}</g>
</g>`;

  // ---- reflecting telescope on a turned pedestal, under the tree ----
  const tube = placed([
    P("M-6.4 3 L-6.4 -30 L6.4 -30 L6.4 3 Z", C.ochre),
    P("M-6.4 -30 L-6.4 -23 L6.4 -23 L6.4 -30 Z", C.ochreDeep),
    P("M-6.4 -7 L-6.4 -3 L6.4 -3 L6.4 -7 Z", C.ochreDeep),
    L("M-3.6 -21 L-3.6 -8", C.ochreLight, 2, { opacity: 0.8 }),
    R(-8, -38, 16, 8.4, 2.6, C.ochreDeep),
    E(0, -37.6, 5.4, 2.2, C.navyDeep),
    R(-3.2, 3, 6.4, 8, 2.2, C.ochre),
    E(0, 11, 2.4, 1.2, C.navyDeep),
  ], 68, 254, { rot: 56, w: 1.6 });
  const telescope = `<g>
<ellipse cx="68" cy="286" rx="22" ry="4.6" fill="${C.ink}" opacity="0.17"/>
${ink([E(68, 283, 17, 4.6, C.woodDark)], { w: 1.6 })}
${ink([R(64.4, 258, 7.2, 26, 2.2, C.wood)], { w: 1.6 })}
<path d="M66.4 262 V280" fill="none" stroke="${C.ochreLight}" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>
<path d="M60 276 Q68 278 76 276" fill="none" stroke="${C.ink}" stroke-width="1.1" opacity="0.45"/>
${tube}
${ink([O(68, 254, 4.6, C.ochre)], { w: 1.4 })}
<circle cx="66.6" cy="252.6" r="1.4" fill="${C.ochreLight}"/>
</g>`;

  // ---- wooden garden bench, right foreground, with the "Fig. 1" orbit sketch on parchment ----
  const parchment = `<g transform="translate(343 245) rotate(-5)">
${ink([P("M-34 -11 L27 -12 L33 2 L30 13 L-32 13 Z", C.paper)], { w: 1.5 })}
<path d="M27 -12 L33 2 L26 2.6 Z" fill="${C.paperShade}" stroke="${C.ink}" stroke-width="1"/>
<path d="M-32 11.4 L29 11.4" stroke="${C.paperShade}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
<path d="M-31 -7 H-9" stroke="${C.inkSoft}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
<ellipse cx="-8" cy="1.5" rx="21" ry="6.6" fill="none" stroke="${C.ink}" stroke-width="1" stroke-dasharray="2.2 1.9" transform="rotate(-6 -8 1.5)"/>
<circle cx="-12" cy="1.8" r="3.5" fill="${APPLE}" stroke="${C.ink}" stroke-width="0.9"/>
<path d="M-12 1.6 Q-11.8 -0.8 -10.2 -1.6" fill="none" stroke="${C.ink}" stroke-width="0.9" stroke-linecap="round"/>
<path d="M9 -3.6 L11.4 -4.6 L9.2 -5.4" fill="none" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<circle cx="7.6" cy="-3.4" r="2.3" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="0.9"/>
<circle cx="-8" cy="1.5" r="0.7" fill="${C.ink}"/>
<text x="17" y="10" text-anchor="middle" font-family="${FONT}" font-size="5.4" font-style="italic" fill="${C.inkSoft}">Fig. 1.</text>
</g>`;
  const bench = `<g>
<ellipse cx="346" cy="288" rx="50" ry="5.5" fill="${C.ink}" opacity="0.16"/>
${ink([P("M306 264 L316 263 L316 288 L306 288 Z", C.woodDark), P("M376 257 L386 256 L386 286 L376 286 Z", C.woodDark)], { w: 1.7 })}
<path d="M309 268 V283 M379 262 V280" fill="none" stroke="${C.ochreLight}" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>
${ink([P("M304 258 L390 250 L390 258 L304 266 Z", C.woodDark)], { w: 1.8 })}
${ink([P("M298 241 L384 234 L390 250 L304 258 Z", C.wood)], { w: 1.8 })}
<path d="M301 246 L387 239 M302.6 251.6 L389 244.6" fill="none" stroke="${C.ink}" stroke-width="0.9" opacity="0.32"/>
<path d="M300 243.2 L381 236.6" fill="none" stroke="${C.ochreLight}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
${parchment}
</g>`;

  // ---- foreground grass: tufts, daisies and a few clover dots, kept off the stage centre ----
  const foreground = `<g>
${falling}
${tuft(8, 268, 1)}
${tuft(24, 294, 0.95, C.green)}
${tuft(58, 292, 1.1)}
${tuft(96, 274, 0.85)}
${tuft(102, 232, 0.7, C.green)}
${tuft(392, 268, 0.9)}
${tuft(298, 276, 0.8)}
${tuft(368, 292, 0.85)}
${tuft(330, 222, 0.6, C.green)}
${daisy(14, 274, 0.9)}
${daisy(40, 286, 1)}
${daisy(84, 292, 0.9)}
${daisy(392, 288, 0.95)}
${daisy(300, 292, 0.85)}
${daisy(316, 214, 0.7)}
<g fill="${C.cream}" opacity="0.7"><circle cx="70" cy="286" r="1.1"/><circle cx="6" cy="290" r="1"/><circle cx="398" cy="242" r="1.1"/><circle cx="104" cy="212" r="1"/></g>
</g>`;

  const css = sceneCss(`
    .or-cloud, .or-fall { transform-box: fill-box; transform-origin: center; }
    @media (prefers-reduced-motion: no-preference) {
      .or-cloud { animation: or-drift 34s ease-in-out infinite alternate; }
      .or-cloud-2 { animation: or-drift 46s ease-in-out infinite alternate-reverse; }
      .or-fall { animation: or-fall 3.8s ease-in-out infinite; }
    }
    @keyframes or-drift { from { transform: translateX(-10px); } to { transform: translateX(14px); } }
    @keyframes or-fall { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(7px); } }`);

  return svgDoc(`0 0 ${W} ${H}`, `${defs}
${sky}
${hedge}
${wall}
${grass}
${tree}
${telescope}
${bench}
${foreground}
${printOverlay(W, H)}
${css}`);
}
