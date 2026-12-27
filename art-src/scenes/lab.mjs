// The Laboratory: Marie's cool-daylight room in the Curious Minds encyclopedia.
// One tall arched window onto a pale Paris morning, a shelf of labelled specimen jars (Fig. 3), a framed atom
// plate on the wall (Fig. 2), and a wooden workbench on each side: on the left a bubbling green flask, an
// Erlenmeyer flask and a rack of test tubes; on the right the brass-and-glass electrometer (Fig. 1), a crucible
// with a glowing sample and an open notebook with its pencil. A braided rug keeps the stage zone quiet.
// Light: cool daylight from the window with a faint green glow from the glassware.
import {
  C, FONT, P, E, O, R, ink, flat, sceneDefs, printOverlay, halftoneFade, sceneCss, svgDoc, r1,
} from "../lib.mjs";

const W = 400, H = 300;
const WINDOW = "M148 96 V46 Q148 12 200 12 Q252 12 252 46 V96 Z";
const FLASK = "M33.4 96 V112.7 A16 16 0 1 0 42.6 112.7 V96 Z";
const ERLEN = "M68 120 V126 L60 150 Q58.6 154 63 154 H81 Q85.4 154 84 150 L76 126 V120 Z";

/** A small serif label pasted on a specimen jar. */
const jarLabel = (cx, y, w, h, text, fs = 6) => `<rect x="${r1(cx - w / 2)}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
<text x="${cx}" y="${r1(y + h - 2.1)}" text-anchor="middle" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="${C.ink}">${text}</text>`;

