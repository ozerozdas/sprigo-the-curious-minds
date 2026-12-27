// The Study: Albert's evening room in the Curious Minds encyclopedia.
// A green chalkboard with E=mc² and two small figures, an arched window onto a navy night, a wooden regulator clock
// with a swinging pendulum, a wainscot, a plank floor with a quiet braided rug, an oil lamp on a side table (left) and
// a stack of books with an inkwell (right).
// Light: warm oil-lamp glow indoors against the cool navy night in the window.
import { C, FONT, P, E, O, R, L, ink, flat, sceneDefs, printOverlay, stars, halftoneFade, sceneCss, svgDoc, r1 } from "../lib.mjs";

const W = 400, H = 300;

/** @param {{ props?: boolean }} [opts] props: false drops the lamp table and book stack (the key art stands the cast there). */
export default function study({ props = true } = {}) {
  const defs = `<defs>${sceneDefs(21)}
<linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.paper}"/><stop offset="1" stop-color="${C.paperShade}"/></linearGradient>
<linearGradient id="st-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.wood}"/><stop offset="1" stop-color="${C.woodDark}"/></linearGradient>
<linearGradient id="st-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.navyDeep}"/><stop offset="1" stop-color="${C.navy}"/></linearGradient>
<clipPath id="st-window"><path d="M158 84 V44 Q158 20 182 20 H224 Q248 20 248 44 V84 Z"/></clipPath>
</defs>`;

  const wall = `<rect width="${W}" height="${H}" fill="url(#st-wall)"/>
${halftoneFade(0, 0, W, 46, "up", 0.22)}
<rect x="0" y="0" width="16" height="140" fill="url(#hatch)" opacity="0.2"/>
<rect x="384" y="0" width="16" height="140" fill="url(#hatch)" opacity="0.2"/>
<path d="M110 12 H150 M252 12 H310" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round" opacity="0.16" stroke-dasharray="1 6"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M${r1(218 + i * 9)} ${r1(114 - i * 2.2)} h${r1(4 + i * 0.6)}" stroke="${C.ink}" stroke-width="0.8" stroke-linecap="round" opacity="0.14"/>`).join("")}`;

  // Arched window: navy night, a bright crescent moon, a star or two and a distant rooftop.
  const windowView = `<g clip-path="url(#st-window)">
<rect x="156" y="18" width="94" height="68" fill="url(#st-night)"/>
${stars(8, 160, 22, 86, 50, 16, { big: 0.24 })}
<circle cx="226" cy="43" r="9.5" fill="${C.cream}"/>
<circle cx="230.5" cy="40" r="8.4" fill="${C.navyDeep}"/>
<rect x="156" y="73" width="94" height="13" fill="${C.navyDeep}" opacity="0.9"/>
<path d="M168 73 V65 H178 V73 M190 73 V59 H200 V73" fill="none" stroke="${C.navyDeep}" stroke-width="2.4"/>
<rect x="193" y="63" width="3.2" height="4" fill="${C.ochreLight}" opacity="0.85"/>
<circle class="star s2" cx="171" cy="30" r="1.4" fill="${C.cream}"/>
</g>
<path d="M158 84 V44 Q158 20 182 20 H224 Q248 20 248 44 V84 Z" fill="none" stroke="${C.wood}" stroke-width="6"/>
<path d="M158 84 V44 Q158 20 182 20 H224 Q248 20 248 44 V84 Z" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
<path d="M203 20 V84 M158 53 H248" fill="none" stroke="${C.wood}" stroke-width="4"/>
<path d="M203 20 V84 M158 53 H248" fill="none" stroke="${C.ink}" stroke-width="1"/>
${ink([R(150, 84, 106, 7, 2, C.wood)], { w: 1.6 })}
<path d="M156 86.5 H250" stroke="${C.ochreLight}" stroke-width="1.4" opacity="0.55" stroke-linecap="round"/>`;

  // Chalkboard: wooden frame, green slate, E=mc² and two chalked figures (a light cone and a little clock).
  const chalkboard = `<g>
