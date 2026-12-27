// Isaac — "the Observer": the patient, curious natural philosopher of the Curious Minds' Orchard.
// Silhouette: a long, voluminous grey-brown periwig of wavy hair framing the face and falling over an
// ochre period coat, a white cravat, breeches with stockings and buckled shoes, a burgundy apple in one hand.
// Thought icon: an apple with a dashed orbit and a small moon.
import {
  C, P, E, O, R, ink, limb, mitt, eye, mouthFrames, clubBadge, characterCss,
  thoughtOrb, signalWaves, wobble, placed, svgDoc, r1,
} from "../lib.mjs";

const SKIN = C.skin;
const SKIN_SHADE = C.skinShade;
const HAIR = "#8D7C67"; // warm grey-brown periwig
const HAIR_DARK = "#62544A";
const HAIR_LIGHT = "#C9B99D";
const COAT = C.ochre;
const COAT_DARK = C.ochreDeep;
const COAT_LIGHT = C.ochreLight;
const APPLE = C.burgundy;

const TORSO = wobble("M76 99 Q100 89 124 99 C131 110 133 128 137 164 Q100 173 63 164 C67 128 69 110 76 99 Z", 5, 0.8);
const FACE = wobble("M100 29 C118 29 128 43 128 61 C128 80 116 95 100 95 C84 95 72 80 72 61 C72 43 82 29 100 29 Z", 7, 0.6);
const HAIR_BACK = wobble(
  "M100 9 C113 7 126 14 131 26 C142 24 150 35 144 45 C156 50 156 67 146 73 C155 84 150 98 139 102 C140 112 132 120 122 116 C117 122 108 119 105 109 L100 101 L95 109 C92 119 83 122 78 116 C68 120 60 112 61 102 C50 98 45 84 54 73 C44 67 45 50 56 45 C50 35 58 24 69 26 C74 14 87 7 100 9 Z",
  9, 0.9,
);
const HAIR_LOCK_L = wobble("M73 60 C60 66 54 80 61 90 C54 99 59 112 70 116 C79 114 81 104 77 97 C83 90 80 76 75 68 Z", 14, 0.5);
const HAIR_LOCK_R = wobble("M127 60 C140 66 146 80 139 90 C146 99 141 112 130 116 C121 114 119 104 123 97 C117 90 120 76 125 68 Z", 15, 0.5);

/** A wide period cuff at the wrist, rotated to sit square on the sleeve. */
const cuff = (x, y, rot) => placed([
  R(-7, -3.6, 14, 7.2, 3, COAT_DARK),
  R(-5, -1.9, 9.6, 1.7, 0.8, COAT_LIGHT, { opacity: 0.75 }),
], x, y, { rot, w: 1.5 });

