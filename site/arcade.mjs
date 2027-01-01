// Draw at a low resolution so the silhouettes stay on a strict pixel grid.
export function snowTown(lost = false) {
  let seed = 101;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  let art = "";
  function box(x, y, w, h, fill) {
    art += `<rect x="${Math.floor(x)}" y="${Math.floor(y)}" width="${w}" height="${h}" fill="${fill}"/>`;
  }
  const frost = "#e1f8ff",
    shadow = "#86b8ef",
    deep = "#101936",
    indigo = "#23376b",
    gold = "#ffd184",
    pink = "#ff89a7";
  for (let y = 0; y < 90; y++)
    box(
      0,
      y,
      240,
      1,
      `rgb(${16 + Math.floor(y * 0.65)},${30 + y},${64 + Math.floor(y * 1.6)})`,
    );
  for (let i = 0; i < 107; i++)
    box(random() * 240, random() * 65, 1, 1, random() < 0.45 ? shadow : frost);
  for (let y = -11; y <= 11; y++) {
    const r = Math.round(Math.sqrt(121 - y * y));
    box(53 - r, 24 + y, 2 * r + 1, 1, "#fff0c4");
  }
  for (let i = 0; i < 10; i++) {
    const x = random() * 220,
      y = 30 + random() * 19;
    box(x, y, 19, 1, "#91b5ea");
    box(x + 6, y - 1, 8, 1, "#91b5ea");
  }
  for (let layer = 0; layer < 2; layer++) {
    for (let x = 0; x < 240; x++) {
      let y =
        55 +
        layer * 16 +
        Math.sin(x / 17 + layer * 2) * 10 +
        Math.cos(x / 6) * 3 +
        random() * 2;
      box(x, y, 1, 60, layer ? indigo : "#4769a1");
      if (!layer) box(x, y, 1, 2 + Math.floor(random() * 4), shadow);
    }
  }
  function tree(x, base, h, c) {
    box(x - 1, base - h, 3, h, c);
    for (let i = 1; i < h - 3; i++) {
      const r = Math.floor(i * 0.21 + (i % 8) * 0.42);
      box(x - r, base - h + i, 2 * r + 1, 1, c);
      if (i % 8 === 7) box(x - r, base - h + i, 2 * r, 1, shadow);
    }
  }
  for (let i = 0; i < 45; i++)
    tree(random() * 240, 87, 14 + Math.floor(random() * 24), indigo);
  box(0, 84, 240, 26, shadow);
  box(0, 84, 240, 3, frost);
  for (let i = 0; i < 90; i++)
    box(
      random() * 240,
      88 + random() * 20,
      2 + Math.floor(random() * 7),
      1,
      random() < 0.6 ? "#a3d7ff" : "#75a4df",
    );
  for (const x of [17, 35, 63, 78, 179, 195, 216, 233])
    tree(x, 91, 35 + Math.floor(random() * 36), deep);
  // Snow-capped station with amber windows.
  box(80, 49, 95, 43, deep);
  box(83, 54, 89, 36, "#58385c");
  for (let y = 56; y < 90; y += 4) box(83, y, 89, 1, "#382c56");
  box(153, 25, 9, 20, indigo);
  box(151, 24, 13, 4, frost);
  for (let i = 0; i < 7; i++) {
    box(85 - i * 2, 34 + 3 * i, 85 + i * 4, 4, "#233153");
    box(85 - i * 2, 34 + 3 * i, 85 + i * 4, 1, "#446092");
  }
  box(84, 32, 87, 4, frost);
  box(72, 52, 111, 3, shadow);
  box(72, 51, 111, 2, frost);
  for (let x = 74; x <= 180; x += 6) box(x, 55, 2, 2, x % 4 ? gold : pink);
  for (const x of [87, 145]) {
    box(x, 61, 23, 20, deep);
    box(x + 2, 63, 19, 15, gold);
    for (let j = 0; j < 17; j += 6) box(x + 5 + j, 63, 1, 15, "#cf6352");
    box(x, 70, 23, 1, deep);
    box(x - 1, 80, 25, 2, frost);
  }
  box(116, 59, 23, 32, deep);
  box(119, 62, 17, 28, "#be545f");
  box(121, 64, 13, 14, gold);
  box(127, 64, 1, 14, deep);
  box(132, 82, 2, 2, gold);
  for (let i = 0; i < 4; i++)
    box(113 - i * 2, 90 + i * 2, 29 + i * 4, 2, i % 2 ? shadow : frost);
  box(96, 31, 63, 20, deep);
  box(98, 33, 59, 16, pink);
  box(99, 34, 57, 14, "#38294e");
  const font = {
    A: "010101111101101",
    R: "110101110101101",
    C: "111100100100111",
    D: "110101101101110",
    E: "111100110100111",
    4: "101101111001001",
    0: "111101101101111",
  };
  const word = lost ? "404" : "ARCADE";
  [...word].forEach((ch, i) =>
    [...font[ch]].forEach((bit, k) => {
      if (bit === "1")
        box(
          128 - word.length * 5 + i * 10 + (k % 3) * 2,
          36 + 2 * Math.floor(k / 3),
          2,
          2,
          gold,
        );
    }),
  );
  for (const x of [55, 190]) {
    box(x, 69, 2, 25, deep);
    box(x - 3, 63, 8, 10, deep);
    box(x - 2, 64, 6, 7, gold);
    box(x - 4, 61, 10, 2, frost);
    box(x - 3, 93, 8, 2, deep);
  }
  for (let i = 0; i < 5; i++) box(122 - i * 3, 99 + i * 2, 4, 1, indigo);
  tree(6, 108, 66, deep);
  tree(228, 110, 61, deep);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 110" shape-rendering="crispEdges">${art}</svg>`;
}
