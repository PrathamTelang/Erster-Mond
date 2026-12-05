import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#ffffff"/>
  <rect x="0" y="0" width="1200" height="6" fill="#0a0a0a"/>

  <g font-family="Arial, Helvetica, sans-serif" fill="#0a0a0a">
    <text x="72" y="78" font-size="13" letter-spacing="3.2" fill="#5b5b57">ERSTER MOND</text>
    <text x="1128" y="78" font-size="13" letter-spacing="3.2" fill="#5b5b57" text-anchor="end">CREATIVE TECHNOLOGY &amp; DIGITAL SOLUTIONS</text>

    <text x="68" y="284" font-size="92" font-weight="600" letter-spacing="-3.6">Websites, software,</text>
    <text x="68" y="374" font-size="92" font-weight="600" letter-spacing="-3.6">and the <tspan font-family="Georgia, serif" font-style="italic" font-weight="400">systems</tspan></text>
    <text x="68" y="464" font-size="92" font-weight="600" letter-spacing="-3.6">between them.</text>

    <line x1="72" y1="522" x2="1128" y2="522" stroke="#d8d8d3" stroke-width="1"/>

    <text x="72" y="568" font-size="13" letter-spacing="3.2" fill="#5b5b57">DESIGN / ENGINEERING / SYSTEMS</text>
    <text x="1128" y="568" font-size="13" letter-spacing="3.2" fill="#5b5b57" text-anchor="end">ERSTERMOND.STUDIO</text>
  </g>

  <g transform="translate(1012 168)">
    <circle r="62" fill="none" stroke="#0a0a0a" stroke-width="1.4" opacity="0.5"/>
    <circle cx="0" cy="0" r="34" fill="#0a0a0a"/>
    <circle cx="12" cy="0" r="25" fill="#ffffff"/>
    <circle cx="-46" cy="-40" r="3" fill="#0a0a0a"/>
  </g>
</svg>`;

const buffer = await sharp(Buffer.from(svg)).png().toBuffer();

await writeFile("app/opengraph-image.png", buffer);
await writeFile("app/twitter-image.png", buffer);
console.log("Wrote opengraph-image.png and twitter-image.png");
