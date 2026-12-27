// Marie — "the Explorer": the calm, determined scientist of the Curious Minds' Laboratory.
// Silhouette: dark hair centre-parted and pinned in a soft bun, a long navy dress with a high cream collar,
// a pale apron with a notebook in its pocket, and ankle boots; one hand holds a small glass vial of softly
// glowing green liquid. Prop: the glowing vial. Thought icon: a simple atom — a bright nucleus and three orbits.
import {
  C, P, E, O, R, ink, flat, limb, mitt, eye, brow, mouthFrames, clubBadge, characterCss,
  thoughtOrb, signalWaves, wobble, oval, sparklePath, svgDoc,
} from "../lib.mjs";

const SKIN = C.skin;
const SKIN_SHADE = C.skinShade;
const HAIR = "#3B2F2A"; // dark brown, between ink and inkSoft
const HAIR_LIGHT = "#7C6450"; // warm sheen, between inkSoft and wood
const NAVY = C.navy;
const NAVY_DEEP = C.navyDeep;
const NAVY_LIGHT = C.navyLight;

// Hand-drawn gouache shapes shared by the clips and the fills.
const TORSO = wobble("M77 99 Q100 89.6 123 99 L121.4 112 Q118.6 121.6 120 128 Q128.4 147 135.6 165.6 Q100 173.8 64.4 165.6 Q71.6 147 80 128 Q81.4 121.6 78.6 112 Z", 23, 0.8);
const APRON = wobble("M84.8 130.4 Q100 134.4 115.2 130.4 Q123.6 148 127.4 163.6 Q100 170.4 72.6 163.6 Q76.4 148 84.8 130.4 Z", 27, 0.7);
const FACE = wobble("M100 31 C115 31 124 43 124 58.6 C124 74 115 89 100 89 C85 89 76 74 76 58.6 C76 43 85 31 100 31 Z", 13, 0.6);
const BUN = oval(100, 16, 16.4, 9.4, 41, { amp: 0.06 });
const HAIR_BACK = wobble("M100 16 C118 16 131 24 133.4 38 C139 46 140.6 58 136.4 67 C134 77 125 82 116 80.4 L84 80.4 C75 82 66 77 63.6 67 C59.4 58 61 46 66.6 38 C69 24 82 16 100 16 Z", 43, 0.8);
// Centre-parted front hair: two swept locks over the temples, tucked behind the ears.
const SWEEP_L = "M100 25 C87 23.4 73 28 67.4 40 C61.6 47.6 60.4 58.6 64.4 68.6 C65.4 71.6 66 73.4 67 75 C68 70 68.6 64 69.6 58 C71.6 50 76.6 43 84.6 40.2 Q92 38.2 100 38.2 Z";
const SWEEP_R = "M100 25 C113 23.4 127 28 132.6 40 C138.4 47.6 139.6 58.6 135.6 68.6 C134.6 71.6 134 73.4 133 75 C132 70 131.4 64 130.4 58 C128.4 50 123.4 43 115.4 40.2 Q108 38.2 100 38.2 Z";
const BOOT_L = wobble("M83 170 L95 170 L95 181 Q95 188 88 189.4 L81 189.4 Q77 189.4 77 185.6 Q77 181 83 178 Z", 31, 0.4);
const BOOT_R = wobble("M117 170 L105 170 L105 181 Q105 188 112 189.4 L119 189.4 Q123 189.4 123 185.6 Q123 181 117 178 Z", 32, 0.4);