${ink([R(14, 34, 92, 100, 4, C.wood)], { w: 2 })}
${ink([R(20, 40, 80, 88, 1.5, C.board)], { w: 1.6 })}
<rect x="20" y="40" width="80" height="88" fill="url(#hatch)" opacity="0.14"/>
<path d="M26 46 Q34 44 40 47 M84 122 Q92 119 96 121" fill="none" stroke="${C.chalk}" stroke-width="1.2" stroke-linecap="round" opacity="0.16"/>
<text x="60" y="72" text-anchor="middle" font-family="${FONT}" font-size="20" font-style="italic" font-weight="bold" fill="${C.chalk}">E = mc²</text>
<path d="M28 80 Q60 85 92 79" fill="none" stroke="${C.chalk}" stroke-width="1.1" stroke-linecap="round" opacity="0.45"/>
<path d="M32 112 L60 99 M32 112 L60 125 M60 99 V125" fill="none" stroke="${C.chalk}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>
<circle cx="32" cy="112" r="1.9" fill="${C.chalk}" opacity="0.9"/>
<circle cx="86" cy="111" r="9" fill="none" stroke="${C.chalk}" stroke-width="1.3" opacity="0.8"/>
<path d="M86 111 V104 M86 111 L91 113.4" fill="none" stroke="${C.chalk}" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
<text x="46" y="126" text-anchor="middle" font-family="${FONT}" font-size="5.6" font-style="italic" fill="${C.chalk}" opacity="0.8">Fig. 1</text>
<text x="86" y="126" text-anchor="middle" font-family="${FONT}" font-size="5.6" font-style="italic" fill="${C.chalk}" opacity="0.8">Fig. 2</text>
${ink([R(18, 134, 84, 5.6, 2.5, C.wood)], { w: 1.6 })}
${ink([R(34, 131.8, 11, 3.2, 1.4, C.chalk), R(51, 132, 7, 3, 1.4, C.ochreLight)], { w: 0.9 })}
</g>`;

  // Regulator clock on the right wall: round cream face over a long case with a swinging brass pendulum.
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const r0 = i % 3 === 0 ? 15 : 16.6;
    return `<path d="M${r1(341 + Math.sin(a) * r0)} ${r1(58 - Math.cos(a) * r0)} L${r1(341 + Math.sin(a) * 18.2)} ${r1(58 - Math.cos(a) * 18.2)}" stroke="${C.ink}" stroke-width="${i % 3 === 0 ? 1.5 : 0.9}" stroke-linecap="round"/>`;
  }).join("");
  const clock = `<g>
${ink([R(321, 82, 40, 64, 5, C.woodDark)], { w: 1.8 })}
${ink([R(326, 88, 30, 52, 3, C.navyDeep)], { w: 1.5 })}
<path d="M329 93 L338 90 M328 100 L333 98.6" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.3"/>
<g class="pendulum"><path d="M341 89 V120" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/><path d="M341 89 V120" fill="none" stroke="${C.ochre}" stroke-width="1.6" stroke-linecap="round"/><circle cx="341" cy="125" r="6.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.6"/><circle cx="339" cy="123" r="1.8" fill="${C.ochreLight}"/></g>
<circle cx="341" cy="145" r="2.8" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.2"/>
${ink([O(341, 58, 25, C.wood), O(341, 58, 20, C.cream)], { w: 1.6 })}
${ticks}
<path d="M341 58 L332.3 53" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linecap="round"/>
<path d="M341 58 L352.3 51.4" fill="none" stroke="${C.ink}" stroke-width="1.7" stroke-linecap="round"/>
<circle cx="341" cy="58" r="2.3" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1"/>
<path d="M324 49 Q328 39 338 34" fill="none" stroke="${C.cream}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
</g>`;

  // Wainscot: painted green panels under a wooden rail.
  const wainscot = `<rect x="0" y="145" width="${W}" height="47" fill="${C.greenDark}"/>
${Array.from({ length: 20 }, (_, i) => `<path d="M${8 + i * 20.4} 149 V187" stroke="${C.ink}" stroke-width="1.1" opacity="0.32"/>`).join("")}
<rect x="0" y="145" width="${W}" height="5" fill="${C.ink}" opacity="0.22"/>
${ink([R(0, 137, W, 8, 0, C.wood)], { w: 1.6 })}
<rect x="0" y="138.4" width="${W}" height="1.4" fill="${C.ochreLight}" opacity="0.5"/>
${ink([R(0, 186, W, 6, 0, C.woodDark)], { w: 1.2 })}`;

  // Plank floor and the quiet braided rug in the stage zone.
  const joints = [[62, 203, 217], [152, 203, 217], [300, 203, 217], [32, 217, 234], [228, 217, 234], [342, 217, 234], [96, 234, 254], [290, 234, 254], [46, 254, 277], [190, 254, 277], [334, 254, 277], [130, 277, 300], [268, 277, 300]];
  const floor = `<rect x="0" y="192" width="${W}" height="${H - 192}" fill="url(#st-floor)"/>
${[203, 217, 234, 254, 277].map((y) => `<path d="M0 ${y} H${W}" stroke="${C.woodDark}" stroke-width="1.4" opacity="0.7"/>`).join("")}
${joints.map(([x, y1, y2]) => `<path d="M${x} ${y1} V${y2}" stroke="${C.woodDark}" stroke-width="1.2" opacity="0.6"/>`).join("")}
<rect x="0" y="192" width="${W}" height="3.4" fill="${C.ink}" opacity="0.28"/>
${halftoneFade(0, 192, W, 108, "down", 0.24)}`;

  const rug = `<g>
