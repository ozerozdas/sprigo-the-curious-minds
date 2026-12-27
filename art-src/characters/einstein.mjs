// Albert — "the Thinker": the wild-haired professor of the Curious Minds' Study.
// Silhouette: a high bare forehead with a receding hairline, wispy white tufts bursting from the sides and back of
// the head, thin flyaway strands on top, a bushy drooping grey-white moustache, a burgundy cardigan and a pipe.
// Prop: a wooden pipe with a curl of smoke. Thought icon: light cone and E=mc².
import {
  C, FONT, P, E, O, R, ink, limb, mitt, eye, mouthFrames, clubBadge, characterCss,
  thoughtOrb, signalWaves, wobble, svgDoc, r1,
} from "../lib.mjs";

const SKIN = C.skin;
const SKIN_SHADE = C.skinShade;
const HAIR = C.cream;
const BROW = "#E7E0D0"; // grey-white, a touch darker than the hair so busy brows read apart from it
const CARDIGAN = C.burgundy;
const CARDIGAN_DARK = C.burgundyDark;
const PIPE_WOOD = "#6F3B30"; // burgundy-brown briar bowl between burgundy and woodDark
const PIPE_STEM = "#8A5A34"; // warmer briar stem so it separates from the cardigan

const TORSO = wobble("M77 98 Q100 88 123 98 L132 116 Q134 134 131 151 Q100 157 69 151 Q66 134 68 116 Z", 5, 0.8);
// Larger face than before: the head reads as a face first, with an open forehead all the way up to the crown.
const FACE = wobble("M100 24 C118 24 132 38.5 132 58.5 C132 78.5 118 94 100 94 C82 94 68 78.5 68 58.5 C68 38.5 82 24 100 24 Z", 7, 0.5);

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
${ink([
    // Wild, asymmetrical white locks bursting from the temples, above the ears and at the nape: rounded, wavy
    // outer edges with curled wispy tails (never a closed ring). Their bases are tucked under the face oval.
    P("M80 47 C74 40 66 34 58 33 C50 32 44 36 43 42 C42 46 44 49 47 51 C44 55 44 60 48 63 C52 60 56 57 60 56 C64 55 68 55 72 56 C75 54 78 51 80 47 Z", HAIR),
    P("M81 58 C72 54 60 54 51 58 C46 61 44 66 46 71 C48 68 51 67 54 68 C52 73 54 79 59 83 C60 78 62 74 66 72 C71 69 77 64 81 58 Z", HAIR),
    P("M76 74 C68 76 60 81 54 90 C60 88 67 87 74 88 C80 85 83 80 83 74 Z", HAIR),
    P("M120 45 C125 37 132 30 141 28 C148 27 153 32 154 38 C155 43 153 47 150 50 C153 54 152 60 147 64 C143 59 138 56 132 55 C128 53 124 49 120 45 Z", HAIR),
    P("M119 58 C128 54 139 54 147 59 C152 62 154 67 151 72 C149 69 146 68 143 69 C145 74 143 79 138 83 C137 78 135 75 131 73 C126 70 121 65 119 58 Z", HAIR),
    P("M122 76 C130 78 137 82 143 90 C137 88 130 87 123 88 C118 84 116 80 116 76 Z", HAIR),
  ], { w: 1.8 })}
<path d="M66 72 C62 74 59 78 57 81 M133 74 C136 77 137 79 137.5 81.5 M124 86 C130 86 136 87 140 88" fill="none" stroke="${C.paperShade}" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
<path d="M78 45 C72 40 64 36 57 36 M66 43 C60 41 54 40 48 43 M76 60 C68 58 58 59 50 62 M74 66 C68 66 62 69 58 74 M80 79 C72 80 64 84 58 88 M123 44 C128 38 134 33 141 32 M128 49 C134 46 140 41 147 36 M124 60 C132 58 140 59 146 62 M126 66 C131 68 134 73 136 78 M120 79 C127 80 134 84 139 88" fill="none" stroke="${C.ink}" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
${ink([
    // A few thin flyaway strands on an otherwise bare crown.
    P("M94 27 C91 21 85 18 79 19 C85 19 91 22 97 28 Z", HAIR),
    P("M100 25 C99 19 102 14 107 12 C104 16 104 21 105 26 Z", HAIR),
    P("M106 27 C109 22 115 19 121 20 C115 21 110 24 108 29 Z", HAIR),
  ], { w: 1.4 })}
