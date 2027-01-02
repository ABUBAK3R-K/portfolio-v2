export const demos = new Map([
  ["overtake", "Pit strategy"],
  ["ringwatch", "Transfer graph"],
  ["cityguide", "Local picks"],
  ["gatekeeper", "Rate limiter"],
]);

const screens = [
  `<div class="instruments">
    <label>Second stint<select id="tyre"><option>Soft</option><option selected>Medium</option><option>Hard</option></select></label>
    <label for="pit">Pit after lap <output id="lap-value">12</output><input type="range" min="4" max="26" value="12" id="pit"></label>
    <p>Start on hard tyres. Find the fastest one-stop plan for 30 laps with a 20-second stop.</p>
  </div>
  <div class="display"><small>Total race time · lower is better</small>
    <svg id="times" viewBox="0 0 320 128" role="img" aria-label="Race time by pit lap"></svg>
    <output id="race"></output><p>Each bar is a pit lap, from 4 to 26. Shorter bars mean less time above the fastest plan.</p>
  </div>`,
  `<div class="instruments">
    <label>Inspect account<select id="account">${[..."ABCDEF"].map((x) => `<option>${x}</option>`).join("")}</select></label>
    <button class="button" id="trace" aria-pressed="false">Trace a cycle</button>
    <p>Pick a node to see incoming and outgoing transfers. A cycle is a reason to investigate, not proof of fraud.</p>
  </div>
  <div class="display"><small>Synthetic ledger · arrows show direction</small>
    <div id="network"><svg viewBox="0 0 320 175" aria-hidden="true"></svg></div>
    <output id="ledger"></output>
  </div>`,
  `<div class="instruments">
    <label>Interest<select id="interest"><option>Food</option><option>Beaches</option><option>History</option></select></label>
    <label for="weight">Distance weight <output id="weight-label">30%</output><input id="weight" type="range" min="0" max="100" step="5" value="30"></label>
    <p>Try a new interest or favor closer places. These fictional spots use a weighted mix of topic match and proximity.</p>
  </div>
  <div class="display"><small>Top three · sample places</small><ol id="picks" aria-live="polite"></ol><p>A higher score means a better match for your settings.</p></div>`,
  `<div class="instruments">
    <button id="request" class="button solid">Send 1 request</button>
    <button id="burst" class="button">Send 12 at once</button>
    <button id="refill" class="button">Reset bucket</button>
    <p>Each request costs one token. The bucket holds ten and refills at one per second. No traffic leaves your browser.</p>
  </div>
  <div class="display"><small>Local simulation · tokens available</small>
    <div id="tokens" aria-hidden="true">${"<i></i>".repeat(10)}</div>
    <strong id="quota">10 / 10</strong><output id="response">Ready for requests</output>
  </div>`,
];

export function playground(bySlug) {
  const games = ["shippd", "world-cup-draft-xi"]
    .map((slug, i) => {
      const p = bySlug.get(slug);
      const screen = i ? "8-0-cwc" : "shippd-pink";
      return `<article class="cabinet">
    <a href="${p.live}" target="_blank" rel="noopener noreferrer" aria-label="${new URL(p.live).hostname} ↗ Play ${p.name} in a new tab">
      <div class="windowbar"><i></i><i></i><i></i>${new URL(p.live).hostname}<span>↗</span></div>
      <img src="/assets/${screen}.webp" srcset="/assets/${screen}-sm.webp 400w, /assets/${screen}.webp 800w" sizes="(max-width: 760px) 90vw, 540px" width="800" height="488" alt="${p.name} start screen">
    </a>
    <div class="game-info"><h3><img src="/assets/${p.icon}.png" width="38" height="38" alt="">${p.name}</h3>
    <p>${i ? "Draft eleven players across World Cup eras. Set your batting order, then take your squad through the tournament." : "It’s 9 AM at Bitcamp. Pick a brief, recruit testers and pitch a working game before the 6 PM deadline."}</p>
    <div><a class="button solid" target="_blank" rel="noopener noreferrer" href="${p.live}">Play now ↗</a> <a href="/projects/${slug}">Behind the game →</a></div></div>
  </article>`;
    })
    .join("");
  return `<section class="station"><div><small>After hours / 01</small><h1>Playground</h1>
 <p>Two browser games. Four small experiments. Take a break or see how the projects work.</p><a href="#experiments">Jump to experiments ↓</a></div>
 <img src="/arcade.svg" width="240" height="110" fetchpriority="high" alt="A glowing pixel arcade at a snowy railway stop"></section>
 <h2 class="play-title">Browser <em>games</em></h2><div class="cabinets">${games}</div>
 <section id="experiments"><small>After hours / 02</small><h2>Try the <em>experiments</em></h2>
 <p>These simplified demos use sample data and rules you can change. The full projects use their own models and services.</p>
 <noscript>Enable JavaScript to use the experiments.</noscript>
 <div hidden id="lab">
 ${Array.from(demos.keys(),slug=>`<span id="${slug}" class="demo-anchor" aria-hidden="true"></span>`).join("")}
 <div class="choices" role="group" aria-label="Choose an experiment">${Array.from(demos, ([slug, label]) => `<button data-demo="${slug}" aria-controls="panel-${slug}" aria-pressed="false"><img width="30" height="30" alt="" src="/assets/${bySlug.get(slug).icon}.png">${label}</button>`).join("")}</div>
 ${Array.from(
   demos,
   (
     [slug, label],
     i,
   ) => `<section class="experiment" id="panel-${slug}" aria-label="${label}" hidden>
 <div class="spread"><h3>${bySlug.get(slug).name}</h3><a href="/projects/${slug}">Case study →</a></div>
 <div class="bench">${screens[i]}</div></section>`,
 ).join("")}
 </div></section><script defer src="/demos.js"></script>`;
}
export const missing = `<main id="main" class="wrap inner lost">
  <section class="station"><div><small>404 / Off the map</small><h1>Wrong stop.</h1><p>This page is missing. Catch the train home or take a detour through the arcade.</p>
  <div class="case-actions"><a class="button" href="/">Back home</a><a href="/playground">Playground →</a></div></div>
  <img src="/lost.svg" width="240" height="110" alt="A snow-covered station with a glowing 404 sign"></section>
  <div class="case-actions"><a href="/projects">Browse projects →</a><a href="/research">Read the research →</a></div>
</main>`;
