// Key art for the collection (1280×640): the five Curious Minds stand on the Study rug beneath the collection title,
// styled like the cover of a vintage illustrated science encyclopedia. Static: idle parts, mouth frame 0, no animation.
import { C, FONT, sparklePath, tidy } from "./lib.mjs";

const strip = (svg) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");

export default function keyArt({ scene, cast }) {
  const W = 1280, H = 640;
  // Feet (y≈191 of the 200 viewBox) all land on the Study rug, at y≈604 of the key art.
  const ground = 604;
  const centers = [152, 400, 648, 896, 1144];
  const size = 224;
  const chars = cast.map((svg, i) => {
    const x = centers[i] - size / 2;
    const y = Math.round(ground - (191 / 200) * size);
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 200 200">${strip(svg)}</svg>`;
  });
  return tidy(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <title>The Curious Minds — Sprigo tutors</title>
  <style>[data-when]:not([data-when="idle"]), [data-mouth-frame]:not([data-mouth-frame="0"]) { display: none; } * { animation: none !important; transition: none !important; }</style>
  <defs>
    <linearGradient id="ka-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.navyDeep}" stop-opacity="0.94"/><stop offset="0.42" stop-color="${C.navyDeep}" stop-opacity="0.78"/><stop offset="0.62" stop-color="${C.navyDeep}" stop-opacity="0.2"/><stop offset="0.74" stop-color="${C.navyDeep}" stop-opacity="0"/></linearGradient>
    <linearGradient id="ka-foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.ink}" stop-opacity="0"/><stop offset="1" stop-color="${C.ink}" stop-opacity="0.45"/></linearGradient>
  </defs>
  <svg x="0" y="0" width="${W}" height="${H}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${strip(scene)}</svg>
  <rect width="${W}" height="${H}" fill="url(#ka-shade)"/>
  <rect y="${H - 150}" width="${W}" height="150" fill="url(#ka-foot)"/>
  ${chars.join("\n  ")}
  <g font-family="${FONT}">
    <g transform="translate(88 66)">
      <circle r="14" fill="${C.ochre}" stroke="${C.ink}" stroke-width="2"/>
      <circle r="9.5" fill="${C.ochreLight}" stroke="${C.ochreDeep}" stroke-width="1.2"/>
      <path d="${sparklePath(0, 0, 7)}" fill="${C.cream}" stroke="${C.ink}" stroke-width="1"/>
      <path d="M-24 -2 Q-16 -12 -12 -22 M-20 6 Q-12 -2 -10 -12 M24 -2 Q16 -12 12 -22 M20 6 Q12 -2 10 -12" fill="none" stroke="${C.green}" stroke-width="3.4" stroke-linecap="round"/>
    </g>
    <text x="118" y="74" font-size="20" font-weight="700" letter-spacing="7" fill="${C.ochreLight}">SPRIGO PRESENTS</text>
    <text x="78" y="198" font-size="104" font-weight="700" letter-spacing="1" fill="${C.ink}" opacity="0.55" transform="translate(4 5)">The Curious Minds</text>
    <text x="78" y="198" font-size="104" font-weight="700" letter-spacing="1" fill="${C.cream}">The Curious Minds</text>
    <path d="M80 232 H336" stroke="${C.ochre}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="352" cy="232" r="5" fill="${C.ochre}"/>
    <path d="${sparklePath(374, 232, 9)}" fill="${C.ochreLight}"/>
    <text x="80" y="272" font-size="27" fill="${C.paper}">Five tutors from the age of discovery</text>
    <text x="80" y="306" font-size="19" letter-spacing="1.6" fill="${C.ochreLight}">ALBERT · MARIE · ISAAC · CHARLES · GALILEO</text>
    <text x="1200" y="68" text-anchor="end" font-size="16" letter-spacing="4" fill="${C.paper}" opacity="0.85">LEARN ENGLISH WITH THE CURIOUS MINDS</text>
  </g>
  <rect x="7" y="7" width="${W - 14}" height="${H - 14}" rx="6" fill="none" stroke="${C.cream}" stroke-width="3" opacity="0.55"/>
  <rect x="14" y="14" width="${W - 28}" height="${H - 28}" rx="3" fill="none" stroke="${C.ochre}" stroke-width="1.2" opacity="0.6"/>
</svg>`);
}
