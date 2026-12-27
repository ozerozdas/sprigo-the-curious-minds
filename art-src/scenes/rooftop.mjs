// The Rooftop Observatory: Galileo's plate in the Curious Minds encyclopedia — the only night scene of the set.
// A deep navy sky seen through a great arched stone loggia: a detailed full moon (upper left), Jupiter with its
// four moons strung out in a line (upper right), and the terracotta roofs of an Italian town beyond a stone
// balustrade. On the tiled roof terrace: a brass armillary sphere on a turned stand (left) and a small wooden table
// (right) with a parchment of moon-phase sketches ("Fig. 1–3") and a lit candle. The stage zone stays quiet.
// Light: deep night, cool moonlight through the arch and one warm candle-glow accent.
import { C, FONT, P, E, O, R, L, ink, flat, sceneDefs, printOverlay, stars, halftoneFade, sceneCss, svgDoc, r1, wobble, leaf, sparklePath } from "../lib.mjs";

const W = 400, H = 300;

// Local in-between tones: night-tinted stone, terracotta and roof reds.
const STONE_LIGHT = "#7386AB";
const STONE_DEEP = "#1B2946";
const TILE_LIGHT = "#A96146";
const TILE_GROUT = "#4C2620";
const ROOF = "#8A4A36";
const ROOF_DARK = "#4E2B2C";
const TOWER = "#4A3044";

const ARCH = "M100 184 V122 A100 100 0 0 1 300 122 V184 Z";
const WALL = "M0 0 H400 V184 H300 V122 A100 100 0 0 0 100 122 V184 H0 Z";

