// Albert — "the Thinker": the woolly-haired professor of the Curious Minds' Study.
// Silhouette: a wild white hair halo, a big walrus moustache, a burgundy cardigan with a pipe in one hand.
// Prop: a wooden pipe with a curl of smoke. Thought icon: light cone and E=mc².
import {
  C, FONT, P, E, O, R, L, ink, limb, mitt, eye, mouthFrames, clubBadge, characterCss,
  thoughtOrb, signalWaves, wobble, svgDoc, r1,
} from "../lib.mjs";

const SKIN = C.skin;
const SKIN_SHADE = C.skinShade;
const HAIR = C.cream;
const CARDIGAN = C.burgundy;
const CARDIGAN_DARK = C.burgundyDark;
const PIPE_WOOD = "#6F3B30"; // burgundy-brown briar bowl between burgundy and woodDark
const PIPE_STEM = "#8A5A34"; // warmer briar stem so it separates from the cardigan

const TORSO = wobble("M77 98 Q100 88 123 98 L132 116 Q134 134 131 151 Q100 157 69 151 Q66 134 68 116 Z", 5, 0.8);
const FACE = wobble("M100 28 C118 28 128 42 128 60 C128 78 116 91 100 91 C84 91 72 78 72 60 C72 42 82 28 100 28 Z", 7, 0.6);
const HAIR_BACK = wobble(
  "M99 13 C104 6 114 6 118 12 C126 8 135 14 135 22 C143 24 147 33 144 41 C150 46 149 56 144 60 C147 68 141 76 133 75 L67 75 C59 76 53 68 56 60 C51 56 50 46 56 41 C53 33 57 24 65 22 C65 14 74 8 82 12 C86 6 96 6 99 13 Z",
  9, 0.9,
);