export default function lab() {
  const defs = `<defs>${sceneDefs(22)}
<linearGradient id="lb-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCE6DC"/><stop offset="0.62" stop-color="#E8DFC9"/><stop offset="1" stop-color="${C.paperShade}"/></linearGradient>
<linearGradient id="lb-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9C2CB"/><stop offset="0.52" stop-color="#CFE0DE"/><stop offset="1" stop-color="${C.cream}"/></linearGradient>
<linearGradient id="lb-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.wood}"/><stop offset="1" stop-color="${C.woodDark}"/></linearGradient>
<clipPath id="lb-window"><path d="${WINDOW}"/></clipPath>
<clipPath id="lb-flask"><path d="${FLASK}"/></clipPath>
</defs>`;

  // Cool plaster wall with printed halftone shading and a few hand-ruled texture ticks.
  const ticks = [[106, 26, 5], [116, 31, 4], [126, 24, 6], [262, 24, 5], [274, 30, 4], [292, 26, 5], [108, 54, 4], [272, 58, 5], [300, 42, 4], [104, 76, 5], [280, 84, 4], [110, 118, 4], [286, 112, 5], [122, 140, 4], [278, 146, 4]];
  const wall = `<rect width="${W}" height="${H}" fill="url(#lb-wall)"/>
${halftoneFade(0, 0, W, 44, "up", 0.2)}
<rect x="0" y="0" width="16" height="180" fill="url(#hatch)" opacity="0.18"/>
<rect x="384" y="0" width="16" height="180" fill="url(#hatch)" opacity="0.18"/>
<path d="M98 13 H132 M266 13 H304" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round" opacity="0.16" stroke-dasharray="1 6"/>
${ticks.map(([x, y, l]) => `<path d="M${x} ${y} h${l}" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round" opacity="0.14"/>`).join("")}`;

  // The big framing shape: a tall arched window full of cool morning light over the rooftops of Paris.
  const windowView = `<g clip-path="url(#lb-window)">
<rect x="146" y="10" width="108" height="88" fill="url(#lb-day)"/>
<circle cx="187" cy="31" r="31" fill="url(#glowCream)" opacity="0.9"/>
<ellipse cx="170" cy="36" rx="13" ry="4.6" fill="${C.cream}" opacity="0.8"/>
<ellipse cx="181" cy="34" rx="8.4" ry="3.6" fill="${C.cream}" opacity="0.8"/>
<ellipse cx="227" cy="27" rx="11" ry="4" fill="${C.cream}" opacity="0.65"/>
<ellipse cx="235" cy="29" rx="7" ry="3" fill="${C.cream}" opacity="0.65"/>
<path d="M206 41 q2.2 -2 4.4 0 q2.2 -2 4.4 0 M214 49 q1.8 -1.6 3.6 0 q1.8 -1.6 3.6 0" fill="none" stroke="${C.inkSoft}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
<path d="M148 96 V86 H155 V80 H161 V84 H167 V77 H176 V82 H184 V73 H190 V64 L193.4 54 L196.8 64 V73 H203 V80 H212 V74 H220 V82 H231 V78 H240 V84 H247 V80 H252 V96 Z" fill="#93A9A4" opacity="0.82"/>
<path d="M148 96 V90 H164 V86 H180 V89 H198 V86 H216 V90 H234 V87 H252 V96 Z" fill="#6E8A80" opacity="0.86"/>
<path d="M172 86 V82 H175 V86 M226 90 V86 H229 V90" fill="none" stroke="${C.inkSoft}" stroke-width="1" opacity="0.5"/>
</g>
<path d="M141 96 V45 Q141 6 200 6 Q259 6 259 45 V96" fill="none" stroke="${C.woodDark}" stroke-width="3.2"/>
<path d="M141 96 V45 Q141 6 200 6 Q259 6 259 45 V96" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.6"/>
<path d="${WINDOW}" fill="none" stroke="${C.wood}" stroke-width="6"/>
<path d="${WINDOW}" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
<path d="M200 12 V96" fill="none" stroke="${C.wood}" stroke-width="4"/>
<path d="M200 12 V96" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.8"/>
<path d="M148 48 H252 M148 72 H252" fill="none" stroke="${C.wood}" stroke-width="4"/>
<path d="M148 48 H252 M148 72 H252" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.8"/>
<path d="M153 50 H197 M203 50 H247 M153 74 H197 M203 74 H247" fill="none" stroke="${C.ochreLight}" stroke-width="1" opacity="0.45" stroke-linecap="round"/>
${ink([R(137, 96, 126, 7.4, 2.2, C.wood)], { w: 1.6 })}
<path d="M144 98.4 H256" stroke="${C.ochreLight}" stroke-width="1.4" opacity="0.55" stroke-linecap="round"/>
<rect x="140" y="103.4" width="120" height="2.6" fill="${C.ink}" opacity="0.16"/>`;

  // Left wall: a wooden shelf of labelled specimen jars — radium, polonium and uranium.
  const shelf = `<g>
<rect x="13" y="86" width="86" height="2.8" fill="${C.ink}" opacity="0.14"/>
<path d="M20 86 L20 98 L31 86 Z M92 86 L92 98 L81 86 Z" fill="${C.woodDark}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>
${ink([R(12, 80, 88, 6, 2, C.wood)], { w: 1.8 })}
<path d="M16 81.6 H96" stroke="${C.ochreLight}" stroke-width="1.3" opacity="0.55" stroke-linecap="round"/>
<g>
${ink([R(19, 55, 22, 25, 5, C.glass, { opacity: 0.55 })], { w: 1.6 })}
${flat([P("M21.6 69 Q30 66.6 38.4 69 L37.6 78 Q37.6 79.4 36 79.4 H23.4 Q21.6 79.4 21.6 78 Z", C.greenDark, { opacity: 0.85 })])}
${flat([O(27, 74.6, 1, C.glowGreen, { opacity: 0.85 }), O(33.4, 76, 0.8, C.glowGreen, { opacity: 0.8 }), O(30.6, 72.6, 0.7, C.ochreLight, { opacity: 0.8 })])}
<path d="M21.8 59 Q21.4 64 22 68" fill="none" stroke="${C.cream}" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
${jarLabel(30, 61.6, 12.4, 9, "Ra")}
${ink([R(26, 48.6, 8, 8, 1.6, C.glass, { opacity: 0.55 })], { w: 1.4 })}
${ink([R(26.8, 43.6, 6.4, 5.4, 1.6, C.wood)], { w: 1.3 })}
</g>
<g>
${ink([R(46, 56, 13, 24, 3.4, C.glass, { opacity: 0.55 })], { w: 1.5 })}
${flat([P("M47.8 66.6 H57.2 V77.4 Q57.2 79.4 55.4 79.4 H49.6 Q47.8 79.4 47.8 77.4 Z", C.ochre, { opacity: 0.82 })])}
<path d="M48.3 68.6 H56.8" fill="none" stroke="${C.ochreLight}" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
<path d="M48 60 V64" fill="none" stroke="${C.cream}" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
${jarLabel(52.5, 61, 9.6, 8, "Po", 5.4)}
${ink([R(49.8, 49, 5.4, 8, 1.4, C.glass, { opacity: 0.55 })], { w: 1.3 })}
${ink([R(50.1, 44.4, 4.8, 5, 1.4, C.woodDark)], { w: 1.2 })}
</g>
<g>
${ink([R(67, 62, 26, 18, 4.4, C.glass, { opacity: 0.55 })], { w: 1.5 })}
${flat([P("M69 72 Q80 69.6 91 72 V77.4 Q91 79.4 89 79.4 H70 Q69 79.4 69 77.4 Z", C.inkSoft, { opacity: 0.85 })])}
${flat([O(74, 75.6, 0.9, C.ochre, { opacity: 0.8 }), O(82.6, 76.4, 0.8, C.ochreLight, { opacity: 0.8 }), O(86.6, 74.6, 0.7, C.ochre, { opacity: 0.7 })])}
<path d="M69.6 65.6 Q69.2 69 69.6 72.6" fill="none" stroke="${C.cream}" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
${jarLabel(79.5, 64.6, 13, 9, "U")}
${ink([R(76.4, 55.4, 7.2, 7.6, 1.6, C.glass, { opacity: 0.55 })], { w: 1.3 })}
${ink([R(76.9, 50.4, 6.2, 5.4, 1.6, C.wood)], { w: 1.3 })}
</g>
<text x="13" y="104" font-family="${FONT}" font-size="6.4" font-style="italic" fill="${C.inkSoft}" opacity="0.9">Fig. 3</text>
</g>`;

  // Right wall: a framed encyclopedia plate of the atom with its caption.
  const plate = `<g>
<path d="M352 11 V20" fill="none" stroke="${C.ink}" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="352" cy="11" r="2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1"/>
${ink([R(314, 20, 76, 68, 3, C.wood)], { w: 2 })}
${ink([R(319, 25, 66, 58, 1, C.cream)], { w: 1.4 })}
<rect x="321.6" y="27.6" width="60.8" height="52.8" fill="none" stroke="${C.ochre}" stroke-width="0.9" opacity="0.8"/>
<ellipse cx="352" cy="49" rx="23" ry="8" fill="none" stroke="${C.greenDark}" stroke-width="1.5" transform="rotate(30 352 49)"/>
<ellipse cx="352" cy="49" rx="23" ry="8" fill="none" stroke="${C.greenDark}" stroke-width="1.5" transform="rotate(90 352 49)"/>
<ellipse cx="352" cy="49" rx="23" ry="8" fill="none" stroke="${C.ochreDeep}" stroke-width="1.5" transform="rotate(150 352 49)"/>
<circle cx="371.4" cy="60.2" r="2.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.9"/>
<circle cx="360" cy="49" r="2.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.9"/>
<circle cx="332.6" cy="60.2" r="2.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.9"/>
<circle cx="352" cy="49" r="5" fill="${C.glowGreen}" stroke="${C.ink}" stroke-width="1.3"/>
<circle cx="350.4" cy="47.4" r="1.6" fill="${C.cream}"/>
<text x="352" y="78.6" text-anchor="middle" font-family="${FONT}" font-size="6.6" font-style="italic" fill="${C.inkSoft}">Fig. 2 — the atom</text>
<path d="M318 23 Q322 21 326 23 M382 23 Q378 21 374 23" fill="none" stroke="${C.cream}" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
</g>`;

  // Painted skirting, plank floor and the quiet braided rug in the stage zone.
  const skirt = `<rect x="0" y="178.6" width="${W}" height="3.6" fill="${C.green}"/>
${ink([R(0, 181.4, W, 8.6, 0, C.greenDark)], { w: 1.5 })}
<path d="M2 183.2 H398" stroke="${C.greenLight}" stroke-width="1.2" opacity="0.5" stroke-linecap="round"/>
<rect x="0" y="189" width="${W}" height="2.6" fill="${C.ink}" opacity="0.3"/>`;

  const joints = [[62, 201, 214], [152, 201, 214], [298, 201, 214], [30, 214, 231], [228, 214, 231], [350, 214, 231], [96, 231, 251], [302, 231, 251], [52, 251, 274], [196, 251, 274], [338, 251, 274], [130, 274, 300], [276, 274, 300]];
  const floor = `<rect x="0" y="190" width="${W}" height="${H - 190}" fill="url(#lb-floor)"/>
${[201, 214, 231, 251, 274].map((y) => `<path d="M0 ${y} H${W}" stroke="${C.woodDark}" stroke-width="1.4" opacity="0.7"/>`).join("")}
${joints.map(([x, y1, y2]) => `<path d="M${x} ${y1} V${y2}" stroke="${C.woodDark}" stroke-width="1.2" opacity="0.6"/>`).join("")}
<rect x="0" y="190" width="${W}" height="3.4" fill="${C.ink}" opacity="0.28"/>
${halftoneFade(0, 190, W, 110, "down", 0.22)}`;

  const rug = `<g>
<ellipse cx="200" cy="242" rx="94" ry="26" fill="${C.green}" stroke="${C.ink}" stroke-width="1.6"/>
<ellipse cx="200" cy="242" rx="82" ry="21.6" fill="none" stroke="${C.cream}" stroke-width="1.8" stroke-dasharray="6 4" opacity="0.8"/>
<ellipse cx="200" cy="242" rx="68" ry="17" fill="${C.ochre}" opacity="0.55"/>
<ellipse cx="200" cy="242" rx="48" ry="11.6" fill="${C.greenDark}" opacity="0.5"/>
<ellipse cx="200" cy="242" rx="26" ry="6" fill="${C.cream}" opacity="0.32"/>
</g>`;

  // Cool daylight spilling from the window across the floor.
  const shafts = `<g class="lb-shafts">
<path d="M156 100 L84 268 L158 272 L184 100 Z" fill="${C.cream}" opacity="0.13"/>
<path d="M212 100 L252 268 L322 260 L232 100 Z" fill="${C.cream}" opacity="0.1"/>
<path d="M170 100 L142 272 L222 274 L200 100 Z" fill="${C.cream}" opacity="0.07"/>
</g>`;

  // Left workbench: a bubbling round flask of green liquid, an Erlenmeyer flask and a rack of test tubes.
  const leftBench = `<g>
<ellipse cx="48" cy="238" rx="58" ry="6" fill="${C.ink}" opacity="0.16"/>
${ink([R(4, 170, 10, 66, 2, C.woodDark), R(86, 170, 10, 52, 2, C.woodDark)], { w: 1.6 })}
${ink([R(6, 210, 88, 5, 2, C.woodDark)], { w: 1.5 })}
${ink([R(24, 190.6, 38, 19.4, 2, C.wood)], { w: 1.5 })}
<path d="M28 195.4 H58 M28 200.4 H58 M28 205.4 H58" fill="none" stroke="${C.woodDark}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
<path d="M43 196.6 Q47 190.6 51 196.6" fill="none" stroke="${C.ink}" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
${ink([R(-4, 154, 108, 9, 2, C.wood)], { w: 1.8 })}
<path d="M2 156 H100" stroke="${C.ochreLight}" stroke-width="1.4" opacity="0.5" stroke-linecap="round"/>
${ink([R(-4, 163, 108, 8, 0, C.woodDark)], { w: 1.6 })}
<path d="M4 165.4 H98" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.25" stroke-linecap="round"/>
<circle cx="38" cy="128" r="38" fill="url(#glowGreen)" class="pulse" opacity="0.82"/>
${ink([R(27, 146, 22, 8, 2, C.woodDark)], { w: 1.5 })}
${ink([E(38, 143.6, 12, 3.6, C.wood)], { w: 1.5 })}
<g>
${flat([P(FLASK, C.glass, { opacity: 0.42 })])}
<g clip-path="url(#lb-flask)">
<rect x="20" y="127" width="36" height="20" fill="${C.glowGreen}" opacity="0.92"/>
<rect x="20" y="127" width="36" height="4.4" fill="${C.greenLight}" opacity="0.85"/>
<ellipse cx="34" cy="135" rx="5.4" ry="6.4" fill="${C.cream}" opacity="0.28"/>
<g class="lb-bubble"><circle cx="33.4" cy="139.6" r="2.1" fill="${C.cream}" opacity="0.85"/></g>
<g class="lb-bubble lb-b2"><circle cx="41.6" cy="138" r="1.5" fill="${C.cream}" opacity="0.85"/></g>
<g class="lb-bubble lb-b3"><circle cx="37.4" cy="140.6" r="1.2" fill="${C.cream}" opacity="0.85"/></g>
</g>
<path d="M25.8 122.6 Q27.6 116 33.8 112.6" fill="none" stroke="${C.cream}" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
${ink([P(FLASK, "none")], { w: 1.8 })}
${ink([R(31.2, 93.2, 13.6, 4.4, 1.8, C.glass, { opacity: 0.7 })], { w: 1.5 })}
<path d="M34 93.4 V90.4 M38 93.4 V89.4 M42 93.4 V90.6" fill="none" stroke="${C.inkSoft}" stroke-width="1.1" stroke-linecap="round" opacity="0.4"/>
<g class="lb-vapour"><path d="M35.6 91.4 C32.8 89 38 87.6 35.8 85" fill="none" stroke="${C.inkSoft}" stroke-width="1.3" stroke-linecap="round"/></g>
<g class="lb-vapour lb-v2"><path d="M40.6 91.6 C43.4 89.2 38.6 87.8 41 85.6" fill="none" stroke="${C.inkSoft}" stroke-width="1.2" stroke-linecap="round"/></g>
<g class="lb-vapour lb-v3"><path d="M37.6 90.6 C35.6 88.8 39.8 87.8 37.8 86" fill="none" stroke="${C.inkSoft}" stroke-width="1.1" stroke-linecap="round"/></g>
</g>
<g>
${flat([P(ERLEN, C.glass, { opacity: 0.44 })])}
${flat([P("M64.4 142 H79.6 L84 150.4 Q85 154 81 154 H63 Q59 154 59.6 150.4 Z", C.greenLight, { opacity: 0.85 })])}
<path d="M64.6 142 H79.4" fill="none" stroke="${C.greenDark}" stroke-width="1.1" opacity="0.6" stroke-linecap="round"/>
<path d="M67.6 130 Q65 137 63.2 144" fill="none" stroke="${C.cream}" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
<path d="M77 133.6 H79.4 M76 138 H80.4 M74.8 142.6 H81.4" fill="none" stroke="${C.ink}" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/>
${ink([P(ERLEN, "none")], { w: 1.7 })}
${ink([R(66.6, 116.8, 10.8, 4, 1.6, C.glass, { opacity: 0.7 })], { w: 1.4 })}
</g>
<g>
${ink([R(88.6, 148.4, 15.4, 5.6, 1.6, C.woodDark)], { w: 1.4 })}
${ink([P("M91 131 V146.4 Q91 149.4 93.4 149.4 Q95.8 149.4 95.8 146.4 V131 Z", C.glass, { opacity: 0.55 })], { w: 1.2 })}
${flat([P("M92.2 140 H94.6 V146.2 Q94.6 148.2 93.4 148.2 Q92.2 148.2 92.2 146.2 Z", C.glowGreen, { opacity: 0.9 })])}
${ink([R(90.2, 129, 6.4, 2.6, 1.2, C.glass, { opacity: 0.7 })], { w: 1.1 })}
${ink([P("M98 133 V146.4 Q98 149.4 100.4 149.4 Q102.8 149.4 102.8 146.4 V133 Z", C.glass, { opacity: 0.55 })], { w: 1.2 })}
${flat([P("M99.2 141.4 H101.6 V146.2 Q101.6 148.2 100.4 148.2 Q99.2 148.2 99.2 146.2 Z", C.ochre, { opacity: 0.85 })])}
${ink([R(97.2, 131, 6.4, 2.6, 1.2, C.glass, { opacity: 0.7 })], { w: 1.1 })}
</g>
</g>`;

  // Right workbench: the electrometer in its glass bell, a glowing crucible, an open notebook and its pencil.
  const rightBench = `<g>
<ellipse cx="352" cy="238" rx="58" ry="6" fill="${C.ink}" opacity="0.16"/>
${ink([R(304, 170, 10, 66, 2, C.woodDark), R(386, 170, 10, 52, 2, C.woodDark)], { w: 1.6 })}
${ink([R(304, 212, 92, 5, 2, C.woodDark)], { w: 1.5 })}
${ink([R(320, 204, 36, 8, 2, C.burgundy)], { w: 1.5 })}
<path d="M323 206.4 H332 M323 209.4 H332" fill="none" stroke="${C.ochreLight}" stroke-width="1" stroke-linecap="round" opacity="0.8"/>
${ink([R(324, 197, 30, 7, 2, C.navy)], { w: 1.4 })}
<path d="M327 199.4 H338" fill="none" stroke="${C.cream}" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
${ink([R(296, 154, 108, 9, 2, C.wood)], { w: 1.8 })}
<path d="M300 156 H400" stroke="${C.ochreLight}" stroke-width="1.4" opacity="0.5" stroke-linecap="round"/>
${ink([R(296, 163, 108, 8, 0, C.woodDark)], { w: 1.6 })}
<g>
<rect x="344" y="164.2" width="20" height="6.4" rx="1.4" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
<text x="354" y="168.8" text-anchor="middle" font-family="${FONT}" font-size="4.6" font-style="italic" fill="${C.ink}">Fig. 1</text>
</g>
<g>
<circle cx="378" cy="145.6" r="22" fill="url(#glowGreen)" class="pulse" opacity="0.82"/>
${ink([R(336, 147.6, 34, 6.4, 2, C.woodDark)], { w: 1.6 })}
${ink([P("M340 148 V142 Q340 138 344 138 H362 Q366 138 366 142 V148 Z", C.ochre)], { w: 1.6 })}
<path d="M343 140.6 Q346 139.4 350 139.4" fill="none" stroke="${C.ochreLight}" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
<circle cx="346" cy="144.6" r="1.5" fill="${C.ochreDeep}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="358" cy="144.6" r="1.5" fill="${C.ochreDeep}" stroke="${C.ink}" stroke-width="0.8"/>
<path d="M341.4 138.4 Q341.4 111.6 352.6 111.6 Q363.8 111.6 363.8 138.4 Z" fill="${C.glass}" opacity="0.4"/>
<path d="M352.6 113 V129" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
<path d="M352.6 113 V129" fill="none" stroke="${C.ochre}" stroke-width="1.5" stroke-linecap="round"/>
<path d="M352.4 129 Q348.6 134.2 346.8 137.8 Q350.4 135.8 352.4 131.6 Z" fill="${C.ochreLight}" stroke="${C.ochreDeep}" stroke-width="0.8" stroke-linejoin="round"/>
<path d="M352.8 129 Q356.6 134.2 358.4 137.8 Q354.8 135.8 352.8 131.6 Z" fill="${C.ochreLight}" stroke="${C.ochreDeep}" stroke-width="0.8" stroke-linejoin="round"/>
${ink([E(352.6, 128.6, 6.2, 2, C.ochre)], { w: 1.1 })}
<path d="M345.4 133 Q346 119.6 352.4 115.8" fill="none" stroke="${C.cream}" stroke-width="1.9" stroke-linecap="round" opacity="0.75"/>
<path d="M341.4 138.4 Q341.4 111.6 352.6 111.6 Q363.8 111.6 363.8 138.4" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
${ink([R(348, 107.4, 9.2, 6.6, 2, C.ochre)], { w: 1.4 })}
${ink([O(352.6, 105.8, 2.6, C.ochreDeep)], { w: 1.2 })}
<circle cx="351.8" cy="105" r="0.8" fill="${C.ochreLight}" opacity="0.8"/>
</g>
<g>
${ink([P("M371.6 146 H384.4 L382.4 153.2 Q382 154 381.4 154 H374.6 Q374 154 373.6 153.2 Z", C.cream)], { w: 1.5 })}
<path d="M373.8 150.8 H382.2" fill="none" stroke="${C.ink}" stroke-width="1" opacity="0.4" stroke-linecap="round"/>
${ink([E(378, 146, 6.4, 2.2, C.paperShade)], { w: 1.4 })}
<ellipse cx="378" cy="146.2" rx="4.4" ry="1.4" fill="${C.glowGreen}"/>
<path d="M378 140.6 L379 143.2 L381.6 144.2 L379 145.2 L378 147.8 L377 145.2 L374.4 144.2 L377 143.2 Z" fill="${C.cream}" stroke="${C.ochre}" stroke-width="0.5" opacity="0.9"/>
${ink([P("M385.8 149.4 H394.8 L393.2 153.8 H387.4 Z", C.paperShade)], { w: 1.4 })}
<ellipse cx="390.3" cy="149.4" rx="4.5" ry="1.4" fill="${C.inkSoft}" opacity="0.35"/>
<path d="M382 150.4 Q384 146.4 387.6 147.2" fill="none" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round"/>
</g>
<g transform="rotate(-4 315 148.4)">
<rect x="296.6" y="141.6" width="36.6" height="13.6" rx="1.6" fill="${C.burgundy}" stroke="${C.ink}" stroke-width="1.4"/>
<rect x="299" y="143.2" width="15.4" height="10.4" rx="0.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
<rect x="315.2" y="143.2" width="15.4" height="10.4" rx="0.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
<path d="M301.6 146 H311.8 M301.6 148.2 H311.8 M301.6 150.4 H309.4 M317.8 146 H328 M317.8 148.2 H328 M317.8 150.4 H324.4" fill="none" stroke="${C.inkSoft}" stroke-width="0.7" stroke-linecap="round" opacity="0.7"/>
</g>
<g transform="rotate(-22 314 151.4)">
<rect x="302.6" y="150" width="22" height="2.8" rx="1" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.9"/>
<path d="M324.6 150 L329 151.4 L324.6 152.8 Z" fill="${C.paperShade}" stroke="${C.ink}" stroke-width="0.8" stroke-linejoin="round"/>
<path d="M326 151.4 H329" fill="none" stroke="${C.ink}" stroke-width="0.9" stroke-linecap="round"/>
<rect x="300.2" y="149.4" width="3.4" height="4" rx="1" fill="${C.rose}" stroke="${C.ink}" stroke-width="0.8"/>
</g>
</g>`;

  // Dust motes drifting in the cool window light.
  const motes = `<g>
<circle class="mote" cx="132" cy="132" r="1.5" fill="${C.cream}" opacity="0.7"/>
<circle class="mote mote-b" cx="160" cy="150" r="1.1" fill="${C.cream}" opacity="0.7"/>
<circle class="mote mote-c" cx="240" cy="134" r="1.6" fill="${C.cream}" opacity="0.7"/>
<circle class="mote" cx="268" cy="172" r="1.2" fill="${C.cream}" opacity="0.7"/>
<circle class="mote mote-b" cx="150" cy="206" r="1.4" fill="${C.cream}" opacity="0.7"/>
<circle class="mote mote-c" cx="252" cy="214" r="1.8" fill="${C.cream}" opacity="0.7"/>
<circle class="mote" cx="184" cy="118" r="1.1" fill="${C.cream}" opacity="0.7"/>
<circle class="mote mote-b" cx="114" cy="170" r="1.3" fill="${C.cream}" opacity="0.7"/>
<circle class="mote mote-c" cx="222" cy="196" r="1.1" fill="${C.cream}" opacity="0.7"/>
</g>`;

  const extraCss = `
    .lb-bubble, .lb-vapour { transform-box: fill-box; transform-origin: center; }
    .lb-bubble, .lb-vapour { opacity: 0; }
    @media (prefers-reduced-motion: no-preference) {
      .lb-bubble { animation: lb-rise 3.4s ease-in infinite; }
      .lb-b2 { animation-delay: 1.1s; }
      .lb-b3 { animation-delay: 2.2s; }
      .lb-vapour { animation: lb-wisp 4.8s ease-in-out infinite; }
      .lb-v2 { animation-delay: 1.6s; }
      .lb-v3 { animation-delay: 3.1s; }
    }
    @keyframes lb-rise { 0% { opacity: 0; transform: translateY(6px) scale(0.7); } 22% { opacity: 0.9; } 78% { opacity: 0.7; } 100% { opacity: 0; transform: translateY(-12px) scale(1.05); } }
    @keyframes lb-wisp { 0% { opacity: 0; transform: translateY(1px) scaleX(0.88); } 35% { opacity: 0.55; } 100% { opacity: 0; transform: translate(1.6px, -9px) scaleX(1.12); } }`;

  return svgDoc(`0 0 ${W} ${H}`, `${defs}
${wall}
<ellipse cx="200" cy="56" rx="98" ry="66" fill="url(#glowCream)" opacity="0.55"/>
${windowView}
${shelf}
${plate}
${skirt}
${floor}
${rug}
${shafts}
${leftBench}
${rightBench}
${motes}
${printOverlay(W, H)}
${sceneCss(extraCss)}`);
}
