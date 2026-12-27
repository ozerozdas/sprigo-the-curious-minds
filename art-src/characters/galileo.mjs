// Galileo — "the Stargazer": the bright-eyed astronomer of the Curious Minds' Rooftop Observatory.
// Silhouette: a soft dark scholar's cap with an ochre band, short grey hair at the temples, a full rounded
// reddish-grey beard and moustache, a long rust robe (tutor colour #A25A33) with a white collar band, ochre trim and
// a burgundy sash, and a long brass telescope held upright at his side.
// Prop: the brass telescope (with its glinting objective lens). Thought icon: Jupiter with its four moons in a line.
import {
  C, P, E, O, R, L, ink, limb, mitt, eye, mouthFrames, clubBadge, characterCss,
  thoughtOrb, signalWaves, wobble, sparklePath, placed, svgDoc, r1,
} from "../lib.mjs";

const SKIN = C.skin;
const SKIN_SHADE = C.skinShade;
const ROBE = "#A25A33"; // the tutor colour: rust / burgundy-ochre
const ROBE_DARK = "#7A3F24";
const ROBE_LIGHT = "#C47C4E";
const OCHRE = C.ochre;
const OCHRE_LIGHT = C.ochreLight;
const OCHRE_DEEP = C.ochreDeep;
const BEARD = "#B0795A"; // full beard: reddish-brown, greying
const BEARD_DARK = "#7D5340";
const BEARD_LIGHT = "#D4A989";
const BEARD_GREY = "#D6CCBC"; // pale grey streaks through the beard
const MOUST = "#C08B69";
const GREY = "#B7AEA2"; // short grey temple hair and brows
const GREY_DARK = "#857C72";
const CAP = C.navyDeep;
const CAP_LIGHT = C.navyLight;

const ROBE_PATH = wobble("M77 100 Q100 89 123 100 L132 116 Q137 142 136 177 Q100 187 64 177 Q63 142 68 116 Z", 13, 0.8);
const FACE = wobble("M100 26 C118 26 129 41 129 60 C129 80 117 99 100 99 C83 99 71 80 71 60 C71 41 82 26 100 26 Z", 17, 0.6);
// A full, rounded beard covering the lower face from the cheeks below the cheekbones to a soft tip below the chin;
// the mouth frames sit on it under the moustache, over a darker shadow patch.
const BEARD_PATH = wobble("M74 67 C66.5 78 67 93 75 102 C81 109.5 90.5 114 100 115 C109.5 114 119 109.5 125 102 C133 93 133.5 78 126 67 C121 73 113 76.6 100 77.2 C87 76.6 79 73 74 67 Z", 23, 1);
const CAP_CROWN = wobble("M72 33 C68 17 82 7 100 7 C118 7 132 17 128 33 C118 27 82 27 72 33 Z", 19, 0.7);
const CAP_BAND = "M70 30 Q100 23 130 30 L130 38 Q100 31 70 38 Z";