export default function rooftop() {
  const defs = `<defs>${sceneDefs(33)}
<linearGradient id="rf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.navyDeep}"/><stop offset="0.55" stop-color="${C.navy}"/><stop offset="1" stop-color="#2C4466"/></linearGradient>
<linearGradient id="rf-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2A46"/><stop offset="1" stop-color="#2C3E61"/></linearGradient>
<linearGradient id="rf-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A4B34"/><stop offset="0.6" stop-color="#7A4030"/><stop offset="1" stop-color="#5A2C24"/></linearGradient>
<radialGradient id="rf-halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.cream}" stop-opacity="0.55"/><stop offset="0.5" stop-color="${C.ochreLight}" stop-opacity="0.16"/><stop offset="1" stop-color="${C.ochreLight}" stop-opacity="0"/></radialGradient>
<clipPath id="rf-arch"><path d="${ARCH}"/></clipPath>
<clipPath id="rf-wallshape"><path d="${WALL}"/></clipPath>
<clipPath id="rf-moon"><circle cx="150" cy="64" r="24"/></clipPath>
</defs>`;

  // ---- sky, moon, Jupiter, stars --------------------------------------------------------------
  const sky = `<rect width="${W}" height="${H}" fill="url(#rf-sky)"/>
<rect width="${W}" height="${H}" fill="url(#stipple-fine)" opacity="0.12"/>
<circle class="pulse" cx="150" cy="64" r="72" fill="url(#rf-halo)"/>
${stars(41, 96, 14, 208, 156, 42, { big: 0.3 })}
${stars(42, 96, 14, 208, 156, 14, { color: C.ochreLight, big: 0.55 })}
<path d="M238 30 L221 42" fill="none" stroke="${C.cream}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
<path d="${sparklePath(220.4, 42.4, 3.4)}" fill="${C.cream}" opacity="0.9"/>`;

  const moon = `<g clip-path="url(#rf-moon)">
<circle cx="150" cy="64" r="24" fill="${C.cream}"/>
<circle cx="150" cy="64" r="24" fill="${C.paperShade}" opacity="0.32"/>
<g fill="${C.paperDeep}" opacity="0.6">
<ellipse cx="141" cy="56" rx="7.2" ry="5.6" transform="rotate(-18 141 56)"/>
<ellipse cx="156" cy="50" rx="4.4" ry="3.2"/>
<ellipse cx="161" cy="66" rx="6.4" ry="4.6" transform="rotate(24 161 66)"/>
<ellipse cx="146" cy="73" rx="4" ry="3.2"/>
<ellipse cx="144" cy="64" rx="2.6" ry="2"/>
<circle cx="168" cy="57" r="2.4"/>
<circle cx="138" cy="70" r="2.2"/>
<circle cx="153" cy="79" r="2.6"/>
<circle cx="151" cy="47" r="2.2"/>
</g>
<g fill="${C.inkSoft}" opacity="0.3">
<circle cx="141" cy="56" r="2.2"/><circle cx="161" cy="66" r="2"/><circle cx="146" cy="73" r="1.8"/>
</g>
<path d="M167.8 47.9 A24 24 0 0 1 167.8 80.1 Q157 64 167.8 47.9 Z" fill="${C.navy}" opacity="0.34"/>
<path d="M133.4 53 A24 24 0 0 1 155.4 41.6" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
</g>
<circle cx="150" cy="64" r="24" fill="none" stroke="${C.cream}" stroke-width="1.2" opacity="0.45"/>
<text x="150" y="99" text-anchor="middle" font-family="${FONT}" font-size="6.4" font-style="italic" fill="${C.cream}" opacity="0.78">the Moon</text>`;

  const jupiter = `<g>
<path d="M226.6 72 H269.6" fill="none" stroke="${C.cream}" stroke-width="0.8" stroke-dasharray="1.6 3" stroke-linecap="round" opacity="0.5"/>
<circle cx="248" cy="72" r="6.2" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="1.1"/>
<path d="M242.6 69.6 Q248 67.8 253.4 69.6 M242.2 74 Q248 75.8 253.8 74" fill="none" stroke="${C.ochreDeep}" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="228.2" cy="72" r="1.9" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.6"/>
<circle cx="233.8" cy="72" r="1.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.6"/>
<circle cx="262.2" cy="72" r="1.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.6"/>
<circle cx="267.8" cy="72" r="1.9" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.6"/>
<text x="248" y="86" text-anchor="middle" font-family="${FONT}" font-size="6.4" font-style="italic" fill="${C.cream}" opacity="0.78">Jupiter</text>
</g>`;

  // ---- loggia wall, arch trim, pilasters, keystone, cornice -----------------------------------
  const courses = [16, 38, 60, 82, 104, 126, 148, 170];
  const ashlar = courses
    .map((y, i) => `<path d="M0 ${y} H${W}" stroke="${STONE_DEEP}" stroke-width="1.2" opacity="0.55"/>` +
      Array.from({ length: 10 }, (_, k) => `<path d="M${r1(((i % 2 ? 23 : 0) + k * 46) % 400)} ${y} v22" stroke="${STONE_DEEP}" stroke-width="1" opacity="0.42"/>`).join(""))
    .join("");

  const wall = `<path d="${WALL}" fill="url(#rf-wall)"/>
<g clip-path="url(#rf-wallshape)">
${ashlar}
<rect x="0" y="0" width="24" height="184" fill="url(#hatch)" opacity="0.16"/>
<rect x="376" y="0" width="24" height="184" fill="url(#hatch)" opacity="0.16"/>
<rect x="0" y="0" width="${W}" height="14" fill="${C.ink}" opacity="0.18"/>
<path d="M0 10 H${W}" stroke="${STONE_DEEP}" stroke-width="1.4" opacity="0.8"/>
<path d="M0 13.4 H${W}" stroke="${STONE_LIGHT}" stroke-width="1" opacity="0.35"/>
<path d="M300 122 V184" stroke="${STONE_LIGHT}" stroke-width="1.6" opacity="0.35"/>
<path d="M100 122 V184" stroke="${C.ink}" stroke-width="2.4" opacity="0.4"/>
</g>
<path d="M88 122 A112 112 0 0 1 312 122 L300 122 A100 100 0 0 0 100 122 Z" fill="#3B4D72" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>
${Array.from({ length: 13 }, (_, k) => {
    const a = Math.PI + (k / 12) * Math.PI;
    return `<path d="M${r1(200 + 100 * Math.cos(a))} ${r1(122 + 100 * Math.sin(a))} L${r1(200 + 112 * Math.cos(a))} ${r1(122 + 112 * Math.sin(a))}" stroke="${STONE_DEEP}" stroke-width="1.4" opacity="0.85"/>`;
  }).join("")}
<path d="M88 122 A112 112 0 0 1 312 122" fill="none" stroke="${STONE_LIGHT}" stroke-width="1.8" opacity="0.5"/>
<path d="M88.6 122 V184 M311.4 122 V184" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity="0.75"/>
${ink([P("M192.6 4 L207.4 4 L210 24.6 L190 24.6 Z", "#4C5F85")], { w: 1.8 })}
<path d="${sparklePath(200, 14.4, 4.8)}" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="0.7"/>
${ink([R(79, 124, 18, 60, 2, "#3A4C70"), R(303, 124, 18, 60, 2, "#3A4C70")], { w: 1.6 })}
<path d="M84 128 V180 M92 128 V180 M308 128 V180 M316 128 V180" fill="none" stroke="${STONE_DEEP}" stroke-width="1.1" opacity="0.55"/>
${ink([R(75, 116, 24, 8.4, 2, "#4C5F85"), R(301, 116, 24, 8.4, 2, "#4C5F85")], { w: 1.8 })}
<path d="M77.6 118.6 H96.4 M303.6 118.6 H322.4" fill="none" stroke="${STONE_LIGHT}" stroke-width="1.3" opacity="0.55"/>
<path d="M112 30 Q146 18 196 12" fill="none" stroke="${STONE_LIGHT}" stroke-width="1.4" opacity="0.22"/>`;

  // Ivy spilling over the two upper corners of the loggia.
  const vineStem = (d) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="4.4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.greenDark}" stroke-width="2.4" stroke-linecap="round"/>`;
  const vineL = `<g class="rf-vine">
${vineStem("M6 66 C14 48 26 36 44 26 C56 19.6 68 15.6 80 15")}
${ink([
    leaf(14, 50, 15, 7.4, -58, C.green),
    leaf(24, 40, 15, 7.4, -36, C.greenLight),
    leaf(30, 33, 12, 6, 16, C.green),
    leaf(42, 27, 15, 7.4, -44, C.green),
    leaf(52, 22, 13, 6.6, 22, C.greenLight),
    leaf(62, 17.4, 14, 7, -40, C.green),
    leaf(72, 15.4, 12, 6, 12, C.greenLight),
    leaf(9, 60, 12, 6, -24, C.greenLight),
    leaf(26, 46, 11, 5.6, 44, C.green),
  ], { w: 1.2 })}
</g>`;
  const vineR = `<g class="rf-vine rf-vine-b">
${vineStem("M396 6 C388 18 380 30 376 48 C374 56 372.6 64 372 72")}
${ink([
    leaf(391, 17, 13, 6.6, 58, C.green),
    leaf(386, 27, 14, 7, 34, C.greenLight),
    leaf(382, 38, 12, 6, -18, C.green),
    leaf(378, 49, 14, 7, 40, C.green),
    leaf(375, 60, 12, 6, -22, C.greenLight),
    leaf(394, 11, 11, 5.6, 72, C.greenLight),
  ], { w: 1.2 })}
</g>`;

  // ---- distant Italian roofs, seen through the arch above the balustrade ----------------------
  const skyline = `<g clip-path="url(#rf-arch)">
<path d="M100 160 Q130 150 166 156 Q206 162 246 154 Q274 148 300 154 V186 H100 Z" fill="#2C2A40"/>
<path d="M230 158 Q233 132 236 158 Z M184 157 Q186.6 140 189.4 157 Z M298 156 Q300 142 302 156 Z" fill="#21323A"/>
<rect x="90" y="147" width="18" height="39" fill="#3E2B3E"/>
<rect x="106" y="118" width="16" height="68" fill="${TOWER}"/>
<rect x="104" y="116" width="20" height="4.4" fill="#5A3A4A"/>
<path d="M104 116 H124 L114 100 Z" fill="${ROOF_DARK}" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M110 131 V124.4 Q114 120.6 118 124.4 V131 Z" fill="${C.navyDeep}"/>
<rect class="blink-c" x="112.6" y="125" width="2.8" height="5" fill="${C.ochreLight}" opacity="0.85"/>
<rect x="112.4" y="139" width="3.2" height="6" fill="#2E2338"/>
<rect x="121" y="149" width="37" height="37" fill="#3E2B3E"/>
<path d="M118 150 L139 130.6 L160 150 Z" fill="${ROOF_DARK}" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M124 146 L139 133 L154 146 M131.4 150 L139 142.6 L146.6 150" fill="none" stroke="${ROOF}" stroke-width="1.1" opacity="0.85"/>
<rect x="150" y="124.6" width="6" height="12.6" fill="${TOWER}" stroke="${C.ink}" stroke-width="0.9"/>
<rect x="148.2" y="122.4" width="9.6" height="3" fill="#5A3A4A" stroke="${C.ink}" stroke-width="0.8"/>
<circle class="blink-a" cx="132.6" cy="161" r="8" fill="url(#glow)" opacity="0.5"/>
<rect class="blink-a" x="130.4" y="157.4" width="4.4" height="6" rx="1" fill="${C.ochreLight}" opacity="0.95"/>
<rect x="143" y="157" width="4.6" height="6" rx="1" fill="#241E33"/>
<path d="M158 186 V158 H176 V151.6 H196 V156 H214 V150 H234 V186 Z" fill="#33273C"/>
<path d="M156 152 H182 L179 144.6 H159 Z" fill="${ROOF_DARK}" stroke="${C.ink}" stroke-width="1" stroke-linejoin="round"/>
<path d="M170 156 H206 V158 H170 Z" fill="#2A2036"/>
<path d="M206 150 L221 138 L236 150 Z" fill="#5A3338" stroke="${C.ink}" stroke-width="1" stroke-linejoin="round"/>
<path d="M212 147 L221 140.6 L230 147" fill="none" stroke="${ROOF}" stroke-width="1" opacity="0.8"/>
<rect x="164" y="164" width="4.4" height="5.6" rx="1" fill="${C.ochreLight}" opacity="0.8"/>
<rect x="188" y="165" width="4.4" height="5.6" rx="1" fill="#241E33"/>
<circle class="blink-b" cx="218" cy="162" r="7" fill="url(#glow)" opacity="0.45"/>
<rect class="blink-b" x="215.8" y="158.6" width="4.4" height="5.6" rx="1" fill="${C.ochreLight}" opacity="0.85"/>
<rect x="234" y="146" width="58" height="40" fill="#422C40"/>
<path d="M238 146 A24 24 0 0 1 286 146 Z" fill="${ROOF_DARK}" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M240 138 Q262 128 284 138 M250 133 Q262 126 274 133" fill="none" stroke="${ROOF}" stroke-width="1" opacity="0.7"/>
<path d="M262 122 Q246 126 238.6 145 M262 122 Q278 126 285.4 145" fill="none" stroke="${ROOF}" stroke-width="1.1" opacity="0.65"/>
<rect x="259" y="114.4" width="6" height="8.6" fill="#5A3A4A" stroke="${C.ink}" stroke-width="0.9"/>
<path d="M257.2 114.4 L262 107 L266.8 114.4 Z" fill="${ROOF_DARK}" stroke="${C.ink}" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="262" cy="106" r="1.8" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.7"/>
<path d="M244 164 V157 Q248 153.4 252 157 V164 Z" fill="#241E33"/>
<path d="M266 166 V159.4 Q270 155.8 274 159.4 V166 Z" fill="#241E33"/>
<circle class="blink-c" cx="270" cy="162" r="7" fill="url(#glow)" opacity="0.45"/>
<rect class="blink-c" x="267.6" y="159.6" width="4.4" height="5.6" rx="1" fill="${C.ochreLight}" opacity="0.85"/>
<rect x="288" y="162" width="16" height="24" fill="#3A2A3C"/>
<path d="M286 162 L296 154 L306 162 Z" fill="${ROOF_DARK}" stroke="${C.ink}" stroke-width="1" stroke-linejoin="round"/>
<path d="M232 175 Q240 172 246 176 M180 174 Q190 171 198 175 M300 178 Q294 175 290 179" fill="none" stroke="${C.navyDeep}" stroke-width="1.4" opacity="0.5"/>
</g>`;

  // ---- terracotta tiled floor ------------------------------------------------------------------
  const rows = [190, 200, 213, 229, 249, 273];
  const vpY = 130;
  const kOf = (y) => (y - vpY) / (H - vpY);
  const bottoms = [8, 72, 136, 200, 264, 328, 392];
  const tile = (ri, ci, fill, op) => {
    const y0 = rows[ri], y1 = ri + 1 < rows.length ? rows[ri + 1] : H;
    const x = (xb, y) => r1(200 + (xb - 200) * kOf(y));
    return `<path d="M${x(bottoms[ci], y0)} ${y0} L${x(bottoms[ci + 1], y0)} ${y0} L${x(bottoms[ci + 1], y1)} ${y1} L${x(bottoms[ci], y1)} ${y1} Z" fill="${fill}" opacity="${op}"/>`;
  };
  const accents = [
    tile(0, 2, C.cream, 0.08), tile(0, 4, C.ochre, 0.12),
    tile(1, 1, C.ochre, 0.18), tile(1, 3, C.navyDeep, 0.18), tile(1, 5, C.ochreLight, 0.12),
    tile(2, 0, C.ochre, 0.15), tile(2, 2, C.ochreLight, 0.2), tile(2, 4, C.navyDeep, 0.16),
    tile(3, 0, C.navyDeep, 0.12), tile(3, 1, C.cream, 0.1), tile(3, 3, C.ochre, 0.17), tile(3, 5, C.cream, 0.08),
    tile(4, 0, C.cream, 0.08), tile(4, 2, C.navyDeep, 0.15), tile(4, 4, C.ochre, 0.15),
    tile(5, 1, C.ochre, 0.12), tile(5, 4, C.navyDeep, 0.12),
  ].join("");
  const floor = `<rect x="0" y="184" width="${W}" height="${H - 184}" fill="url(#rf-floor)"/>
${accents}
${rows.map((y, i) => `<path d="M0 ${y} H${W}" stroke="${TILE_GROUT}" stroke-width="${r1(1 + i * 0.22)}" opacity="0.6"/>`).join("")}
${bottoms.map((xb) => `<path d="M${r1(200 + (xb - 200) * kOf(184))} 184 L${xb} ${H}" stroke="${TILE_GROUT}" stroke-width="1.3" opacity="0.5"/>`).join("")}
<path d="M0 189.6 H${W}" stroke="${TILE_LIGHT}" stroke-width="1.4" opacity="0.3"/>
<rect x="0" y="184" width="${W}" height="4.6" fill="${C.ink}" opacity="0.34"/>
<rect x="0" y="188" width="26" height="112" fill="url(#hatch)" opacity="0.16"/>
<rect x="374" y="188" width="26" height="112" fill="url(#hatch)" opacity="0.16"/>
${halftoneFade(0, 186, W, 114, "down", 0.22)}
<ellipse class="pulse" cx="352" cy="226" rx="74" ry="30" fill="url(#glow)" opacity="0.4"/>
<ellipse cx="126" cy="226" rx="58" ry="19" fill="url(#glowCream)" opacity="0.1"/>`;

  // ---- stone balustrade at the back edge of the terrace ----------------------------------------
  const balusters = Array.from({ length: 12 }, (_, i) => {
    const cx = r1(106 + i * 16.5);
    return `<path d="M${cx - 5.2} 156 C${cx - 2} 160 ${cx - 7} 166 ${cx - 4.2} 172 C${cx - 3.2} 176 ${cx - 5.2} 179 ${cx - 5.2} 181 H${cx + 5.2} C${cx + 5.2} 179 ${cx + 3.2} 176 ${cx + 4.2} 172 C${cx + 7} 166 ${cx + 2} 160 ${cx + 5.2} 156 Z" fill="#41547A" stroke="${C.ink}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M${cx - 2.6} 161 Q${cx - 4} 166 ${cx - 2.8} 172" fill="none" stroke="${STONE_LIGHT}" stroke-width="1.2" stroke-linecap="round" opacity="0.5"/>`;
  }).join("");
  const balustrade = `<g>
${balusters}
<rect x="88" y="148" width="224" height="8.4" rx="3" fill="#5C6F96"/>
<rect x="90" y="150" width="220" height="2" rx="1" fill="${STONE_LIGHT}" opacity="0.6"/>
<rect x="88" y="153.6" width="224" height="2.8" fill="${C.ink}" opacity="0.25"/>
<rect x="88" y="148" width="224" height="8.4" rx="3" fill="none" stroke="${C.ink}" stroke-width="1.8"/>
<rect x="88" y="180" width="224" height="8" rx="2" fill="#35476B"/>
<rect x="90" y="181.6" width="220" height="1.6" rx="0.8" fill="${STONE_LIGHT}" opacity="0.45"/>
<rect x="88" y="180" width="224" height="8" rx="2" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
<rect x="90" y="187.6" width="220" height="4.4" rx="2" fill="${C.ink}" opacity="0.28"/>
${ink([R(85, 144, 14, 44, 3, "#4A5D84"), R(301, 144, 14, 44, 3, "#4A5D84")], { w: 1.8 })}
${ink([R(82.4, 140, 19.2, 7, 2.4, "#62759C"), R(298.4, 140, 19.2, 7, 2.4, "#62759C")], { w: 1.8 })}
${ink([R(83, 185, 18, 6, 2, "#3A4C72"), R(299, 185, 18, 6, 2, "#3A4C72")], { w: 1.6 })}
</g>`;

  // ---- armillary sphere on a turned stand (left) ------------------------------------------------
  const armillary = `<g>
<ellipse cx="50" cy="238" rx="24" ry="5.4" fill="${C.ink}" opacity="0.3"/>
${ink([E(50, 234, 19, 5.4, C.woodDark), P("M46.6 210 L53.4 210 L56.6 233 L43.4 233 Z", C.woodDark)], { w: 1.6 })}
<path d="M46 216 L44.4 230" fill="none" stroke="${C.wood}" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
${ink([E(50, 206.4, 7.4, 3.2, C.ochre), R(47.2, 180, 5.6, 25, 2, C.woodDark)], { w: 1.5 })}
${ink([E(50, 179, 5, 2.4, C.ochreDeep)], { w: 1.4 })}
<path d="M50 178 C41 171 36.4 160 39.4 150 M50 178 C59 171 63.6 160 60.6 150" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>
<path d="M50 178 C41 171 36.4 160 39.4 150 M50 178 C59 171 63.6 160 60.6 150" fill="none" stroke="${C.ochre}" stroke-width="2.8" stroke-linecap="round"/>
<g transform="translate(50 128)">
<circle r="24" fill="none" stroke="${C.ink}" stroke-width="5.4"/>
<circle r="24" fill="none" stroke="${C.ochre}" stroke-width="3"/>
<path d="M-22.6 -8.2 A24 24 0 0 1 -9 -22.3" fill="none" stroke="${C.cream}" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
<ellipse rx="7.8" ry="24" fill="none" stroke="${C.ink}" stroke-width="4.2"/>
<ellipse rx="7.8" ry="24" fill="none" stroke="${C.ochreDeep}" stroke-width="2"/>
<g class="rf-turn">
<ellipse rx="24" ry="6.6" fill="none" stroke="${C.ink}" stroke-width="4.4"/>
<ellipse rx="24" ry="6.6" fill="none" stroke="${C.ochreLight}" stroke-width="2.2"/>
<g transform="rotate(-26)">
<ellipse rx="22" ry="8.4" fill="none" stroke="${C.ink}" stroke-width="4"/>
<ellipse rx="22" ry="8.4" fill="none" stroke="${C.ochre}" stroke-width="1.9"/>
<circle cx="22" cy="0" r="2.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
</g>
</g>
<circle r="4.6" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="1.5"/>
<path d="M-2.6 -1.6 Q0 -3 2.2 -0.6 Q1 2.4 -1.8 2.2 Z" fill="${C.green}" opacity="0.9"/>
<circle cx="0" cy="-29.2" r="2.8" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="1.2"/>
<circle cx="0" cy="29.2" r="2.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.2"/>
</g>
</g>`;

  // ---- table with the moon-phase parchment and a candle (right) --------------------------------
  const phase = (cx, cy) => {
    const r = 5.4;
    return `<g>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.ink}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="${r1(cx + 2.5)}" cy="${r1(cy - 0.7)}" r="4.6" fill="${C.paper}"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="0.9"/>
