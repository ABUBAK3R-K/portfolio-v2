// Run after building the site. Uses the same optional renderer as art.cjs.
const { Resvg } = require("@resvg/resvg-js");
const fs = require("node:fs");
const town = fs
  .readFileSync("dist/arcade.svg", "utf8")
  .replace("<svg ", '<svg x="0" y="80" width="1200" height="550" ');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#101e40"/>${town}
<text font-family="Georgia" fill="#f3faff" font-size="80" x="52" y="104">Playground</text>
<text font-family="Consolas" fill="#ffda99" font-size="30" x="763" y="89">ABUBAKER KADLI / .DEV</text>
</svg>`;
fs.writeFileSync(
  "assets/covers/playground-share.png",
  new Resvg(svg).render().asPng(),
);
