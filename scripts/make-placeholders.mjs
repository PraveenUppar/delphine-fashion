// Generates on-palette SVG placeholders so the site works before real images exist.
// Replace each file with the real image of the same name (see content.ts: IMG_EXT).
import { writeFileSync } from "node:fs";
const models = [
  ["aurelia", "Aurelia", "#e3c3bd", "#8f4a5c"],
  ["mireille", "Mireille", "#d9b5bd", "#8f4a5c"],
  ["soraya", "Soraya", "#e6d0b5", "#8f4a5c"],
  ["imani", "Imani", "#d6b0a4", "#8f4a5c"],
  ["linh", "Linh", "#dccbc6", "#8f4a5c"],
  ["elara", "Elara", "#ecd0cf", "#8f4a5c"],
];
const svg = (w, h, a, b, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="#f0e3dc"/></linearGradient>
<radialGradient id="r" cx=".5" cy=".38" r=".5"><stop offset="0" stop-color="${b}" stop-opacity=".55"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#r)"/>
<ellipse cx="${w/2}" cy="${h*0.34}" rx="${w*0.13}" ry="${h*0.09}" fill="${b}" opacity=".35"/>
<path d="M${w*0.18} ${h} C${w*0.2} ${h*0.62} ${w*0.38} ${h*0.5} ${w/2} ${h*0.5} C${w*0.62} ${h*0.5} ${w*0.8} ${h*0.62} ${w*0.82} ${h} Z" fill="${b}" opacity=".28"/>
<text x="${w/2}" y="${h*0.92}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="${w*0.07}" fill="#2b1a20" opacity=".8">${label}</text></svg>`;
for (const [slug, name, a, b] of models) writeFileSync(`public/images/models/${slug}.svg`, svg(800, 1000, a, b, name));
const looks = [["look-01","Blush","#ecd3cd"],["look-02","Mauve","#cdb3b6"],["look-03","Champagne","#e6d5bd"],["look-04","Ivoire","#efe6dc"]];
for (const [slug, label, bg] of looks) writeFileSync(`public/images/looks/${slug}.svg`, svg(900, 1200, bg, "#8f4a5c", label));

const pieces=[["piece-01","Aurore","#e3c3bd"],["piece-02","Soirée","#c9a0ac"],["piece-03","Coat","#e6dccf"]];
for (const [s,l,a] of pieces) writeFileSync(`public/images/label/${s}.svg`, svg(800,1000,a,"#8f4a5c",l));