</g>`;
  };
  const halfMoon = (cx, cy) => `<g><circle cx="${cx}" cy="${cy}" r="5.4" fill="none" stroke="${C.ink}" stroke-width="0.9"/>
<path d="M${cx} ${r1(cy - 5.4)} A5.4 5.4 0 0 0 ${cx} ${r1(cy + 5.4)} Z" fill="${C.ink}"/></g>`;
  const fullMoon = (cx, cy) => `<g><circle cx="${cx}" cy="${cy}" r="5.4" fill="${C.ink}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="${r1(cx - 1.4)}" cy="${r1(cy - 0.8)}" r="1.4" fill="${C.inkSoft}"/>
<circle cx="${r1(cx + 2)}" cy="${r1(cy + 1.8)}" r="1.2" fill="${C.inkSoft}"/></g>`;

  const sheetPath = wobble("M322 160 Q348 156.6 379 159.4 L383 176 Q380 184 372 187.6 Q350 191 332 185 Q325 175 322 160 Z", 3, 0.6);
  const desk = `<g>
<ellipse cx="353" cy="240" rx="45" ry="6.4" fill="${C.ink}" opacity="0.26"/>
<circle class="pulse" cx="387.4" cy="140" r="66" fill="url(#glow)" opacity="0.78"/>
<path d="M321 182 L325.6 182 L324 234 L319 234 Z" fill="${C.woodDark}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M381 182 L385.6 182 L388 234 L383 234 Z" fill="${C.woodDark}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M322 212 H386" fill="none" stroke="${C.ink}" stroke-width="4.4" stroke-linecap="round"/>
<path d="M322 212 H386" fill="none" stroke="${C.woodDark}" stroke-width="2.4" stroke-linecap="round"/>
<rect x="314" y="176.4" width="76" height="6.6" rx="2" fill="#5E4227" stroke="${C.ink}" stroke-width="1.5"/>
<rect x="310" y="167" width="86" height="9.4" rx="3" fill="${C.wood}" stroke="${C.ink}" stroke-width="1.8"/>
<rect x="313" y="169" width="80" height="2" rx="1" fill="${C.ochreLight}" opacity="0.55"/>
${ink([P(sheetPath, C.paper)], { w: 1.5 })}
<path d="M324.6 162.8 Q350 159.8 377.4 162.2 L374 164.6 Q350 162.6 327.6 165.4 Z" fill="${C.paperShade}" opacity="0.8"/>
<path d="M327 183.4 Q350 188 372 184.4" fill="none" stroke="${C.paperShade}" stroke-width="1.6" opacity="0.75"/>
${phase(338.4, 170.6)}
${halfMoon(352.6, 171.8)}
${fullMoon(366.8, 173.2)}
<text x="338.4" y="181.2" text-anchor="middle" font-family="${FONT}" font-size="4.8" font-style="italic" fill="${C.ink}" opacity="0.9">Fig. 1</text>
<text x="352.6" y="182.4" text-anchor="middle" font-family="${FONT}" font-size="4.8" font-style="italic" fill="${C.ink}" opacity="0.9">Fig. 2</text>
<text x="366.8" y="183.6" text-anchor="middle" font-family="${FONT}" font-size="4.8" font-style="italic" fill="${C.ink}" opacity="0.9">Fig. 3</text>
<path d="M331.4 176.6 L334.6 173.8 M331.4 173.8 L334.6 176.6" fill="none" stroke="${C.ink}" stroke-width="0.7" opacity="0.5"/>
<circle cx="387.4" cy="139" r="15" fill="url(#glowCream)" opacity="0.5"/>
${ink([E(387.6, 167.4, 8, 2.6, C.ochre), R(385.2, 158.6, 4.8, 9, 1.5, C.ochreDeep)], { w: 1.3 })}
<path d="M387.7 167.6 Q391 166.4 394.6 167.2" fill="none" stroke="${C.ochreDeep}" stroke-width="1.6" stroke-linecap="round"/>
${ink([R(385.8, 143.4, 3.8, 15.6, 1.4, C.cream)], { w: 1.3 })}
<path d="M386.2 145.8 Q387.2 148.6 386.6 151.6" fill="none" stroke="${C.paperShade}" stroke-width="1.1" stroke-linecap="round"/>
<path d="M387.7 143.6 V141.4" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round"/>
<g class="flicker"><path d="M387.7 142 C384.2 136.6 385.8 130.6 387.7 126.4 C389.6 130.6 391.2 136.6 387.7 142 Z" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M387.7 139.6 C385.9 136.4 386.6 133.2 387.7 131 C388.8 133.2 389.5 136.4 387.7 139.6 Z" fill="${C.cream}"/></g>
<circle class="mote" cx="371" cy="124" r="1.4" fill="${C.cream}" opacity="0.75"/>
<circle class="mote mote-b" cx="398" cy="118" r="1.2" fill="${C.cream}" opacity="0.75"/>
<circle class="mote mote-c" cx="362" cy="108" r="1.6" fill="${C.cream}" opacity="0.75"/>
<circle class="mote mote-b" cx="392" cy="98" r="1.2" fill="${C.cream}" opacity="0.75"/>
<circle class="mote" cx="378" cy="138" r="1.2" fill="${C.cream}" opacity="0.75"/>
</g>`;

  const extra = `
    .rf-turn { transform-box: fill-box; transform-origin: center; animation: rf-turn 42s linear infinite; }
    .rf-vine { transform-box: fill-box; transform-origin: 50% 0%; animation: rf-sway 7s ease-in-out infinite alternate; }
    .rf-vine-b { animation-delay: 1.6s; }
    @keyframes rf-turn { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes rf-sway { from { transform: rotate(-1.4deg); } to { transform: rotate(1.4deg); } }`;

  return svgDoc(`0 0 ${W} ${H}`, `${defs}
${sky}
${moon}
${jupiter}
${wall}
${vineL}
${vineR}
${skyline}
${floor}
${balustrade}
${armillary}
${desk}
${printOverlay(W, H)}
${sceneCss(extra)}`);
}