export default function einstein() {
  const legs = `<g>
${ink([P(wobble("M82 146 L96 146 L94 178 L84 178 Z", 11, 0.5), C.navy)], { w: 1.8 })}
${ink([P(wobble("M104 146 L118 146 L116 178 L106 178 Z", 12, 0.5), C.navy)], { w: 1.8 })}
<path d="M88 152 L87 174 M112 152 L113 174" fill="none" stroke="${C.navyDeep}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P("M84 178 L95 178 Q98 181 98 186 Q98 190 93 190 L85 190 Q80 190 80 186 Q80 181 84 178 Z", C.inkSoft)], { w: 1.8 })}
${ink([P("M116 178 L105 178 Q102 181 102 186 Q102 190 107 190 L115 190 Q120 190 120 186 Q120 181 116 178 Z", C.inkSoft)], { w: 1.8 })}
<path d="M84 183 Q88 181 93 182 M116 183 Q112 181 107 182" fill="none" stroke="${C.wood}" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
</g>`;

  const hemTicks = Array.from({ length: 11 }, (_, i) => `<path d="M${r1(72 + i * 5.6)} ${r1(148 + Math.sin(i * 0.8) * 0.6)} v6" stroke="${C.ink}" stroke-width="0.9" opacity="0.3"/>`).join("");
  const torso = `<g>
${ink([P(TORSO, CARDIGAN)], { w: 2 })}
<g clip-path="url(#ae-torso)">
<path d="M116 88 Q125 98 128 112 L134 156 L108 156 Q117 130 112 100 Z" fill="${CARDIGAN_DARK}" opacity="0.55"/>
<path d="M112 90 L136 100 L136 158 L102 158 Q112 130 112 90 Z" fill="url(#ae-hatch)" opacity="0.5"/>
<path d="M62 146 Q100 152 138 146 L138 162 L62 162 Z" fill="${CARDIGAN_DARK}" opacity="0.9"/>
${hemTicks}
<path d="M81 103 Q86 95 97 92" fill="none" stroke="${C.burgundyLight}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
</g>
${ink([P("M88 93 L100 114 L112 93 Q100 88 88 93 Z", C.cream)], { w: 1.5 })}
${ink([P("M89 91 L80 97 L88 104 Z", C.cream), P("M111 91 L120 97 L112 104 Z", C.cream)], { w: 1.4 })}
<path d="M100 114 V149" fill="none" stroke="${C.burgundyDark}" stroke-width="1.6" stroke-linecap="round"/>
${ink([O(100, 121, 2.2, C.ochre), O(100, 132, 2.2, C.ochre), O(100, 143, 2.2, C.ochre)], { w: 1 })}
${ink([P("M76 125 Q85 128 94 125 L93 140 Q85 143 77 140 Z", CARDIGAN_DARK, { opacity: 0.45 })], { w: 1.3 })}
<path d="M79 128 Q85 130 91 128" fill="none" stroke="${C.ink}" stroke-width="0.9" stroke-linecap="round" opacity="0.45" stroke-dasharray="1.6 1.8"/>
${clubBadge(113, 112, 5.2)}
</g>`;

  const head = `<g class="head">
${ink([P(HAIR_BACK, HAIR)], { w: 2 })}
<path d="M58 54 Q56 42 62 32 Q61 46 66 58 Z" fill="${C.paperShade}" opacity="0.7"/>
<path d="M84 16 Q90 21 86 27 M112 15 Q108 22 113 27 M66 31 Q74 30 78 25 M127 36 Q134 42 131 49 M60 64 Q66 62 71 66 M140 62 Q134 60 129 65" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
${ink([E(69, 62, 5.2, 6.8, SKIN), E(131, 62, 5.2, 6.8, SKIN)], { w: 1.6 })}
<path d="M68 59 Q71 62 69 65 M132 59 Q129 62 131 65" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.3" stroke-linecap="round"/>
${ink([P(FACE, SKIN)], { w: 1.8 })}
<g clip-path="url(#ae-face)">
<path d="M70 62 Q72 40 88 29 L80 33 Q66 46 70 62 Z" fill="${SKIN_SHADE}" opacity="0.55"/>
<path d="M108 26 L132 30 L132 94 L112 94 Q120 70 108 26 Z" fill="url(#ae-hatch)" opacity="0.32"/>
</g>
<circle class="cheek" cx="85" cy="71" r="4.2" fill="${C.rose}" opacity="0.5"/>
<circle class="cheek" cx="115" cy="71" r="4.2" fill="${C.rose}" opacity="0.5"/>
${eye(90, 58.5, { rx: 6.4, ry: 7.4, pupil: 3.8, look: [0.6, 1.2], side: "l" })}
${eye(110, 58.5, { rx: 6.4, ry: 7.4, pupil: 3.8, look: [0.6, 1.2], side: "r" })}
<g class="brow brow-l"><path d="M81 46 Q89 40 97 45" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M81 46 Q89 40 97 45" fill="none" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round"/></g>
<g class="brow brow-r"><path d="M103 45 Q111 40 119 46" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M103 45 Q111 40 119 46" fill="none" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round"/></g>
${ink([P("M100 56 C104 56 106 61 105 65 Q102 70 97 67 Q93 63 96 59 Q97 56 100 56 Z", SKIN_SHADE)], { w: 1.5 })}
<path d="M97 58 Q99 56 101 57" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P("M74 46 Q68 32 80 24 Q82 30 88 28 Q86 36 94 34 Q88 44 78 48 Z", HAIR)], { w: 1.6 })}
${ink([P("M126 46 Q132 32 120 24 Q118 30 112 28 Q114 36 106 34 Q112 44 122 48 Z", HAIR)], { w: 1.6 })}
${ink([P("M92 28 Q100 20 108 28 Q104 32 100 30 Q96 32 92 28 Z", HAIR)], { w: 1.5 })}
${ink([P("M73 56 Q64 53 62 60 Q66 65 73 62 Z", HAIR), P("M127 56 Q136 53 138 60 Q134 65 127 62 Z", HAIR)], { w: 1.5 })}
${ink([P("M100 71 C93 66 81 67 72 75 C80 79 92 79 100 76 Z", HAIR), P("M100 71 C107 66 119 67 128 75 C120 79 108 79 100 76 Z", HAIR)], { w: 1.6 })}
<path d="M100 71.6 V76" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/>
${mouthFrames(100, 79, { w: 7.6 })}
</g>`;

  // The pipe and the arm holding it are present in every state.
  // A pear-shaped burgundy-brown bowl with a dark open mouth, a long slender curved stem running through the hand
  // to a dark mouthpiece, and one thin smoke curl drifting up at an angle.
  const pipe = `<g>
<g class="ae-smoke"><path d="M48.5 123.5 C44 118.5 53 114 49 108 C46 103 52.5 100 55.5 94" fill="none" stroke="${C.inkSoft}" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/></g>
${ink([P("M42 128 C41 136 41.5 142 44.5 146.4 C47.5 150.4 53.5 150.6 56.4 146.2 C58.8 142 58.6 135 57.5 128 Z", PIPE_WOOD)], { w: 1.8 })}
<path d="M43.6 133 Q43.4 140 46.2 144.6" fill="none" stroke="${C.ochreLight}" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
<path d="M49 134 C50.4 139 51.6 142 53 144.6" fill="none" stroke="${C.burgundyDark}" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="49.7" cy="127.6" rx="8.1" ry="3.2" fill="${PIPE_WOOD}" stroke="${C.ink}" stroke-width="1.6"/>
<ellipse cx="49.7" cy="127.4" rx="5.7" ry="2" fill="${C.ink}"/>
<path d="M47.6 127.2 Q49.7 126.4 51.6 127.2" fill="none" stroke="${C.burgundyDark}" stroke-width="0.8" opacity="0.7"/>
<path d="M56.6 139 C66 137.4 76 134 84 128.4 C89 124.6 92.4 120.6 95.6 116.4" fill="none" stroke="${C.ink}" stroke-width="5.6" stroke-linecap="round"/>
<path d="M56.6 139 C66 137.4 76 134 84 128.4 C89 124.6 92.4 120.6 95.6 116.4" fill="none" stroke="${PIPE_STEM}" stroke-width="3.2" stroke-linecap="round"/>
<path d="M58 137.6 C67 136 76.4 132.6 84.4 127" fill="none" stroke="${C.ochreLight}" stroke-width="1.1" stroke-linecap="round" opacity="0.6"/>
<path d="M94.4 117.8 L97.6 114" fill="none" stroke="${C.ink}" stroke-width="5.4" stroke-linecap="round"/>
</g>`;
  const armL = `<g>${limb("M78 102 C66 108 58 118 64 127", CARDIGAN, 9)}${ink([E(65, 127, 5.4, 4.6, C.cream)], { w: 1.4 })}${pipe}${mitt("fist", 71, 132, SKIN, { rot: 16, s: 0.82 })}</g>`;

  const idle = `<g data-when="idle">${limb("M122 102 C131 112 133 126 128 139", CARDIGAN, 9)}${mitt("fist", 127, 144, SKIN, { rot: -22, s: 0.8 })}</g>`;

  const talking = `<g data-when="talking"><g class="arm-wave">${limb("M122 102 C138 98 148 88 152 76", CARDIGAN, 9)}${mitt("open", 154, 72, SKIN, { rot: 24, s: 0.84 })}</g></g>`;

  // Thought icon: the light cone, with E=mc² chalked across the medallion.
  const icon = `<path d="M145 40 L170 29 M145 40 L170 51 M170 29 V51" fill="none" stroke="${C.ochreDeep}" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>
<circle cx="145" cy="40" r="2" fill="${C.ochre}"/>
<text x="158" y="43" text-anchor="middle" font-family="${FONT}" font-size="7.8" font-style="italic" font-weight="bold" fill="${C.ink}">E=mc²</text>`;
  const thinking = `<g data-when="thinking">${limb("M122 103 C138 112 136 92 123 87", CARDIGAN, 9)}${mitt("point", 119, 88, SKIN, { rot: -58, s: 0.76 })}
${thoughtOrb(158, 40, 22, [132, 72], icon)}</g>`;

  const listening = `<g data-when="listening">${limb("M122 102 C138 99 145 88 139 75", CARDIGAN, 9)}${mitt("cup", 136, 69, SKIN, { rot: -16, s: 0.8, flip: true })}
${signalWaves(145, 58, 1)}</g>`;

  const css = characterCss(`
    .ae-smoke { transform-box: fill-box; transform-origin: 50% 100%; }
    @media (prefers-reduced-motion: no-preference) {
      .ae-smoke { animation: ae-puff 4.6s ease-in-out infinite; }
    }
    @keyframes ae-puff { 0% { transform: translate(0, 3px) scale(0.96); opacity: 0; } 25% { opacity: 0.8; } 100% { transform: translate(1.5px, -6px) scale(1.06); opacity: 0; } }`);

  const defs = `<defs>
<clipPath id="ae-torso"><path d="${TORSO}"/></clipPath>
<clipPath id="ae-face"><path d="${FACE}"/></clipPath>
<pattern id="ae-hatch" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V3.6" stroke="${C.ink}" stroke-width="0.6" opacity="0.5"/></pattern>
</defs>`;

  const body = `${defs}
<ellipse cx="100" cy="193" rx="42" ry="5.5" fill="${C.ink}" opacity="0.2"/>
<g class="bob">
${ink([R(93, 82, 14, 16, 4, SKIN)], { w: 1.6 })}
${legs}
${torso}
${head}
${armL}
${idle}${talking}${thinking}${listening}
</g>
${css}`;
  return svgDoc("0 0 200 200", body);
}
