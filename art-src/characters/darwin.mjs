// Charles — "the Naturalist": the kind, unhurried observer of the Curious Minds' Greenhouse.
// Silhouette: a tall bald domed crown, white side hair, heavy white brows and a long full white beard flowing over a
// dark green Victorian frock coat with a burgundy waistcoat. Prop: a brass magnifying glass. Thought icon: tree of life.
import {
  C, P, E, O, R, ink, flat, limb, mitt, eye, mouthFrames, clubBadge, characterCss,
  thoughtOrb, signalWaves, wobble, sparklePath, svgDoc, r1,
} from "../lib.mjs";

const SKIN = C.skin;
const SKIN_SHADE = C.skinShade;
const HAIR = C.cream;
const COAT = C.green;
const COAT_DARK = C.greenDark;
const WAIST = C.burgundy;
const WAIST_DARK = C.burgundyDark;

const TORSO = wobble("M77 99 Q100 88 123 99 L131 116 Q137 138 136 162 Q100 171 64 162 Q63 138 69 116 Z", 5, 0.8);
const FACE = wobble("M100 23 C122 23 132 39 131 57 C130 80 118 98 100 99 C82 98 70 80 69 57 C68 39 78 23 100 23 Z", 7, 0.6);
const BEARD = wobble(
  "M71 64 C66 73 66 86 74 96 C82 107 90 115 100 119 C110 115 118 107 126 96 C134 86 134 73 129 64 C125 68 121 72 116 76 C114 82 114 88 112 93 C109 97 105 99 100 100 C95 99 91 97 88 93 C86 88 86 82 84 76 C79 72 75 68 71 64 Z",
  9, 0.7,
);
const WAISTCOAT = "M86 95 Q100 102 114 95 L112 151 Q100 156 88 151 Z";