export default function galileo() {
  const legs = `<g>
${ink([P("M83 181 L95 181 Q99 185 98 189 Q98 190 96 190 L85 190 Q80 190 80 186 Q80 184 83 181 Z", C.inkSoft)], { w: 1.8 })}
${ink([P("M117 181 L105 181 Q101 185 102 189 Q102 190 104 190 L115 190 Q120 190 120 186 Q120 184 117 181 Z", C.inkSoft)], { w: 1.8 })}
<path d="M84 184 Q88 182.4 93 183.2 M116 184 Q112 182.4 107 183.2" fill="none" stroke="${C.wood}" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
</g>`;

  const torso = `<g>
${ink([P(ROBE_PATH, ROBE)], { w: 2 })}
<g clip-path="url(#gg-robe)">
<path d="M114 88 Q126 98 129 114 L138 184 L106 186 Q118 140 112 100 Z" fill="${ROBE_DARK}" opacity="0.55"/>
<path d="M110 90 L138 100 L138 190 L100 190 Q114 140 110 90 Z" fill="url(#gg-hatch)" opacity="0.45"/>
<path d="M80 106 Q73 122 72 142" fill="none" stroke="${ROBE_LIGHT}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
<path d="M58 168 Q100 179 142 168 L142 178 Q100 189 58 178 Z" fill="${OCHRE}"/>
<path d="M58 173.6 Q100 184.6 142 173.6" fill="none" stroke="${OCHRE_DEEP}" stroke-width="1.8"/>
<path d="M62 171.4 Q100 182 138 171.4" fill="none" stroke="${C.cream}" stroke-width="1.4" stroke-dasharray="2 4.4" opacity="0.7"/>
<path d="M58 180 Q100 191 142 180 L142 194 L58 194 Z" fill="${ROBE_DARK}" opacity="0.55"/>
<path d="M82 110 Q78 124 78 136 M117 112 Q121 126 121 134" fill="none" stroke="${C.ink}" stroke-width="0.9" stroke-linecap="round" opacity="0.32"/>
</g>
<path d="${ROBE_PATH}" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linejoin="round"/>
${ink([P("M97.2 104 L102.8 104 Q103 120 102.4 136 L97.6 136 Q97 120 97.2 104 Z", OCHRE)], { w: 1.3 })}
${ink([O(100, 112, 1.6, C.cream), O(100, 120, 1.6, C.cream), O(100, 128, 1.6, C.cream)], { w: 0.9 })}
<path d="M64.6 136.4 Q100 144.4 135.4 136.4 L135.8 144.2 Q100 152.2 64.2 144.2 Z" fill="${C.burgundy}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M65.4 138.8 Q100 146.6 135 138.8 M64.8 142.2 Q100 150 135.2 142.2" fill="none" stroke="${OCHRE_LIGHT}" stroke-width="1.1" opacity="0.8"/>
${ink([P("M96 150.6 L91.6 167 L96.6 169.4 L99.4 152 Z", C.burgundy)], { w: 1.4 })}
${ink([P("M99.4 151 L103 165.6 L107.8 163.4 L102 149.4 Z", C.burgundyDark)], { w: 1.4 })}
${ink([O(98.4, 147.8, 3.6, C.burgundyDark)], { w: 1.4 })}
${ink([P("M85 90.6 Q100 86.6 115 90.6 L119 100 Q100 107.4 81 100 Z", C.cream)], { w: 1.6 })}
<path d="M90 98.8 L91.6 103.6 M100 100.2 V106 M110 98.8 L108.4 103.6" fill="none" stroke="${C.inkSoft}" stroke-width="0.9" stroke-linecap="round" opacity="0.5"/>
<path d="M100 90.8 V100.4" fill="none" stroke="${C.ink}" stroke-width="1.1" stroke-linecap="round" opacity="0.55"/>
${clubBadge(113, 116, 5.2)}
</g>`;

  const head = `<g class="head">
${ink([E(69, 61, 5.2, 6.8, SKIN), E(131, 61, 5.2, 6.8, SKIN)], { w: 1.6 })}
<path d="M68 58 Q71 61 69 64 M132 58 Q129 61 131 64" fill="none" stroke="${SKIN_SHADE}" stroke-width="1.3" stroke-linecap="round"/>
${ink([P(FACE, SKIN)], { w: 1.8 })}
<g clip-path="url(#gg-face)">
<path d="M70 62 Q72 40 88 27 L80 31 Q66 46 70 62 Z" fill="${SKIN_SHADE}" opacity="0.5"/>
<path d="M108 24 L132 28 L132 102 L112 102 Q120 70 108 24 Z" fill="url(#gg-hatch)" opacity="0.3"/>
</g>
<circle class="cheek" cx="82.6" cy="66.2" r="3.8" fill="${C.rose}" opacity="0.5"/>
<circle class="cheek" cx="117.4" cy="66.2" r="3.8" fill="${C.rose}" opacity="0.5"/>
${eye(90.5, 57, { rx: 6.6, ry: 7.8, pupil: 4.2, look: [0.9, 1.5], side: "l" })}
${eye(109.5, 57, { rx: 6.6, ry: 7.8, pupil: 4.2, look: [0.9, 1.5], side: "r" })}
<g class="brow brow-l"><path d="M80.4 45.4 Q88.6 37.8 97.6 42.4" fill="none" stroke="${C.ink}" stroke-width="4.4" stroke-linecap="round"/><path d="M80.4 45.4 Q88.6 37.8 97.6 42.4" fill="none" stroke="${GREY}" stroke-width="2.2" stroke-linecap="round"/></g>
<g class="brow brow-r"><path d="M102.4 42.4 Q111.4 37.8 119.6 45.4" fill="none" stroke="${C.ink}" stroke-width="4.4" stroke-linecap="round"/><path d="M102.4 42.4 Q111.4 37.8 119.6 45.4" fill="none" stroke="${GREY}" stroke-width="2.2" stroke-linecap="round"/></g>
${ink([P("M100 55 C104.6 55 107 60.6 106 65.4 Q103 71.4 97.6 68.4 Q92.6 64.4 95.6 59.4 Q96.8 55.6 100 55 Z", SKIN_SHADE)], { w: 1.5 })}
<path d="M96.8 58.4 Q98.6 56.4 101.4 57.4" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
${ink([P("M73.4 35 C68.4 39 67 46 68.8 53.4 C71.6 52 75 51.8 78.4 52.8 C76 47.4 75 41.6 77 35 Z", GREY), P("M126.6 35 C131.6 39 133 46 131.2 53.4 C128.4 52 125 51.8 121.6 52.8 C124 47.4 125 41.6 123 35 Z", GREY)], { w: 1.6 })}
<path d="M71.8 40.6 Q70.2 46 71.6 51.6 M128.2 40.6 Q129.8 46 128.4 51.6" fill="none" stroke="${GREY_DARK}" stroke-width="1" stroke-linecap="round" opacity="0.75"/>
${ink([P(BEARD_PATH, BEARD)], { w: 1.8 })}
<g clip-path="url(#gg-beard)">
<path d="M106 60 L140 68 L136 124 L104 124 Q118 92 106 60 Z" fill="${BEARD_DARK}" opacity="0.42"/>
<path d="M75 80 Q76 95 85 105" fill="none" stroke="${BEARD_LIGHT}" stroke-width="3.2" stroke-linecap="round" opacity="0.6"/>
<g fill="none" stroke="${BEARD_GREY}" stroke-linecap="round" opacity="0.7">
<path d="M84 82 Q80.6 90 83.6 99" stroke-width="1.6"/>
<path d="M93.6 85 Q91.6 96 95.6 107" stroke-width="1.3"/>
<path d="M105.6 86 Q105.6 99 101.6 111" stroke-width="1.8"/>
<path d="M116 83 Q119 91 115.6 101" stroke-width="1.3"/>
<path d="M121.6 84 Q124.4 89 120.6 96" stroke-width="1.2"/>
<path d="M99.4 99 Q99 104 100.6 107" stroke-width="1.2"/>
</g>
<g fill="none" stroke="${BEARD_DARK}" stroke-width="1.1" stroke-linecap="round" opacity="0.7">
<path d="M78.6 88 Q79.6 96 85.6 103"/><path d="M89 103 Q93 108 98 110.4"/><path d="M111 101 Q107 106 102 107"/><path d="M94 90 Q97 93 102 92.6"/>
</g>
</g>
<path d="${BEARD_PATH}" fill="none" stroke="${C.ink}" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="100" cy="86" rx="11.4" ry="8.4" fill="${BEARD_DARK}" opacity="0.6"/>
${ink([P("M100 70.6 C94 68.4 83.6 70 75 77.8 C81 82.6 93 82.4 100 79 Z", MOUST), P("M100 70.6 C106 68.4 116.4 70 125 77.8 C119 82.6 107 82.4 100 79 Z", MOUST)], { w: 1.6 })}
<path d="M96 73.4 Q88 73.8 82 77.2 M104 73.4 Q112 73.8 118 77.2" fill="none" stroke="${BEARD_DARK}" stroke-width="1" stroke-linecap="round" opacity="0.65"/>
<path d="M88 72.4 Q84 73.2 80.6 75.8" fill="none" stroke="${BEARD_LIGHT}" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
${mouthFrames(100, 83.4, { w: 6.6 })}
${ink([P(CAP_CROWN, CAP)], { w: 2 })}
<path d="M82 17 Q94 11.6 108 12.4" fill="none" stroke="${CAP_LIGHT}" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
<path d="M88 24.6 Q98 21.6 112 24" fill="none" stroke="${CAP_LIGHT}" stroke-width="1.1" stroke-linecap="round" opacity="0.45"/>
${ink([P("M126 26 Q137 29 135 42 Q131 36 124 32 Z", CAP)], { w: 1.6 })}
${ink([O(135.4, 43.8, 2.2, OCHRE)], { w: 1.2 })}
${ink([P(CAP_BAND, C.navy)], { w: 1.8 })}
<path d="M74 34.8 Q100 28.6 126 34.8" fill="none" stroke="${OCHRE}" stroke-width="1.7" stroke-linecap="round"/>
<path d="M73.6 32.4 Q100 26.4 126.4 32.4" fill="none" stroke="${OCHRE_LIGHT}" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
</g>`;

  // Brass telescope: held upright in the prop hand, objective lens up, a slow glint at its rim.
  const telescope = `<g transform="translate(64 129) rotate(-12.5)">
${ink([P("M-5 -36 L5 -36 L4.4 20 L-4.4 20 Z", OCHRE)], { w: 1.7 })}
${ink([P("M-8.2 -44.5 L8.2 -44.5 L5 -36 L-5 -36 Z", OCHRE)], { w: 1.7 })}
${ink([E(0, -44.5, 8.2, 2.7, C.glass)], { w: 1.5 })}
<g transform="translate(0 -44.5)"><ellipse class="tip-glow" cx="0" cy="0" rx="6.4" ry="1.9" fill="${C.cream}"/></g>
${ink([P("M-3.6 20 L3.6 20 L3 36 L-3 36 Z", OCHRE_DEEP)], { w: 1.6 })}
${ink([P("M-4.8 36 L4.8 36 L4.4 44 L-4.4 44 Z", OCHRE)], { w: 1.6 })}
<ellipse cx="0" cy="44" rx="2.6" ry="1" fill="${C.ink}"/>
${ink([R(-5.8, -34.5, 11.6, 3.2, 1.4, OCHRE_LIGHT), R(-5.4, 1, 10.8, 3, 1.3, OCHRE_LIGHT), R(-4.2, 16.6, 8.4, 2.6, 1.2, OCHRE_DEEP)], { w: 1.2 })}
<path d="M-2.8 -30 V-2 M-2.4 7 V14" fill="none" stroke="${C.cream}" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/>
<path d="M-8 -41.6 H8" fill="none" stroke="${C.cream}" stroke-width="1.2" stroke-linecap="round" opacity="0.55"/>
<g transform="translate(-6 -52)"><path class="gg-glint" d="${sparklePath(0, 0, 4.6)}" fill="${C.cream}"/></g>
</g>`;

  const cuff = (x, y, rot) => placed([E(0, 0, 6.4, 3.1, OCHRE)], x, y, { rot, w: 1.4 });

  // Prop arm (screen-left) holds the telescope in every state.
  const armProp = `<g>${limb("M80 104 C68 109 58 119 62 129", ROBE, 11)}${cuff(62.6, 128.6, -22)}${telescope}${mitt("fist", 65, 137, SKIN, { rot: 14, s: 0.84 })}</g>`;

  const idle = `<g data-when="idle">${limb("M121 104 C132 113 135 130 129 144", ROBE, 11)}${cuff(129.4, 143.4, 23)}${mitt("fist", 129.4, 150, SKIN, { rot: -20, s: 0.82 })}</g>`;

  const talking = `<g data-when="talking"><g class="arm-wave">${limb("M121 104 C137 100 146 90 150 79", ROBE, 10.5)}${cuff(149.6, 80.4, 18)}${mitt("open", 151.6, 73.4, SKIN, { rot: 22, s: 0.86 })}</g></g>`;

  // Thought icon: Jupiter with its four moons strung out in a line.
  const jupiter = `<circle cx="158" cy="38" r="7.8" fill="${OCHRE_LIGHT}" stroke="${C.ink}" stroke-width="1.5"/>
<path d="M151.4 35.2 Q158 33 164.6 35.2 M150.8 40.8 Q158 43 165.2 40.8" fill="none" stroke="${OCHRE_DEEP}" stroke-width="1.6" stroke-linecap="round"/>
<ellipse cx="160.6" cy="38.6" rx="1.8" ry="1.15" fill="${C.burgundy}" opacity="0.9"/>
<path d="M140 38 H176" fill="none" stroke="${C.ochreDeep}" stroke-width="1.1" stroke-dasharray="1.8 2.4" stroke-linecap="round" opacity="0.85"/>
<circle cx="141.6" cy="38" r="1.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="146.6" cy="38" r="1.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="169.4" cy="38" r="1.5" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.8"/>
<circle cx="174.4" cy="38" r="1.8" fill="${C.cream}" stroke="${C.ink}" stroke-width="0.8"/>`;
  const thinking = `<g data-when="thinking">${limb("M121 104 C137 113 135 93 123 88", ROBE, 10.5)}${cuff(123.4, 88.6, -67)}${mitt("point", 123.4, 90.6, SKIN, { rot: -40, s: 0.76 })}
${thoughtOrb(158, 38, 22, [131, 73], jupiter)}</g>`;

  const listening = `<g data-when="listening">${limb("M121 104 C137 101 144 90 139 77", ROBE, 10.5)}${cuff(139.6, 77.8, -21)}${mitt("cup", 136.6, 70.6, SKIN, { rot: -16, s: 0.82, flip: true })}
${signalWaves(146, 58, 1)}</g>`;

  const css = characterCss(`
    .gg-glint { transform-box: fill-box; transform-origin: center; }
    @media (prefers-reduced-motion: no-preference) {
      .gg-glint { animation: gg-twinkle 3.2s ease-in-out infinite; }
    }
    @keyframes gg-twinkle { 0%, 100% { opacity: 0.35; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1.15); } }`);

  const defs = `<defs>
<clipPath id="gg-robe"><path d="${ROBE_PATH}"/></clipPath>
<clipPath id="gg-face"><path d="${FACE}"/></clipPath>
<clipPath id="gg-beard"><path d="${BEARD_PATH}"/></clipPath>
<pattern id="gg-hatch" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V3.6" stroke="${C.ink}" stroke-width="0.6" opacity="0.5"/></pattern>
</defs>`;

  const body = `${defs}
<ellipse cx="100" cy="193" rx="43" ry="5.5" fill="${C.ink}" opacity="0.2"/>
<g class="bob">
${ink([R(93, 80, 14, 18, 4, SKIN)], { w: 1.6 })}
${legs}
${torso}
${head}
${armProp}
${idle}${talking}${thinking}${listening}
</g>
${css}`;
  return svgDoc("0 0 200 200", body);
}
