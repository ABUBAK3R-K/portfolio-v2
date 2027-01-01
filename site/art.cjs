// Optional artwork refresh: install @resvg/resvg-js@2.6.2 and run from the project root.
const { Resvg } = require("@resvg/resvg-js");
const fs = require("node:fs");
const { projects } = require("./projects.json");
fs.mkdirSync("assets/covers", { recursive: true });
const palette = [
  ["#92cce5", "#5288aa", "#1e5479"],
  ["#beb9ef", "#827fb9", "#3c427c"],
  ["#99dbcf", "#3e97a1", "#14556d"],
  ["#f6c6b0", "#c78f9e", "#63456e"],
];
for (let [index, p] of [
  ...projects,
  { slug: "research", icon: "pin", name: "CityGuide research" },
  { slug: "projects", icon: "portrait", name: "Project archive" },
].entries()) {
  let seed = index + 57;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [sky, mid, dark] = palette[index % 4];
  const rect = (x, y, w, h, c) =>
    `<rect x="${Math.floor(x)}" y="${Math.floor(y)}" width="${w}" height="${h}" fill="${c}"/>`;
  let scene = rect(0, 0, 200, 105, sky);
  for (let i = 0; i < 115; i++)
    scene += rect(rand() * 200, rand() * 75, 1, 1, "#fff");
  for (let i = 0; i < 7; i++) {
    let x = rand() * 195,
      y = 10 + rand() * 33;
    scene +=
      rect(x, y, 18, 2, "#ffffff77") + rect(x + 4, y - 2, 7, 2, "#ffffff77");
  }
  for (let layer = 0; layer < 2; layer++) {
    const shift = rand() * 80;
    for (let x = 0; x < 200; x++) {
      let y = Math.floor(
        54 +
          layer * 16 +
          12 * Math.sin((x + shift) / 18) +
          4 * Math.cos(x / 6) +
          rand() * 2,
      );
      scene +=
        rect(x, y, 1, 105 - y, layer ? mid : "#d9effa") +
        rect(x, y, 1, 2, "#f9ffff");
    }
  }
  for (let i = 0; i < 54; i++) {
    const x = rand() * 200,
      h = 9 + rand() * 27;
    for (let y = 0; y < h; y++)
      scene += rect(
        x - Math.floor(y / 6),
        91 - h + y,
        1 + 2 * Math.floor(y / 6),
        1,
        dark,
      );
  }
  scene += rect(0, 87, 200, 18, "#ecf8ff") + rect(0, 94, 200, 1, sky);
  const art = fs.readFileSync("assets/" + p.icon + ".png").toString("base64");
  for (const social of [false, true]) {
    const w = social ? 1200 : 800,
      h = social ? 630 : 420;
    const text = social
      ? `<rect width="1200" height="630" fill="#112744" opacity=".79"/>
   <text x="74" y="100" fill="#b4defd" font-family="Consolas" font-size="29">ABUBAKER KADLI   /   ${index < 18 ? "PROJECT " + String(index + 1).padStart(2, "0") : "PORTFOLIO"}</text>
   <text x="70" y="332" fill="white" font-family="Georgia" font-size="${p.name.length > 16 ? 62 : 80}">${p.name}</text>
   <text x="74" y="410" fill="#d4ebff" font-family="Arial" font-size="32">${p.stack || "Software engineering and machine learning"}</text>
   <text x="74" y="555" fill="#c3e7ff" font-family="Consolas" font-size="29">abubak3r.dev</text>`
      : "";
    const svg = `<svg width="${w}" height="${h}" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><g transform="scale(6)" shape-rendering="crispEdges">${scene}</g>${text}<image x="${social ? 850 : 450}" y="150" width="300" height="300" image-rendering="pixelated" xlink:href="data:image/png;base64,${art}"/></svg>`;
    fs.writeFileSync(
      "assets/covers/" + p.slug + (social ? "-share" : "") + ".png",
      new Resvg(svg, { font: { loadSystemFonts: social } }).render().asPng(),
    );
  }
}