export default function newton() {
  // Legs: brown breeches with knee bands, cream stockings and ink shoes with ochre buckles.
  const legs = `<g>
${ink([P(wobble("M82 157 L96 157 L95 176 L84 176 Z", 11, 0.5), C.woodDark)], { w: 1.8 })}
${ink([P(wobble("M104 157 L118 157 L116 176 L105 176 Z", 12, 0.5), C.woodDark)], { w: 1.8 })}
<path d="M88 161 L87 172 M112 161 L113 172" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/>
${ink([R(83.4, 173.6, 12, 3.4, 1.6, COAT_DARK), R(104.6, 173.6, 12, 3.4, 1.6, COAT_DARK)], { w: 1.4 })}
<circle cx="89.4" cy="175.3" r="1.2" fill="${COAT_LIGHT}"/><circle cx="110.6" cy="175.3" r="1.2" fill="${COAT_LIGHT}"/>
${ink([P("M84.4 177 L93.2 177 L92.4 185.4 L86.2 185.4 Z", C.cream)], { w: 1.5 })}
${ink([P("M106.8 177 L115.6 177 L113.8 185.4 L107.6 185.4 Z", C.cream)], { w: 1.5 })}
<path d="M88 179.4 L87.8 183 M112 179.4 L112.4 183" fill="none" stroke="${SKIN_SHADE}" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/>
${ink([P("M85 184 L93.5 184 Q98 185.4 99 189 Q99.6 191 95.6 191 L85.6 191 Q81 191 81 187.5 Q81 184.6 85 184 Z", C.ink)], { w: 1.8 })}
${ink([P("M115 184 L106.5 184 Q102 185.4 101 189 Q100.4 191 104.4 191 L114.4 191 Q119 191 119 187.5 Q119 184.6 115 184 Z", C.ink)], { w: 1.8 })}
<path d="M84.6 186.6 Q88 185.4 92.4 186.2 M115.4 186.6 Q112 185.4 107.6 186.2" fill="none" stroke="${C.inkSoft}" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
${ink([R(86.4, 186.4, 5.4, 3.4, 1.2, C.ochre), R(108.2, 186.4, 5.4, 3.4, 1.2, C.ochre)], { w: 1 })}
<circle cx="87.6" cy="187.4" r="1.7" fill="${C.ink}"/><circle cx="109.4" cy="187.4" r="1.7" fill="${C.ink}"/>
<path d="M88.2 186.2 L88.8 187" stroke="${C.cream}" stroke-width="0.9" stroke-linecap="round" opacity="0.8"/><path d="M110 186.2 L110.6 187" stroke="${C.cream}" stroke-width="0.9" stroke-linecap="round" opacity="0.8"/>
</g>`;

  // Coat: long ochre period coat with cuffs, lapels, pockets and buttons over a burgundy waistcoat.
  const hemTicks = Array.from({ length: 13 }, (_, i) => `<path d="M${r1(64 + i * 6)} ${r1(161 + Math.sin(i * 0.7) * 0.8)} v5" stroke="${C.ink}" stroke-width="0.9" opacity="0.32"/>`).join("");
  const torso = `<g>
${ink([P(TORSO, COAT)], { w: 2 })}
<g clip-path="url(#in-torso)">
<path d="M116 88 Q126 98 129 112 L135 158 L110 158 Q118 130 112 100 Z" fill="${COAT_DARK}" opacity="0.55"/>
<path d="M114 90 L138 100 L138 170 L104 170 Q114 132 114 90 Z" fill="url(#in-hatch)" opacity="0.45"/>
<path d="M62 156 Q100 166 138 156 L138 176 L62 176 Z" fill="${COAT_DARK}" opacity="0.85"/>
${hemTicks}
<path d="M81 103 Q86 95 97 92" fill="none" stroke="${COAT_LIGHT}" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
</g>
${ink([P("M92 104 Q100 100.6 108 104 L111 164 Q100 167.4 89 164 Z", C.burgundy)], { w: 1.5 })}
<path d="M104 103 L111 104 L111 164 L103 165.4 Z" fill="${C.burgundyDark}" opacity="0.45"/>
<path d="M100 108 V164" fill="none" stroke="${C.burgundyDark}" stroke-width="1.1" opacity="0.7"/>
${ink([O(100, 128, 2.1, COAT_LIGHT), O(100, 138, 2.1, COAT_LIGHT), O(100, 148, 2.1, COAT_LIGHT), O(100, 157, 2.1, COAT_LIGHT)], { w: 0.9 })}
${ink([P("M91 95 L82 101 Q83 114 91 128 L95.5 121 L93 105 Z", COAT_DARK), P("M109 95 L118 101 Q117 114 109 128 L104.5 121 L107 105 Z", COAT_DARK)], { w: 1.4 })}
<path d="M86 104 Q87 113 91 121 M114 104 Q113 113 109 121" fill="none" stroke="${COAT_LIGHT}" stroke-width="1.1" stroke-linecap="round" opacity="0.5"/>
${ink([P("M68 143 Q76 140 84 143 L83 150 Q75 152 68 149 Z", COAT_DARK), P("M132 143 Q124 140 116 143 L117 150 Q125 152 132 149 Z", COAT_DARK)], { w: 1.3 })}
<path d="M71 145.6 Q76 144 81 145.6 M129 145.6 Q124 144 119 145.6" fill="none" stroke="${COAT_LIGHT}" stroke-width="1" stroke-linecap="round" opacity="0.55"/>
${ink([O(85.6, 132, 2.3, COAT_LIGHT), O(85.6, 146, 2.3, COAT_LIGHT), O(114.4, 132, 2.3, COAT_LIGHT), O(114.4, 146, 2.3, COAT_LIGHT)], { w: 0.9 })}
${clubBadge(116, 117.5, 5)}
</g>`;

  // White neck band and cravat with two softly swaying tails.
  const cravat = `<g>
${ink([P("M88 93 Q100 101 112 93 L110 101 Q100 106.6 90 101 Z", C.cream)], { w: 1.5 })}
<g class="in-tie in-tie-l"><path d="M96.2 103.6 Q89.4 111 86.4 126 L93.4 128.4 Q96.4 115.6 99.6 105.4 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/></g>
<g class="in-tie in-tie-r"><path d="M103.8 103.6 Q110.6 111 113.6 126 L106.6 128.4 Q103.6 115.6 100.4 105.4 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/></g>
<path d="M96.6 108 Q94.2 115 92.6 121 M103.4 108 Q105.8 115 107.4 121" fill="none" stroke="${C.inkSoft}" stroke-width="0.8" stroke-linecap="round" opacity="0.5"/>
${ink([P("M94.6 98.6 Q100 95.6 105.4 98.6 L107 104.6 Q100 108 93 104.6 Z", C.cream)], { w: 1.5 })}
<path d="M96.2 100.2 Q100 102 103.8 100.2" fill="none" stroke="${C.inkSoft}" stroke-width="0.9" stroke-linecap="round" opacity="0.55"/>
</g>`;

  // Head: big wavy periwig, long clean-shaven face, observant eyes.
  const head = `<g class="head">
${ink([P(HAIR_BACK, HAIR)], { w: 2 })}
<g clip-path="url(#in-hair)">
<path d="M124 10 C138 26 144 48 142 72 C150 86 148 104 136 120 L162 126 L162 4 Z" fill="${HAIR_DARK}" opacity="0.55"/>
<path d="M52 48 C46 68 52 88 62 102 L48 122 L38 122 L38 40 Z" fill="${HAIR_DARK}" opacity="0.3"/>
<rect x="118" y="4" width="44" height="126" fill="url(#in-hatch)" opacity="0.42"/>
<path d="M68 32 Q82 18 98 15" fill="none" stroke="${HAIR_LIGHT}" stroke-width="3.4" stroke-linecap="round" opacity="0.8"/>
<path d="M58 54 Q54 68 60 82" fill="none" stroke="${HAIR_LIGHT}" stroke-width="2.8" stroke-linecap="round" opacity="0.7"/>
<path d="M66 92 Q62 102 68 110" fill="none" stroke="${HAIR_LIGHT}" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>
<path d="M140 56 Q146 68 141 80" fill="none" stroke="${HAIR_LIGHT}" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
<path d="M80 24 Q88 20 96 20 M100 12 Q88 14 80 24 M62 38 Q54 48 58 60 M55 80 Q52 92 60 101 M64 108 Q68 114 76 115 M138 38 Q148 48 144 62 M146 80 Q147 92 139 101 M136 108 Q131 114 124 114" fill="none" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/>
<path d="M72 42 Q65 54 67 68 M74 84 Q70 96 76 106 M130 44 Q138 56 135 70 M126 84 Q130 96 124 106" fill="none" stroke="${HAIR_LIGHT}" stroke-width="1.8" stroke-linecap="round" opacity="0.5"/>
</g>
${ink([P(FACE, SKIN)], { w: 1.8 })}
<g clip-path="url(#in-face)">
<path d="M70 62 Q72 40 88 29 L80 33 Q66 46 70 62 Z" fill="${SKIN_SHADE}" opacity="0.55"/>
<path d="M108 26 L132 30 L132 98 L112 98 Q120 70 108 26 Z" fill="url(#in-hatch)" opacity="0.32"/>
<path d="M73 47 Q86 36 100 38 Q114 36 127 47 L127 39 Q113 29 100 31 Q87 29 73 39 Z" fill="${SKIN_SHADE}" opacity="0.34"/>
</g>
${ink([P("M99 21 C83 19 63 30 59 49 C56 62 64 71 74 76 C71 66 73 55 81 47 C87 41 93 33 100 23 Z", HAIR)], { w: 1.7 })}
${ink([P("M101 21 C117 19 137 30 141 49 C144 62 136 71 126 76 C129 66 127 55 119 47 C113 41 107 33 100 23 Z", HAIR)], { w: 1.7 })}
<path d="M92 24 Q80 28 72 42 M70 46 Q64 56 68 68" fill="none" stroke="${HAIR_LIGHT}" stroke-width="2.4" stroke-linecap="round" opacity="0.75"/>
<path d="M108 24 Q120 28 128 42 M130 46 Q136 56 132 68" fill="none" stroke="${HAIR_LIGHT}" stroke-width="1.8" stroke-linecap="round" opacity="0.4"/>
<path d="M84 30 Q92 26 100 26" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.4"/>
<circle class="cheek" cx="85" cy="72.5" r="4" fill="${C.rose}" opacity="0.45"/>
<circle class="cheek" cx="115" cy="72.5" r="4" fill="${C.rose}" opacity="0.45"/>
${eye(90, 59.5, { rx: 6.3, ry: 7.3, pupil: 3.8, look: [0.6, 1.2], side: "l" })}
${eye(110, 59.5, { rx: 6.3, ry: 7.3, pupil: 3.8, look: [0.6, 1.2], side: "r" })}
<g class="brow brow-l"><path d="M81 48.6 Q89 44.2 97 47.6" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M81 48.6 Q89 44.2 97 47.6" fill="none" stroke="${HAIR_DARK}" stroke-width="2.6" stroke-linecap="round"/></g>
<g class="brow brow-r"><path d="M103 47.6 Q111 44.2 119 48.6" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><path d="M103 47.6 Q111 44.2 119 48.6" fill="none" stroke="${HAIR_DARK}" stroke-width="2.6" stroke-linecap="round"/></g>
${ink([P("M99.6 53 C102 53 103.6 58 104.6 63.5 C106 69 103.8 72.6 100 71.9 C96.6 71.3 93.8 68.8 95.2 65.6 C96.6 66.4 98.2 65.4 98.2 63.2 C98.2 58.8 98.4 53 99.6 53 Z", SKIN_SHADE)], { w: 1.5 })}
<path d="M97.7 56.4 Q97.3 60 97.9 62.8" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${mouthFrames(100, 79.6, { w: 7.8 })}
${ink([P(HAIR_LOCK_L, HAIR)], { w: 1.7 })}
${ink([P(HAIR_LOCK_R, HAIR)], { w: 1.7 })}
<path d="M68 68 C63 78 66 88 70 96 C67 102 68 108 73 112 M132 68 C137 78 134 88 130 96 C133 102 132 108 127 112" fill="none" stroke="${HAIR_DARK}" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
<path d="M65 74 C61 82 64 88 68 94 M135 74 C139 82 136 88 132 94" fill="none" stroke="${HAIR_LIGHT}" stroke-width="2.1" stroke-linecap="round" opacity="0.75"/>
<path d="M74 104 Q76 112 72 116" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.4"/>
</g>`;

  // The apple and the arm holding it are present in every state.
  const armL = `<g>
${limb("M78 104 C63 110 53 123 56 136", COAT, 9)}
${cuff(57, 137.5, -20)}
${mitt("fist", 61, 144, SKIN, { rot: 14, s: 0.86 })}
${ink([P("M63.5 128.2 C61.2 124.8 54.6 125.8 54 132.6 C53.4 139.2 57.8 144.6 63.2 144.4 C68.8 144.2 73.2 139 72.6 132.4 C72.1 126 67.8 124.6 63.5 128.2 Z", APPLE)], { w: 1.7 })}
<path d="M63.6 128.4 Q63.2 123.6 66.2 121.6" fill="none" stroke="${C.ink}" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="69.6" cy="123.4" rx="4.8" ry="2.4" fill="${C.green}" stroke="${C.ink}" stroke-width="1.1" transform="rotate(-26 69.6 123.4)"/>
<path d="M69 125.4 Q71.6 123.4 73.8 124.4" fill="none" stroke="${C.greenDark}" stroke-width="0.8" stroke-linecap="round" opacity="0.7"/>
<path d="M57.4 131.4 Q56.2 135.4 58.4 139.2" fill="none" stroke="${C.burgundyLight}" stroke-width="2.2" stroke-linecap="round" opacity="0.9"/>
<circle cx="57.8" cy="131.2" r="1.3" fill="${C.cream}" opacity="0.75"/>
${ink([E(57.2, 138.4, 2.8, 4.6, SKIN, { transform: "rotate(28 57.2 138.4)" })], { w: 1.5 })}
</g>`;

  const idle = `<g data-when="idle">${limb("M122 104 C135 112 142 127 139 142", COAT, 9)}${cuff(139.6, 141.5, 11)}${mitt("fist", 138.5, 149.6, SKIN, { rot: -18, s: 0.82 })}</g>`;

  const talking = `<g data-when="talking"><g class="arm-wave">${limb("M122 104 C138 99 148 88 152 76", COAT, 9)}${cuff(150.5, 80.5, 18)}${mitt("open", 154, 71, SKIN, { rot: 24, s: 0.84 })}</g></g>`;

  // Thought icon: an apple caught in a dashed orbit, with a small moon riding the line.
  const icon = `<ellipse cx="158" cy="41" rx="15" ry="6.4" fill="none" stroke="${C.ochreDeep}" stroke-width="1.2" stroke-dasharray="2.2 2.2" transform="rotate(-24 158 41)"/>
<path d="M156.6 37.4 C154.7 34.6 150.1 35.2 149.5 40 C149 44.4 152.1 47.7 155.9 47.6 C159.8 47.5 162.9 44.1 162.5 39.9 C162.1 35.7 158.7 34.6 156.6 37.4 Z" fill="${APPLE}" stroke="${C.ink}" stroke-width="1.2"/>
<path d="M156.6 37.6 Q156.4 34.4 158.6 33.4" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="160.8" cy="34.4" rx="3.2" ry="1.6" fill="${C.green}" stroke="${C.ink}" stroke-width="0.9" transform="rotate(-26 160.8 34.4)"/>
<circle cx="152" cy="38.6" r="1" fill="${C.cream}" opacity="0.8"/>
<circle cx="170.6" cy="39" r="3.2" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.1"/>
<circle cx="171.6" cy="38.2" r="0.95" fill="${C.inkSoft}" opacity="0.5"/>
<path d="M144 31 L145.4 31 L145.4 29.6 L146.8 29.6 L146.8 31 L148.2 31 L148.2 32.4 L146.8 32.4 L146.8 33.8 L145.4 33.8 L145.4 32.4 L144 32.4 Z" fill="${C.ochreDeep}" opacity="0.8"/>`;
  const thinking = `<g data-when="thinking">${limb("M122 105 C138 114 139 104 128 100", COAT, 9)}${cuff(130, 101.5, 70)}${mitt("point", 125, 98.5, SKIN, { rot: -76, s: 0.78 })}
${thoughtOrb(158, 40, 22, [132, 72], icon)}</g>`;

  const listening = `<g data-when="listening">${limb("M122 104 C138 101 146 90 140 77", COAT, 9)}${cuff(141.5, 80.5, -25)}${mitt("cup", 138, 71, SKIN, { rot: -16, s: 0.8, flip: true })}
${signalWaves(150, 58, 1)}</g>`;

  const css = characterCss(`
    .in-tie { transform-box: fill-box; transform-origin: 50% 0%; }
    @media (prefers-reduced-motion: no-preference) {
      .in-tie-l { animation: in-tie 3.8s ease-in-out infinite alternate; }
      .in-tie-r { animation: in-tie 3.8s ease-in-out 0.6s infinite alternate-reverse; }
    }
    @keyframes in-tie { from { transform: rotate(-2.6deg); } to { transform: rotate(2.6deg); } }`);

  const defs = `<defs>
<clipPath id="in-torso"><path d="${TORSO}"/></clipPath>
<clipPath id="in-face"><path d="${FACE}"/></clipPath>
<clipPath id="in-hair"><path d="${HAIR_BACK}"/></clipPath>
<pattern id="in-hatch" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V3.6" stroke="${C.ink}" stroke-width="0.6" opacity="0.5"/></pattern>
</defs>`;

  const body = `${defs}
<ellipse cx="100" cy="193" rx="44" ry="5.5" fill="${C.ink}" opacity="0.2"/>
<g class="bob">
${ink([R(93, 84, 14, 18, 4, SKIN)], { w: 1.6 })}
${legs}
${torso}
${cravat}
${head}
${armL}
${idle}${talking}${thinking}${listening}
</g>
${css}`;
  return svgDoc("0 0 200 200", body);
}