<path d="M102 24 C101.6 19 103 16 105 14" fill="none" stroke="${C.ink}" stroke-width="0.9" stroke-linecap="round" opacity="0.45"/>
${ink([E(67, 63, 5.2, 7, SKIN), E(133, 63, 5.2, 7, SKIN)], { w: 1.6 })}
<path d="M65.6 60 Q69 63 67 66.6 M134.4 60 Q131 63 133 66.6" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.3" stroke-linecap="round"/>
${ink([P(FACE, SKIN)], { w: 1.8 })}
<g clip-path="url(#ae-face)">
<path d="M69 60 Q71 38 87 27 L79 31 Q66 45 69 60 Z" fill="${SKIN_SHADE}" opacity="0.5"/>
<path d="M110 24 L136 30 L136 98 L112 98 Q122 70 110 24 Z" fill="url(#ae-hatch)" opacity="0.3"/>
</g>
${ink([P("M76 38 C70 42 67 48 66 56 C68 50 72 45 79 43 C78 41 77 39 76 38 Z", HAIR), P("M124 38 C130 42 133 48 134 56 C132 50 128 45 121 43 C122 41 123 39 124 38 Z", HAIR)], { w: 1.5 })}
<path d="M86 32.5 Q100 28.5 114 32.5 M89 37.2 Q100 34.4 111 37.6 M93 42 Q100 40.4 107 42.6" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
<circle class="cheek" cx="78.6" cy="68.4" r="4" fill="${C.rose}" opacity="0.5"/>
<circle class="cheek" cx="121.4" cy="68.4" r="4" fill="${C.rose}" opacity="0.5"/>
<ellipse cx="88.5" cy="69.2" rx="6.8" ry="2.8" fill="${SKIN_SHADE}" opacity="0.32"/>
<ellipse cx="111.5" cy="69.2" rx="6.8" ry="2.8" fill="${SKIN_SHADE}" opacity="0.32"/>
<path d="M82.4 68.8 Q88.5 73.4 94.6 68.8 M105.4 68.8 Q111.5 73.4 117.6 68.8" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
${eye(88.5, 58, { rx: 7, ry: 7.7, pupil: 4, look: [0.6, 1.2], side: "l" })}
${eye(111.5, 58, { rx: 7, ry: 7.7, pupil: 4, look: [0.6, 1.2], side: "r" })}
${ink([P("M100 59 C104.6 59 107.4 63.2 106.6 67.8 C105.8 72 102.6 73.8 100 73.8 C97.4 73.8 94.2 72 93.4 67.8 C92.6 63.2 95.4 59 100 59 Z", SKIN_SHADE)], { w: 1.6 })}
<path d="M97 62.2 Q99 59.8 102 61" fill="none" stroke="${C.cream}" stroke-width="1.3" stroke-linecap="round" opacity="0.75"/>
<g class="brow brow-l"><path d="M97.4 48.4 Q89 44.4 79.6 51.4" fill="none" stroke="${C.ink}" stroke-width="6.8" stroke-linecap="round"/><path d="M97.4 48.4 Q89 44.4 79.6 51.4" fill="none" stroke="${BROW}" stroke-width="4.2" stroke-linecap="round"/></g>
<g class="brow brow-r"><path d="M102.6 48.4 Q111 44.4 120.4 51.4" fill="none" stroke="${C.ink}" stroke-width="6.8" stroke-linecap="round"/><path d="M102.6 48.4 Q111 44.4 120.4 51.4" fill="none" stroke="${BROW}" stroke-width="4.2" stroke-linecap="round"/></g>
${ink([P("M100 72.6 C92 69.5 80 70.5 69 81 C75 83.6 84 82.4 92 79.8 C96 78.4 98.8 76.8 100 75.4 Z", HAIR), P("M100 72.6 C108 69.5 120 70.5 131 81 C125 83.6 116 82.4 108 79.8 C104 78.4 101.2 76.8 100 75.4 Z", HAIR)], { w: 1.8 })}
<path d="M96 78.4 C89 80.4 82 82 76 81.6 M104 78.4 C111 80.4 118 82 124 81.6" fill="none" stroke="${C.paperShade}" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>
<path d="M96 73.6 C90 73.8 82 76.6 75 80.6 M93.6 77.2 C88 78.2 82 80.2 77 82 M104 73.6 C110 73.8 118 76.6 125 80.6 M106.4 77.2 C112 78.2 118 80.2 123 82" fill="none" stroke="${C.ink}" stroke-width="1" stroke-linecap="round" opacity="0.45"/>
<path d="M100 72.8 V75.6" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>
${mouthFrames(100, 82, { w: 7 })}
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
