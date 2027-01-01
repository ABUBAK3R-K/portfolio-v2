(() => {
  const get = (id) => document.getElementById(id);
  const lab = get("lab");
  const tabs = Array.from(lab.querySelectorAll("[data-demo]"));
  lab.hidden = false;
  function show(scroll) {
    const selected =
      tabs.find((b) => b.dataset.demo === location.hash.slice(1)) || tabs[0];
    for (const tab of tabs) {
      tab.setAttribute("aria-pressed", String(tab === selected));
      get(tab.getAttribute("aria-controls")).hidden = tab !== selected;
    }
    if (scroll && location.hash === "#" + selected.dataset.demo)
      lab.scrollIntoView({ behavior: "instant", block: "start" });
  }
  for (const tab of tabs)
    tab.onclick = () => {
      if (tab.getAttribute("aria-pressed") === "true") return;
      history.replaceState(null, "", "#" + tab.dataset.demo);
      show(false);
    };
  window.addEventListener("hashchange", () => show(true));
  show(true);
  // Race time is a sum of linearly increasing lap times and one pit stop.
  const tyres = { Soft: [88, 0.28], Medium: [89, 0.14], Hard: [90, 0.08] };
  const stint = (n, [base, wear]) => n * base + (wear * n * (n - 1)) / 2;
  function race() {
    const lap = Number(get("pit").value),
      compound = tyres[get("tyre").value];
    const results = Array.from(
      { length: 23 },
      (_, i) => stint(i + 4, tyres.Hard) + 20 + stint(26 - i, compound),
    );
    const best = Math.min(...results),
      high = Math.max(...results),
      current = results[lap - 4];
    get("lap-value").value = lap;
    get("times").innerHTML =
      results
        .map((time, i) => {
          const h = 5 + Math.round((88 * (time - best)) / (high - best));
          return `<rect x="${8 + i * 13.4}" y="${102 - h}" width="10" height="${h}" fill="${i + 4 === lap ? "#ffd184" : time === best ? "#8aefd1" : "#80b5f4"}"/>`;
        })
        .join("") +
      '<text x="6" y="121">4</text><text x="132" y="121">Pit lap</text><text x="296" y="121">26</text>';
    get("race").value =
      `Lap ${lap} · ${Math.floor(current / 60)}m ${(current % 60).toFixed(1)}s · ${(current - best).toFixed(1)}s off best (lap ${results.indexOf(best) + 4})`;
  }
  get("pit").oninput = get("tyre").onchange = race;
  race();

  const coords = {
    A: [41, 45],
    B: [143, 36],
    C: [95, 140],
    D: [215, 123],
    E: [281, 44],
    F: [282, 150],
  };
  const edges = ["AB", "BC", "CA", "BD", "ED", "DF"];
  function cycle(start, path = [start]) {
    for (const [from, to] of edges) {
      if (from !== path.at(-1)) continue;
      if (to === start) return [...path, start];
      if (!path.includes(to)) {
        const result = cycle(start, [...path, to]);
        if (result) return result;
      }
    }
  }
  let tracing = false;
  const graph = get("network");
  for (const [name, [x, y]] of Object.entries(coords)) {
    const b = document.createElement("button");
    b.textContent = name;
    b.setAttribute("aria-label", "Account " + name);
    b.style.left = x / 3.2 + "%";
    b.style.top = y / 1.75 + "%";
    b.onclick = () => {
      get("account").value = name;
      drawGraph();
    };
    graph.append(b);
  }
  function drawGraph() {
    const account = get("account").value;
    const loop = cycle(account);
    const path = loop?.join("");
    const related = edges.filter((edge) => edge.includes(account));
    graph.querySelector("svg").innerHTML = edges
      .map(([a, b]) => {
        const [x, y] = coords[a],
          [endX, endY] = coords[b],
          dx = endX - x,
          dy = endY - y;
        const active = tracing
          ? path?.includes(a + b)
          : a === account || b === account;
        return `<g stroke="${active ? "#ffd184" : "#789ecb"}" stroke-width="${active ? 3 : 2}" fill="none"><line x1="${x}" y1="${y}" x2="${endX}" y2="${endY}"/><path transform="translate(${x + dx * 0.54} ${y + dy * 0.54}) rotate(${(Math.atan2(dy, dx) * 180) / Math.PI})" d="M-5 -5L1 0L-5 5"/></g>`;
      })
      .join("");
    for (const b of graph.querySelectorAll("button"))
      b.setAttribute("aria-pressed", String(b.textContent === account));
    get("trace").setAttribute("aria-pressed", String(tracing));
    get("trace").textContent = tracing ? "Show transfers" : "Trace a cycle";
    get("ledger").value = tracing
      ? loop
        ? "Cycle: " + loop.join(" → ")
        : "No cycle passes through " + account + "."
      : related.map((pair) => pair.split("").join(" → ")).join("   ·   ");
  }
  get("account").onchange = drawGraph;
  get("trace").onclick = () => {
    tracing = !tracing;
    drawGraph();
  };
  drawGraph();

  const places = [
    ["Harbor café", 2.4, 1, 0.4, 0.1],
    ["Pier beach", 4, 0.2, 1, 0.1],
    ["Hill fort", 6, 0.1, 0.2, 1],
    ["Market square", 0.4, 0.7, 0, 0.5],
    ["Lighthouse", 3, 0, 0.7, 0.75],
    ["Cove trail", 1.6, 0.1, 0.75, 0.2],
  ];
  function rank() {
    const w = Number(get("weight").value) / 100;
    get("weight-label").value = get("weight").value + "%";
    const ranked = places
      .map(([name, km, ...scores]) => ({
        name,
        km,
        score:
          (1 - w) * scores[get("interest").selectedIndex] + w * (1 - km / 8),
      }))
      .sort((a, b) => b.score - a.score);
    get("picks").innerHTML = ranked
      .slice(0, 3)
      .map(
        ({ name, km, score }) =>
          `<li>${name} · ${km} km <b>${Math.round(100 * score)}/100</b><div style="width:${score * 100}%"></div></li>`,
      )
      .join("");
  }
  get("interest").onchange = get("weight").oninput = rank;
  rank();

  let tokens = 10,
    next = 0,
    timer;
  function tick() {
    clearTimeout(timer);
    const now = performance.now();
    while (tokens < 10 && now >= next) {
      tokens++;
      next += 1000;
    }
    if (tokens < 10) timer = setTimeout(tick, Math.max(1, next - now));
    [...get("tokens").children].forEach((el, i) =>
      el.classList.toggle("full", i < tokens),
    );
    get("quota").textContent = tokens + " / 10";
  }
  function send(n) {
    tick();
    if (tokens === 10) next = performance.now() + 1000;
    const accepted = Math.min(tokens, n);
    tokens -= accepted;
    tick();
    get("response").value =
      `Last batch: ${accepted} accepted (200) · ${n - accepted} limited${n > accepted ? " (429)" : ""}`;
  }
  get("request").onclick = () => send(1);
  get("burst").onclick = () => send(12);
  get("refill").onclick = () => {
    tokens = 10;
    tick();
    get("response").value = "Ready for requests";
  };
  tick();
})();