export default function curie() {
  const legs = `<g>
${ink([P(BOOT_L, C.inkSoft), P(BOOT_R, C.inkSoft)], { w: 1.8 })}
<path d="M79.4 186.6 Q87.6 189 95 186.6 M105 186.6 Q112.4 189 120.6 186.6" fill="none" stroke="${C.ink}" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
<path d="M84 180.4 Q88.6 178.6 92.6 180.4 M108 180.4 Q112 178.6 116.6 180.4" fill="none" stroke="${C.wood}" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>
${ink([O(80.4, 182.6, 1.5, C.ochre), O(119.6, 182.6, 1.5, C.ochre)], { w: 0.8 })}
</g>`;

  // Long navy dress: fitted bodice, green waist sash, pale apron and the club badge on the chest.
  const torso = `<g>
${ink([P(TORSO, NAVY)], { w: 2 })}
<g clip-path="url(#mc-torso)">
<path d="M116 92 Q126 101 127 118 L137 168 L106 168 Q118 134 116 92 Z" fill="${NAVY_DEEP}" opacity="0.5"/>
<path d="M109 92 L139 101 L139 170 L100 170 Q113 134 109 92 Z" fill="url(#mc-hatch)" opacity="0.42"/>
<path d="M62 156 Q100 164 138 156 L138 174 L62 174 Z" fill="${NAVY_DEEP}" opacity="0.5"/>
<path d="M66 162.4 Q100 169.4 134 162.4" fill="none" stroke="${C.green}" stroke-width="2.2" opacity="0.9"/>
<path d="M67.6 167 Q100 173.6 132.4 167" fill="none" stroke="${C.ochre}" stroke-width="1.2" opacity="0.7"/>
<path d="M80 102.4 Q86 94.6 96.6 92.4" fill="none" stroke="${NAVY_LIGHT}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
<path d="M84 134 Q76 149 71.6 163" fill="none" stroke="${NAVY_LIGHT}" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
<path d="M92 136 Q88 150 86 164 M111 137 Q116 150 119 162" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>
<path d="M100 100 V127" fill="none" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
${ink([O(100, 104.4, 1.9, C.ochre), O(100, 111, 1.9, C.ochre), O(100, 117.6, 1.9, C.ochre)], { w: 0.9 })}
</g>
${ink([P(APRON, C.chalk)], { w: 1.6 })}
<g clip-path="url(#mc-apron)">
<path d="M110 128 L130 168 L110 172 Q116 148 110 128 Z" fill="${C.paperShade}" opacity="0.6"/>
<path d="M106 128 L132 168 L114 172 Q118 148 106 128 Z" fill="url(#mc-hatch)" opacity="0.25"/>
<path d="M82.6 135 Q78.6 146 76.6 158" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round" opacity="0.85"/>
<path d="M74 160.6 Q100 167.2 126 160.6" fill="none" stroke="${C.green}" stroke-width="1.8" opacity="0.85"/>
<path d="M93 134 Q89 148 88 162 M109 134 Q113 148 115 162" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.32"/>
</g>
<g>
<path d="M101.2 141.4 L107.4 140.2 L107.4 147.6 L101.2 148.6 Z" fill="${C.burgundy}" stroke="${C.ink}" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M102.6 143 H106.4 M102.4 145.2 H106.2" fill="none" stroke="${C.cream}" stroke-width="0.8" opacity="0.7"/>
${ink([P("M92.6 146.2 H107.4 V153.4 Q107 158.4 100 158.8 Q93 158.4 92.6 153.4 Z", C.chalk)], { w: 1.3 })}
<path d="M94.8 148.2 H105.2" fill="none" stroke="${C.ink}" stroke-width="1" stroke-linecap="round" opacity="0.45"/>
</g>
${ink([P("M79.6 125.2 Q100 130 120.4 125.2 L121.4 130.6 Q100 135.6 78.6 130.6 Z", C.green)], { w: 1.5 })}
<path d="M84 127.4 Q100 131 115 128.2" fill="none" stroke="${C.greenLight}" stroke-width="1.4" stroke-linecap="round" opacity="0.75"/>
${ink([P("M79.4 129.6 Q73.6 134 71.8 141.6 Q75.6 141.4 78.4 135.4 Z", C.green), P("M82.4 131 Q82.6 138 85.6 144 Q82 143.6 80.6 137.4 Z", C.greenDark)], { w: 1.3 })}
${ink([E(81, 130.4, 3.6, 3.2, C.green)], { w: 1.4 })}
<circle cx="80.2" cy="129.8" r="1" fill="${C.greenLight}" opacity="0.8"/>
${ink([P("M89.6 95.4 L91 87.4 Q100 91.2 109 87.4 L110.4 95.4 Q100 100.2 89.6 95.4 Z", C.cream)], { w: 1.6 })}
<path d="M93 89.6 Q100 92.6 107 89.6" fill="none" stroke="${C.paperShade}" stroke-width="1.3" stroke-linecap="round" opacity="0.9"/>
${ink([O(100, 95.8, 2.4, C.ochre)], { w: 1.1 })}
<circle cx="99.2" cy="95" r="0.8" fill="${C.cream}" opacity="0.8"/>
${clubBadge(111.5, 110.4, 4.9)}
</g>`;

  // Head: soft bun with an ochre pin, centre-parted dark hair, gentle determined face, small frizzy wisps.
  const head = `<g class="head">
${ink([P(BUN, HAIR)], { w: 2 })}
<path d="M89 15 Q95 8.4 103.4 9.2 M92.6 19 Q99 15.2 107 16.4" fill="none" stroke="${HAIR_LIGHT}" stroke-width="1.5" stroke-linecap="round" opacity="0.55"/>
<path d="M87.4 22 L95.6 9.8" fill="none" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round"/>
<path d="M87.4 22 L95.6 9.8" fill="none" stroke="${C.ochre}" stroke-width="1.8" stroke-linecap="round"/>
<circle cx="96.2" cy="8.8" r="2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="1.1"/>
<path d="M84.4 17 q-4 -2 -5 1.4 M115.6 17.2 q4 -2 5 1.4" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P(HAIR_BACK, HAIR)], { w: 2 })}
<path d="M72.6 35 Q80 24 94 19.6" fill="none" stroke="${HAIR_LIGHT}" stroke-width="2.2" stroke-linecap="round" opacity="0.4"/>
<path d="M66.6 48 Q64 56 67.2 65 M133.4 48 Q136 56 132.8 65" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>
${ink([P(FACE, SKIN)], { w: 1.8 })}
<g clip-path="url(#mc-face)">
<path d="M76 62 Q77 44 90 33 L82 36 Q72 48 73 64 Z" fill="${SKIN_SHADE}" opacity="0.5"/>
<path d="M106 30 L126 38 L126 92 L106 92 Q118 64 106 30 Z" fill="url(#mc-hatch)" opacity="0.26"/>
<path d="M77 74 Q84 86 96 89 L88 90 Q78 84 75 74 Z" fill="${SKIN_SHADE}" opacity="0.35"/>
</g>
<circle class="cheek" cx="85" cy="71" r="4.2" fill="${C.rose}" opacity="0.5"/>
<circle class="cheek" cx="115" cy="71" r="4.2" fill="${C.rose}" opacity="0.5"/>
${eye(90, 58.6, { rx: 6.4, ry: 7.4, pupil: 3.8, look: [0.6, 1.2], side: "l" })}
${eye(110, 58.6, { rx: 6.4, ry: 7.4, pupil: 3.8, look: [0.6, 1.2], side: "r" })}
<path d="M83.8 54.2 l-2.4 -1.4 M116.2 54.2 l2.4 -1.4" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
${brow(82, 48.6, 95.6, 49.2, 3.2, "l", 2.6)}
${brow(104.4, 49.2, 118, 48.6, 3.2, "r", 2.6)}
<path d="M100.8 58.6 Q102.8 63 101.4 65.8 Q99.8 67.8 96.6 66.2" fill="none" stroke="${C.ink}" stroke-width="1.7" stroke-linecap="round"/>
<ellipse cx="99" cy="66.6" rx="3" ry="1.5" fill="${SKIN_SHADE}" opacity="0.55"/>
${ink([P(SWEEP_L, HAIR), P(SWEEP_R, HAIR)], { w: 1.9 })}
<path d="M95 30 C86 31 79 37 75.6 46.4" fill="none" stroke="${HAIR_LIGHT}" stroke-width="1.7" stroke-linecap="round" opacity="0.5"/>
<path d="M105 30 C114 31 121 37 124.4 46.4" fill="none" stroke="${HAIR_LIGHT}" stroke-width="1.7" stroke-linecap="round" opacity="0.35"/>
<path d="M100 26.6 V37.8" fill="none" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
${ink([E(72.2, 62, 4, 6, SKIN), E(127.8, 62, 4, 6, SKIN)], { w: 1.5 })}
<path d="M71.4 59.6 Q73.6 62 71.8 64.8 M128.6 59.6 Q126.4 62 128.2 64.8" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.3" stroke-linecap="round"/>
<path d="M77.6 47.4 q-3.6 -3.2 -5.4 0.4 q-1 2.4 1.8 2.8 M122.4 47.4 q3.6 -3.2 5.4 0.4 q1 2.4 -1.8 2.8 M84.6 41.4 q-2.6 -3 -5.6 -1 M115.4 41.4 q2.6 -3 5.6 -1 M67.6 70 q-3.6 1.6 -2.8 5 M132.4 70 q3.6 1.6 2.8 5" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
${mouthFrames(100, 74.8, { w: 7.8 })}
</g>`;

  // The glowing vial and the arm that holds it are present in every state.
  const vial = `<g transform="translate(63.6 131.6) rotate(-5) scale(1.06)">
<g class="mc-vial-glow"><ellipse cx="0" cy="-14" rx="23" ry="23.4" fill="url(#mc-glow)"/></g>
${flat([P("M-4.8 -27 L4.8 -27 L4.8 -8 Q4.8 -1 0 -1 Q-4.8 -1 -4.8 -8 Z", C.glass, { opacity: 0.55 })])}
<path d="M-3.2 -15.6 H3.2 V-8 Q3.2 -3 0 -2.8 Q-3.2 -3 -3.2 -8 Z" fill="${C.glowGreen}"/>
<path d="M-1.6 -14.6 Q-2.4 -10 -1.6 -5.4" fill="none" stroke="${C.cream}" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>
<g class="mc-bubble mc-b2"><circle cx="1.2" cy="-6.4" r="1.1" fill="${C.cream}"/></g>
<g class="mc-bubble mc-b3"><circle cx="-0.8" cy="-9" r="0.9" fill="${C.cream}"/></g>
<path d="M-3.4 -25 Q-3.8 -16 -2.8 -11" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P("M-4.8 -27 L4.8 -27 L4.8 -8 Q4.8 -1 0 -1 Q-4.8 -1 -4.8 -8 Z", "none")], { w: 1.5 })}
${ink([R(-5.8, -29.6, 11.6, 3.4, 1.5, C.glass)], { w: 1.3 })}
${ink([P("M-3.4 -35 L3.4 -35 L2.8 -29.2 L-2.8 -29.2 Z", C.wood)], { w: 1.3 })}
<g class="mc-twinkle"><path d="${sparklePath(8.4, -31.4, 3.4)}" fill="${C.cream}" stroke="${C.ochre}" stroke-width="0.6"/></g>
<g class="mc-twinkle mc-tw-2"><path d="${sparklePath(-9, -31, 2.2)}" fill="${C.cream}" stroke="${C.ochre}" stroke-width="0.5"/></g>
</g>`;
  const armL = `<g>${limb("M80 103 C68 108 59 116 61.6 124.6", NAVY, 9)}${ink([E(63, 125.4, 5.4, 4.6, C.cream)], { w: 1.4 })}${vial}${mitt("fist", 66.6, 132.4, SKIN, { rot: 16, s: 0.82 })}</g>`;

  const idle = `<g data-when="idle">${limb("M121 102 C130 112 132.6 126 128.6 139", NAVY, 9)}${mitt("fist", 127.6, 144.4, SKIN, { rot: -20, s: 0.8 })}</g>`;

  const talking = `<g data-when="talking"><g class="arm-wave">${limb("M121 102 C137 98 147 89 151.6 77", NAVY, 9)}${mitt("open", 153.6, 72.6, SKIN, { rot: 24, s: 0.84 })}</g></g>`;

  // Thought icon: a simple atom — glowing nucleus and three elliptical orbits with a few electrons.
  const atom = `<circle cx="158" cy="40" r="10" fill="url(#mc-glow)" opacity="0.75"/>
<ellipse cx="158" cy="40" rx="13.4" ry="5.2" fill="none" stroke="${C.greenDark}" stroke-width="1.5" transform="rotate(30 158 40)"/>
<ellipse cx="158" cy="40" rx="13.4" ry="5.2" fill="none" stroke="${C.greenDark}" stroke-width="1.5" transform="rotate(90 158 40)"/>
<ellipse cx="158" cy="40" rx="13.4" ry="5.2" fill="none" stroke="${C.ochreDeep}" stroke-width="1.5" transform="rotate(150 158 40)"/>
<circle cx="168.8" cy="46.2" r="2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="163.2" cy="40" r="2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="147.2" cy="46.2" r="2" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="158" cy="40" r="3.8" fill="${C.glowGreen}" stroke="${C.ink}" stroke-width="1.3"/>
<circle cx="156.8" cy="38.8" r="1.3" fill="${C.cream}"/>`;
  const thinking = `<g data-when="thinking">${limb("M121 103 C137 112 136 93 123.6 86.6", NAVY, 9)}${mitt("point", 119.4, 87.2, SKIN, { rot: -55, s: 0.74 })}
${thoughtOrb(158, 40, 22, [131, 72], atom)}</g>`;

  const listening = `<g data-when="listening">${limb("M121 102 C137 99 144.6 88.6 139.4 75.6", NAVY, 9)}${mitt("cup", 136.4, 69.6, SKIN, { rot: -16, s: 0.8, flip: true })}
${signalWaves(145.4, 57.6, 1)}</g>`;

  const css = characterCss(`
    .mc-vial-glow, .mc-bubble, .mc-twinkle { transform-box: fill-box; transform-origin: center; }
    .mc-vial-glow { opacity: 0.85; }
    .mc-bubble { opacity: 0; }
    .mc-twinkle { opacity: 0.85; }
    @media (prefers-reduced-motion: no-preference) {
      .mc-vial-glow { animation: mc-glow-pulse 3.2s ease-in-out infinite; }
      .mc-bubble { animation: mc-bubble-rise 2.8s ease-out infinite; }
      .mc-b2 { animation-delay: 0.9s; }
      .mc-b3 { animation-delay: 1.8s; }
      .mc-twinkle { animation: mc-twinkle 2.6s ease-in-out infinite; }
      .mc-tw-2 { animation-delay: 1.3s; }
    }
    @keyframes mc-glow-pulse { 0%, 100% { opacity: 0.55; transform: scale(0.92); } 50% { opacity: 1; transform: scale(1.08); } }
    @keyframes mc-bubble-rise { 0% { opacity: 0; transform: translateY(4px) scale(0.7); } 25% { opacity: 0.9; } 80% { opacity: 0.8; } 100% { opacity: 0; transform: translateY(-11px) scale(1.05); } }
    @keyframes mc-twinkle { 0%, 100% { opacity: 0.35; transform: scale(0.76) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(16deg); } }`);

  const defs = `<defs>
<clipPath id="mc-torso"><path d="${TORSO}"/></clipPath>
<clipPath id="mc-apron"><path d="${APRON}"/></clipPath>
<clipPath id="mc-face"><path d="${FACE}"/></clipPath>
<pattern id="mc-hatch" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V3.6" stroke="${C.ink}" stroke-width="0.6" opacity="0.5"/></pattern>
<radialGradient id="mc-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.glowGreen}" stop-opacity="0.75"/><stop offset="0.55" stop-color="${C.glowGreen}" stop-opacity="0.32"/><stop offset="1" stop-color="${C.glowGreen}" stop-opacity="0"/></radialGradient>
</defs>`;

  const body = `${defs}
<ellipse cx="100" cy="193" rx="38" ry="5" fill="${C.ink}" opacity="0.2"/>
<g class="bob">
${ink([R(93, 80, 14, 18, 4, SKIN)], { w: 1.6 })}
${flat([E(100, 86.8, 6.2, 3, SKIN_SHADE, { opacity: 0.5 })])}
${legs}
${torso}
${head}
${armL}
${idle}${talking}${thinking}${listening}
</g>
${css}`;
  return svgDoc("0 0 200 200", body);
}
