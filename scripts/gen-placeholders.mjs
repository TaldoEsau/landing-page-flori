// Gera placeholders SVG elegantes em public/content/.
// Estes são apenas para a demonstração — o cliente troca por fotos reais.
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "content");
mkdirSync(OUT, { recursive: true });

const CREAM = "#f3ead9";

function flower(cx, cy, scale, petalColor, centerColor, petals = 6) {
  const ry = 90 * scale;
  const rx = 38 * scale;
  const step = 360 / petals;
  let p = "";
  for (let i = 0; i < petals; i++) {
    p += `<ellipse cx="0" cy="-${ry}" rx="${rx}" ry="${ry}" transform="rotate(${i * step})"/>`;
  }
  return `<g transform="translate(${cx} ${cy})" fill="${petalColor}" fill-opacity="0.92" stroke="${CREAM}" stroke-opacity="0.5" stroke-width="2">
    <g>${p}</g>
    <circle r="${30 * scale}" fill="${centerColor}" stroke="none"/>
  </g>`;
}

function leaf(cx, cy, rot, color) {
  return `<path transform="translate(${cx} ${cy}) rotate(${rot})" d="M0 0 C 60 -40 120 -10 150 60 C 80 50 20 30 0 0 Z" fill="${color}" fill-opacity="0.7"/>`;
}

function svg({ w, h, c1, c2, label, scene }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
  <radialGradient id="glow" cx="0.7" cy="0.35" r="0.7"><stop offset="0" stop-color="${CREAM}" stop-opacity="0.3"/><stop offset="1" stop-color="${CREAM}" stop-opacity="0"/></radialGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/><rect width="${w}" height="${h}" fill="url(#glow)"/>
  ${scene}
</svg>\n`;
}

const arranjos = [
  { c1: "#e8b4b8", c2: "#b56b6b", petal: "#fff0f0", center: "#f2d58a", label: "Buquê em tons de rosa" },
  { c1: "#c9b6d9", c2: "#7e5e9a", petal: "#efe6f6", center: "#f2d58a", label: "Arranjo em tons de lavanda" },
  { c1: "#f2c5a0", c2: "#cf8a52", petal: "#fff3e6", center: "#b56b6b", label: "Arranjo em tons de pêssego" },
  { c1: "#a9c2a0", c2: "#5f7d57", petal: "#eef6e9", center: "#e8b4b8", label: "Arranjo verde campestre" },
  { c1: "#f2d58a", c2: "#cf9a3a", petal: "#fff8e6", center: "#b56b6b", label: "Girassóis e flores do campo" },
  { c1: "#cbb6a8", c2: "#8a6f5e", petal: "#f6efe8", center: "#6e8c66", label: "Arranjo rústico em tons terrosos" },
];

arranjos.forEach((a, i) => {
  const scene = `${leaf(180, 520, 20, "#6e8c66")}${leaf(620, 540, 200, "#6e8c66")}${flower(400, 380, 1.7, a.petal, a.center)}${flower(250, 560, 0.9, a.petal, a.center, 5)}${flower(560, 560, 0.9, a.petal, a.center, 5)}`;
  writeFileSync(join(OUT, `arranjo-${i + 1}.svg`), svg({ w: 800, h: 800, c1: a.c1, c2: a.c2, label: a.label, scene }));
});

// hero (wide)
writeFileSync(
  join(OUT, "hero.svg"),
  svg({
    w: 1600,
    h: 1000,
    c1: "#2f4534",
    c2: "#6e8c66",
    label: "Arranjo floral em destaque",
    scene: `${leaf(1000, 720, 10, "#cde0c4")}${flower(1120, 520, 2.4, "#fff0f0", "#e8b4b8")}${flower(360, 660, 1.2, "#fff8e6", "#f2d58a", 5)}${flower(1330, 720, 1.0, "#efe6f6", "#c9b6d9", 5)}`,
  }),
);

// owner (portrait)
writeFileSync(
  join(OUT, "owner.svg"),
  svg({
    w: 800,
    h: 1000,
    c1: "#d9c3a8",
    c2: "#a88b66",
    label: "Retrato da florista",
    scene: `<circle cx="400" cy="360" r="150" fill="${CREAM}" fill-opacity="0.9"/><path d="M210 780 C 210 580 590 580 590 780 L 590 1000 L 210 1000 Z" fill="${CREAM}" fill-opacity="0.75"/>${flower(590, 250, 0.9, "#fff0f0", "#e8b4b8", 5)}`,
  }),
);

// about (landscape)
writeFileSync(
  join(OUT, "about.svg"),
  svg({
    w: 1200,
    h: 800,
    c1: "#e8d5c4",
    c2: "#9fb089",
    label: "Interior da floricultura",
    scene: `${leaf(300, 560, 15, "#6e8c66")}${flower(820, 380, 1.8, "#fff0f0", "#e8b4b8")}${flower(360, 420, 1.0, "#fff8e6", "#f2d58a", 5)}`,
  }),
);

// logo (emblem)
writeFileSync(
  join(OUT, "logo.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Logotipo">
  <circle cx="100" cy="100" r="96" fill="none" stroke="#4c6a4f" stroke-width="4"/>
  ${flower(100, 92, 0.7, "#e8b4b8", "#f2d58a", 6).replace(/stroke-opacity="0.5"/, 'stroke-opacity="0.7"')}
  <path d="M100 120 C 104 150 96 165 100 182" stroke="#4c6a4f" stroke-width="4" fill="none"/>
  <path d="M100 150 C 120 140 134 150 142 164 C 122 168 108 162 100 150 Z" fill="#6e8c66"/>
</svg>\n`,
);

console.log("Placeholders gerados em public/content/");