<ellipse cx="200" cy="240" rx="98" ry="27" fill="${C.burgundy}" stroke="${C.ink}" stroke-width="1.6"/>
<ellipse cx="200" cy="240" rx="86" ry="22.6" fill="none" stroke="${C.ochreLight}" stroke-width="2" stroke-dasharray="6 4" opacity="0.8"/>
<ellipse cx="200" cy="240" rx="71" ry="17.6" fill="${C.ochre}" opacity="0.5"/>
<ellipse cx="200" cy="240" rx="51" ry="12" fill="${C.burgundyDark}" opacity="0.5"/>
<ellipse cx="200" cy="240" rx="29" ry="6.6" fill="${C.cream}" opacity="0.32"/>
</g>`;

  // Oil lamp on a round side table, left foreground.
  const lamp = `<g>
<circle cx="54" cy="164" r="88" fill="url(#glow)" class="pulse" opacity="0.55"/>
<ellipse cx="54" cy="243" rx="27" ry="5" fill="${C.ink}" opacity="0.18"/>
${ink([E(54, 240, 20, 4.6, C.woodDark), R(50, 199, 8, 40, 3, C.woodDark)], { w: 1.6 })}
${ink([E(54, 197, 38, 8.5, C.wood)], { w: 1.8 })}
${flat([E(54, 195.8, 33, 6, C.ochreLight, { opacity: 0.35 })])}
${ink([E(54, 191, 15, 4.6, C.ochre), R(51, 179, 6, 13, 2, C.ochre)], { w: 1.5 })}
${flat([P("M42 152 Q40 168 46 180 H62 Q68 168 66 152 Z", C.glass, { opacity: 0.5 })])}
${ink([P("M42 152 Q40 168 46 180 H62 Q68 168 66 152 Z", "none")], { w: 1.5 })}
${ink([R(49.6, 147.4, 8.8, 5.2, 2.2, C.ochre)], { w: 1.4 })}
<circle cx="54" cy="145.6" r="2.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.2"/>
<g class="flicker"><path d="M54 177 C49 171 51 162 54 156 C57 162 59 171 54 177 Z" fill="${C.ochreLight}" stroke="${C.ink}" stroke-width="1.3"/><path d="M54 173 C52 170 53 165 54 162 C56 165 56 170 54 173 Z" fill="${C.cream}"/></g>
<circle class="mote" cx="34" cy="128" r="1.6" fill="${C.cream}" opacity="0.75"/>
<circle class="mote mote-b" cx="74" cy="118" r="1.2" fill="${C.cream}" opacity="0.75"/>
<circle class="mote mote-c" cx="93" cy="146" r="1.8" fill="${C.cream}" opacity="0.75"/>
<circle class="mote mote-b" cx="48" cy="104" r="1.2" fill="${C.cream}" opacity="0.75"/>
<circle class="mote" cx="84" cy="170" r="1.4" fill="${C.cream}" opacity="0.75"/>
</g>`;

  // Stack of books with an inkwell, right foreground.
  const book = (x, y, w, h, color, bands = 2) => `${ink([R(x, y, w, h, 3, color)], { w: 1.7 })}
<rect x="${x + 3}" y="${y + 2.2}" width="${w - 6}" height="1.5" rx="0.7" fill="${C.cream}" opacity="0.45"/>
<path d="M${x + w - 4.6} ${y + 1.6} V${y + h - 1.6}" fill="none" stroke="${C.cream}" stroke-width="2" opacity="0.5" stroke-linecap="round"/>
${Array.from({ length: bands }, (_, i) => `<path d="M${x + 9 + i * 8} ${y + 2} V${y + h - 2}" fill="none" stroke="${C.ochreLight}" stroke-width="1.3" opacity="0.75"/>`).join("")}`;
  const books = `<g>
<ellipse cx="353" cy="237" rx="39" ry="6" fill="${C.ink}" opacity="0.16"/>
${book(322, 223, 62, 12, C.navy, 3)}
${book(329, 212, 56, 11, C.burgundy, 2)}
${book(317, 201, 55, 11, C.green, 2)}
${book(336, 190, 42, 11, C.ochre, 1)}
${ink([R(350, 178, 14, 12, 2.4, C.navyDeep), R(353, 172, 8, 6, 1.6, C.ochre)], { w: 1.4 })}
<path d="M352.6 180.4 V187" fill="none" stroke="${C.cream}" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/>
</g>`;

  return svgDoc(`0 0 ${W} ${H}`, `${defs}
${wall}
${windowView}
${chalkboard}
${clock}
${wainscot}
${floor}
${rug}
${props ? `${lamp}\n${books}` : ""}
${printOverlay(W, H)}
${sceneCss()}`);
}