export default function darwin() {
  const legs = `<g>
${ink([P(wobble("M82 148 L96 148 L94 178 L84 178 Z", 11, 0.5), C.navy)], { w: 1.8 })}
${ink([P(wobble("M104 148 L118 148 L116 178 L106 178 Z", 12, 0.5), C.navy)], { w: 1.8 })}
<path d="M88 156 L87 174 M112 156 L113 174" fill="none" stroke="${C.navyDeep}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P("M84 178 L95 178 Q98 181 98 186 Q98 190 93 190 L85 190 Q80 190 80 186 Q80 181 84 178 Z", C.inkSoft)], { w: 1.8 })}
${ink([P("M116 178 L105 178 Q102 181 102 186 Q102 190 107 190 L115 190 Q120 190 120 186 Q120 181 116 178 Z", C.inkSoft)], { w: 1.8 })}
<path d="M84 183 Q88 181 93 182 M116 183 Q112 181 107 182" fill="none" stroke="${C.wood}" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
</g>`;

  const hemTicks = Array.from({ length: 12 }, (_, i) => `<path d="M${r1(70 + i * 5.5)} ${r1(159 + Math.sin(i * 0.8) * 1.2)} v7" stroke="${C.ink}" stroke-width="0.9" opacity="0.3"/>`).join("");
  const torso = `<g>
${ink([P(TORSO, COAT)], { w: 2 })}
<g clip-path="url(#cd-torso)">
<path d="M112 90 L138 102 L140 172 L106 172 Q118 134 112 90 Z" fill="${COAT_DARK}" opacity="0.6"/>
<path d="M112 90 L140 100 L140 174 L104 174 Q114 132 112 90 Z" fill="url(#cd-hatch)" opacity="0.5"/>
<path d="M58 154 Q100 166 142 154 L142 176 L58 176 Z" fill="${COAT_DARK}" opacity="0.9"/>
${hemTicks}
<path d="M80 104 Q86 96 96 93" fill="none" stroke="${C.greenLight}" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
<path d="M73 130 Q75 146 71 160 M127 130 Q125 146 129 160" fill="none" stroke="${C.ink}" stroke-width="1" stroke-linecap="round" opacity="0.32"/>
</g>
${ink([P(WAISTCOAT, WAIST)], { w: 1.5 })}
<g clip-path="url(#cd-waist)">
<path d="M103 92 L116 96 L114 158 L98 158 Q105 130 103 92 Z" fill="${WAIST_DARK}" opacity="0.55"/>
<path d="M106 92 L118 96 L114 158 L101 158 Z" fill="url(#cd-hatch)" opacity="0.38"/>
</g>
${ink([P("M86 93 L73 100 L96 131 L100 127 Z", COAT_DARK), P("M114 93 L127 100 L104 131 L100 127 Z", COAT_DARK)], { w: 1.5 })}
<path d="M77 103 L93 126 M123 103 L107 126" fill="none" stroke="${C.greenLight}" stroke-width="1.1" stroke-linecap="round" opacity="0.55"/>
<path d="M100 121 V151" fill="none" stroke="${WAIST_DARK}" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
${ink([O(100, 128, 2.1, C.ochre), O(100, 137, 2.1, C.ochre), O(100, 146, 2.1, C.ochre)], { w: 1 })}
<path d="M100 131 Q105 137 110 136" fill="none" stroke="${C.ochre}" stroke-width="1.3" stroke-linecap="round"/>
<circle cx="110.6" cy="136" r="1.6" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.6"/>
${clubBadge(86.5, 122.5, 5)}
</g>`;

  // Thought icon: a branching tree-of-life sketch growing from one ochre root.
  const treeIcon = `<g fill="none" stroke="${C.ink}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
<path d="M158 54 C158 51 158 49 158 46 M158 49 C155 47 152 44 151 41 M158 48 C162 46 165 43 166 40"/>
<path d="M151 41 C150 38 149 36 148 33 M151 41 C153 38 155 36 156 33 M166 40 C165 37 164 35 164 32 M166 40 C168 38 170 36 171 33"/>
<path d="M153 51 C149 50 147 48 145 46 M163 51 C167 50 169 48 171 46" opacity="0.6"/>
</g>
<circle cx="148" cy="32" r="2.6" fill="${C.green}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="156" cy="32" r="2.6" fill="${C.greenLight}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="164" cy="31" r="2.6" fill="${C.green}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="171" cy="32" r="2.6" fill="${C.greenLight}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="145" cy="45" r="2.2" fill="${C.green}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="171" cy="45" r="2.2" fill="${C.green}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="158" cy="53.4" r="2.4" fill="${C.ochre}" stroke="${C.ink}" stroke-width="0.9"/>`;

  const head = `<g class="head">
${ink([P("M74 44 C68 43 62 47 59 53 C57 58 57 62 56 66 C56 70 58 73 62 74 C66 75 71 74 73 71 C76 68 77 64 76 60 C75 55 78 51 84 47 Z", HAIR)], { w: 1.8 })}
${ink([P("M126 44 C132 43 138 47 141 53 C143 58 143 62 144 66 C144 70 142 73 138 74 C134 75 129 74 127 71 C124 68 123 64 124 60 C125 55 122 51 116 47 Z", HAIR)], { w: 1.8 })}
<path d="M65 50 C61 56 60 61 60 67 M72 47 C68 53 67 58 67 64 M135 50 C139 56 140 61 140 67 M128 47 C132 53 133 58 133 64" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/>
<path d="M57 69 Q60 73 64 73 M143 69 Q140 73 136 73" fill="none" stroke="${C.inkSoft}" stroke-width="1" stroke-linecap="round" opacity="0.6"/>
${ink([P(FACE, SKIN)], { w: 1.8 })}
<g clip-path="url(#cd-face)">
<path d="M69 60 Q71 38 88 27 L80 31 Q66 44 69 60 Z" fill="${SKIN_SHADE}" opacity="0.5"/>
<path d="M108 22 L133 30 L133 96 L110 96 Q120 70 108 22 Z" fill="url(#cd-hatch)" opacity="0.3"/>
<path d="M78 44 Q86 36 96 33" fill="none" stroke="${C.cream}" stroke-width="2.8" stroke-linecap="round" opacity="0.7"/>
<path d="M85 30 Q93 25 103 24" fill="none" stroke="${C.cream}" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>
<path d="M89 41 Q100 38 111 41" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.1" stroke-linecap="round" opacity="0.6"/>
</g>
${flat([E(89, 60.5, 8.6, 7.8, SKIN_SHADE, { opacity: 0.4 }), E(111, 60.5, 8.6, 7.8, SKIN_SHADE, { opacity: 0.4 })])}
${flat([E(87, 73, 3.4, 2.5, C.rose, { opacity: 0.5, class: "cheek" }), E(113, 73, 3.4, 2.5, C.rose, { opacity: 0.5, class: "cheek" })])}
${eye(89, 60.5, { rx: 6.3, ry: 6.9, pupil: 3.7, look: [0.4, 1.0], side: "l" })}
${eye(111, 60.5, { rx: 6.3, ry: 6.9, pupil: 3.7, look: [0.4, 1.0], side: "r" })}
<g class="brow brow-l"><path d="M79 53 Q88 45 97 50" fill="none" stroke="${C.ink}" stroke-width="6.6" stroke-linecap="round"/><path d="M80 53 Q88 46.6 96 50.8" fill="none" stroke="${HAIR}" stroke-width="4" stroke-linecap="round"/></g>
<g class="brow brow-r"><path d="M121 53 Q112 45 103 50" fill="none" stroke="${C.ink}" stroke-width="6.6" stroke-linecap="round"/><path d="M120 53 Q112 46.6 104 50.8" fill="none" stroke="${HAIR}" stroke-width="4" stroke-linecap="round"/></g>
${ink([P("M100 56 C105 56 107 61 107 66 Q106 72 100 73 Q94 72 93 66 Q92 61 96 58 Q98 56 100 56 Z", SKIN_SHADE)], { w: 1.5 })}
<path d="M97 59 Q99 57 102 58" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P(BEARD, HAIR)], { w: 1.8 })}
<g clip-path="url(#cd-beard)">
<path d="M112 66 L140 70 L140 126 L102 126 Q114 104 112 66 Z" fill="${C.paperShade}" opacity="0.75"/>
<path d="M112 66 L140 70 L140 126 L102 126 Q114 104 112 66 Z" fill="url(#cd-hatch)" opacity="0.32"/>
<path d="M72 68 Q66 82 72 94" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round" opacity="0.9"/>
</g>
<path d="M76 70 C70 82 74 95 82 105 M84 78 C80 89 84 101 91 111 M92 95 C92 103 95 111 99 116" fill="none" stroke="${C.inkSoft}" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
<path d="M124 70 C130 82 126 95 118 105 M116 78 C120 89 116 101 109 111 M108 95 C108 103 105 111 101 116" fill="none" stroke="${C.inkSoft}" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
<path d="M100 103 V115" fill="none" stroke="${C.inkSoft}" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/>
${mouthFrames(100, 80, { w: 8.2 })}
</g>`;

  // The brass magnifying glass and the arm holding it are present in every state.
  const lens = `<g>
<path d="M55.5 116.5 L66 134.5" fill="none" stroke="${C.ink}" stroke-width="6.4" stroke-linecap="round"/>
<path d="M55.5 116.5 L66 134.5" fill="none" stroke="${C.ochreDeep}" stroke-width="3.6" stroke-linecap="round"/>
<path d="M56.6 118.4 L63.4 130.4" fill="none" stroke="${C.ochreLight}" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
${ink([O(48, 108, 12.2, C.ochre)], { w: 1.8 })}
${ink([O(48, 108, 8.6, C.glass)], { w: 1.3 })}
<path d="M46 101.2 A7 7 0 0 0 41.1 107.4" fill="none" stroke="${C.cream}" stroke-width="1.8" stroke-linecap="round" opacity="0.95"/>
<circle cx="45.2" cy="102.8" r="1.25" fill="${C.cream}" opacity="0.95"/>
<path class="cd-glint" d="${sparklePath(59, 97.6, 3.6)}" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.6" stroke-linejoin="round"/>
</g>`;
  const armL = `<g>${lens}${limb("M78 104 C64 108 54 119 58 131", COAT, 9)}${mitt("fist", 64, 137, SKIN, { rot: 16, s: 0.82 })}</g>`;

  const idle = `<g data-when="idle">${limb("M122 103 C131 113 133 127 128 140", COAT, 9)}${mitt("fist", 127, 145, SKIN, { rot: -22, s: 0.8 })}</g>`;

  const talking = `<g data-when="talking"><g class="arm-wave">${limb("M122 103 C138 99 148 88 152 76", COAT, 9)}${mitt("open", 154, 71, SKIN, { rot: 24, s: 0.84 })}</g></g>`;

  const thinking = `<g data-when="thinking">${limb("M122 103 C138 113 136 93 123 88", COAT, 9)}${mitt("point", 119, 89, SKIN, { rot: -58, s: 0.76 })}
${thoughtOrb(158, 40, 22, [132, 72], treeIcon)}</g>`;

  const listening = `<g data-when="listening">${limb("M122 102 C138 99 145 88 139 75", COAT, 9)}${mitt("cup", 136, 69, SKIN, { rot: -16, s: 0.8, flip: true })}
${signalWaves(149, 55, 1)}</g>`;

  const css = characterCss(`
    .cd-glint { transform-box: fill-box; transform-origin: center; }
    @media (prefers-reduced-motion: no-preference) {
      .cd-glint { animation: cd-glint 3.4s ease-in-out infinite; }
    }
    @keyframes cd-glint { 0%, 100% { opacity: 0.35; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.12); } }`);

  const defs = `<defs>
<clipPath id="cd-torso"><path d="${TORSO}"/></clipPath>
<clipPath id="cd-face"><path d="${FACE}"/></clipPath>
<clipPath id="cd-waist"><path d="${WAISTCOAT}"/></clipPath>
<clipPath id="cd-beard"><path d="${BEARD}"/></clipPath>
<pattern id="cd-hatch" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V3.6" stroke="${C.ink}" stroke-width="0.6" opacity="0.5"/></pattern>
</defs>`;

  const body = `${defs}
<ellipse cx="100" cy="193" rx="42" ry="5.5" fill="${C.ink}" opacity="0.2"/>
<g class="bob">
${ink([R(92.5, 82, 15, 14, 4, SKIN)], { w: 1.6 })}
${legs}
${torso}
${head}
${armL}
${idle}${talking}${thinking}${listening}
</g>
${css}`;
  return svgDoc("0 0 200 200", body);
}
