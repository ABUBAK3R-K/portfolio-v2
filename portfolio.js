const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const header = $("header");
const menu = $("#menu");
const theme = $("#theme");
const motion = $("#motion");
const user = "https://github.com/ABUBAK3R-K/";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

function paintTheme(night) {
  root.dataset.theme = night ? "night" : "day";
  theme.setAttribute("aria-pressed", night);
  theme
    .querySelector("path")
    .setAttribute(
      "d",
      night
        ? "M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"
        : "M20.9 13.3A9 9 0 1 1 10.7 3.1a7.2 7.2 0 0 0 10.2 10.2Z",
    );
}
paintTheme(root.dataset.theme === "night");
theme.onclick = () => {
  paintTheme(root.dataset.theme !== "night");
  save("winter", root.dataset.theme);
};
function toggleMenu(open) {
  header.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggleMenu(!header.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
function scrollState() {
  header.classList.toggle("scrolled", scrollY > 20);
}
scrollState();
addEventListener("scroll", scrollState, { passive: true });

// Three sizes of falling pixel snow, suspended when off screen.
const canvas = $("#snow");
const ctx = canvas.getContext("2d");
const flakes = Array.from({ length: 145 }, () => [Math.random(), Math.random(), Math.random()]);
let paused = reduced.matches,
  visible = true,
  raf,
  last = 0,
  t = 0;
try {
  paused ||= localStorage.snow === "off";
} catch {}
function resize() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  draw();
}
function draw() {
  const { width: w, height: h } = canvas;
  ctx.clearRect(0, 0, w, h);
  for (const [x, y, r] of flakes.slice(0, Math.min(145, Math.ceil(w / 8)))) {
    const a = x * w + Math.sin(t * 0.001 + y * 9) * 13;
    const b = (y * h + t * (0.013 + 0.034 * r)) % h;
    const size = 1 + Math.floor(3 * r);
    ctx.fillStyle = "rgba(255,255,255," + (0.35 + r * 0.58) + ")";
    ctx.fillRect(Math.floor(a), Math.floor(b), size, size);
  }
}
function animate(now) {
  if (now - last >= 32) {
    t += Math.min(now - last, 65);
    draw();
    last = now;
  }
  raf = requestAnimationFrame(animate);
}
function syncMotion() {
  cancelAnimationFrame(raf);
  root.classList.toggle("paused", paused);
  root.classList.toggle("offscreen", !visible);
  motion.title = paused ? "Play animation" : "Pause animation";
  motion.setAttribute("aria-label", motion.title);
  motion.querySelector("path").setAttribute("d", paused ? "M5 3l12 7-12 7Z" : "M5 4h3v12H5zm7 0h3v12h-3z");
  if (!paused && visible && !document.hidden) raf = requestAnimationFrame(animate);
  const src =
    "https://raw.githubusercontent.com/ABUBAK3R-K/ABUBAK3R-K/main/assets/" +
    (paused ? "calendar.png" : "snake.gif");
  if ($(".calendar").dataset.source !== src) {
    $(".calendar").dataset.source = src;
    $(".calendar").onerror = function () {
      this.onerror = null;
      this.src = "assets/calendar.png";
    };
    $(".calendar").src = src;
  }
}
motion.onclick = () => {
  paused = !paused;
  save("snow", paused ? "off" : "on");
  syncMotion();
};
reduced.onchange = () => {
  paused = reduced.matches;
  syncMotion();
};
resize();
syncMotion();
addEventListener("resize", resize);
document.addEventListener("visibilitychange", syncMotion);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncMotion();
}).observe($("#home"));

const projects = [
  [
    "Nirman Mitra",
    "helmet",
    "Work records for construction workers, through WhatsApp.",
    "AWS Lambda · DynamoDB",
    "Workers need evidence of 90 days on site to apply for welfare benefits. Our team built a WhatsApp assistant that records each day in English, Hindi or Kannada.",
    [
      "Workers send a voice note, selfie and location. I helped run the voice, face and job-site checks in parallel.",
      "Uncertain records go to a reviewer. A signed QR code lets someone check the resulting certificate offline.",
    ],
    "NITK-Build-for-Billions",
  ],
  [
    "RingWatch",
    "graph",
    "Finding money laundering rings in transaction graphs.",
    "PyTorch Geometric · Louvain",
    "One transfer can look routine even when it belongs to a larger cycle. I trained a graph neural network to screen transfers, then grouped connected accounts for investigation.",
    [
      "On a chronological test split, GINE raised recall from 90.86% to 98.04% against XGBoost, with lower precision-recall AUC.",
      "Louvain community detection recovered 40 of 52 eligible rings on simulated IBM AMLWorld data, counting partial matches.",
    ],
    "Razorpay-Buildathon",
  ],
  [
    "Overtake",
    "flag",
    "An F1 simulator for comparing pit strategies.",
    "XGBoost · DuckDB",
    "What happens if a driver stays out one more lap? Overtake replays 153 Grands Prix and six sprints. At each lap it limits predictions to data available at that point in the race.",
    [
      "Compare pit calls across simulated finishes, including how a rival might respond to a tyre change.",
      "On 14 held-out races, my lap-time model cut mean absolute error from 0.95 to 0.69 seconds against a five-lap median.",
    ],
    "Overtake",
  ],
  [
    "CityGuide",
    "pin",
    "Local recommendations for visitors with little history.",
    "FastAPI · PostGIS",
    "CityGuide brings nearby places, local services and civic reports onto one map. For new visitors, I combined venue descriptions and distance with collaborative filtering.",
    [
      "The Android preview covers 200 candidate places in Bhatkal. Residents can also report issues with a photo and GPS location.",
      "I indexed radius queries with PostGIS and GiST. Nearby searches took 48.6 ms at p95, falling to 14.2 ms for cached results.",
    ],
    "Capstone-Project",
  ],
  [
    "SHIPPD",
    "shippd",
    "A pixel-art hackathon with a 6 PM deadline.",
    "Browser game · Node.js",
    "You arrive at Bitcamp at 9 AM with one day to ship a game. Pick a brief, talk to neighboring teams and decide how much time to spend building, testing and rehearsing your pitch.",
    [
      "Daily gives everyone the same challenge until midnight IST. Free Play lets you explore 51 briefs, and Sprint turns the schedule into a puzzle.",
      "Recruit testers for review bonuses or rehearse to reduce inspection risk. Share your sprint route with a friend to race your time.",
    ],
    "SHIPPD",
    "https://shippd-pink.vercel.app/",
  ],
  [
    "Dhoop",
    "dhoop",
    "How much direct sun will reach an apartment?",
    "Blender · FastAPI · n8n",
    "Send a location pin, floor and facing direction to a Telegram bot. Dhoop estimates when nearby buildings will cast shadows on that spot.",
    [
      "A Blender worker traces rays through 3D building geometry and renders a time-lapse of moving shadows.",
      "The report compares today with the June and December solstices, including estimated sunlight windows and a data confidence rating.",
    ],
    "Dhoop",
  ],
  [
    "Six Degrees of Chaos",
    "duck",
    "Predicting unlikely connections between Wikipedia articles.",
    "GraphSAGE · Link prediction",
    "Starting from the Rubber duck article, I explored a network of 400 Wikipedia articles and roughly 7,800 links to see which missing connections a graph model would predict.",
    [
      "The interactive graph highlights the 20 strongest predictions, with a confidence score and an existing path between the articles.",
      "On held-out links, GraphSAGE scored 0.88 ROC-AUC. A simple shared-neighbor baseline did better at 0.93.",
    ],
    "Six-Degrees-of-Chaos",
  ],
  [
    "Blackout",
    "blackout",
    "Eight players, one impostor and a failing research facility.",
    "Godot · Multiplayer",
    "Seven crew members must keep a facility running while a hidden impostor steals files and sabotages the core. Players have to compare what they saw when the lights went out.",
    [
      "Missing files and damaged relays become evidence when the crew meets to vote.",
      "Even after identifying the impostor, the team has five minutes to repair critical systems and stop a meltdown.",
    ],
    "Blackout",
  ],
  [
    "J.A.R.V.I.S.",
    "monitor",
    "Incident reports that link AI summaries to source logs.",
    "Next.js · TypeScript",
    "A single dependency failure can trigger dozens of alerts. Our system groups connected services that fail within five minutes, then scores likely causes before an AI model writes the explanation.",
    [
      "I built the evidence panel so engineers can trace the report back to original log events and compare affected services.",
      "The system removes unsupported sentences. The built-in Chaos Lab lets reviewers simulate an incident and inspect the reasoning.",
    ],
    "NITS-Hacks-9.0-Software-track",
    "https://jarvis-nits.vercel.app/",
  ],
  [
    "Gatekeeper",
    "gate",
    "API permissions, quotas and cache control at the edge.",
    "Cloudflare Workers · D1",
    "I built a gateway that routes requests across projects while keeping permissions separate. It selects the longest matching route and checks a key’s scope before forwarding a request.",
    [
      "Project-specific database constraints prevent a route from pointing to another project’s upstream service.",
      "I tested token bucket rate limits and versioned cache keys. The local suite passed 78 Vitest tests across 10 files.",
    ],
    "Gatekeeper",
  ],
  [
    "Persona Arena",
    "debate",
    "Four rounds of AI debate with blind judging.",
    "Gemini · FastAPI",
    "Can a single model sustain two distinct personalities under pressure? Persona Arena turns two written descriptions into editable profiles, then runs a four-round debate with identical model settings.",
    [
      "Each agent argues from its assigned perspective. An independent judge sees the transcript without the speakers’ identities.",
      "I scored the arguments separately from fidelity to the personas, so a convincing argument can still lose points for breaking character.",
    ],
    "PersonaArena",
  ],
  [
    "Samudra Sakshi",
    "vessel",
    "Matching simulated drift paths to vessel tracks.",
    "Python · Drift simulation",
    "Our team built a maritime investigation tool to compare a drifting object’s possible origins with recorded vessel movements. I worked on the drift simulation and candidate scoring.",
    [
      "The search filters tracks by their overlap with the estimated drift area. If no vessel crosses it, the system leaves the origin unassigned.",
      "Testing 50 trials per configuration, we improved top-ranked vessel accuracy from 88% to 89.5% on synthetic data.",
    ],
    "",
    "https://fantastic-6.vercel.app/",
  ],
  [
    "ArenaX",
    "controller",
    "Live tournament scores across ten mini-games.",
    "Node.js · Socket.IO",
    "ArenaX ran registration, game assignments and live scoring for a college tournament with over 200 participants. Organizers could manage matches from one dashboard.",
    [
      "I built Express APIs for registration and scoring. Players could check their match history and individual performance.",
      "Recording a result triggered a Socket.IO update so connected leaderboard screens refreshed after every match.",
    ],
    "Arena-eXperience",
    "https://arena-x-kappa.vercel.app/",
  ],
  [
    "World Cup Draft XI",
    "cricket",
    "Draft a cricket team across World Cup eras.",
    "Next.js · Prisma",
    "The draft spins for a country and a tournament year. You choose from that squad, then drag players into batting order before facing historical World Cup teams.",
    [
      "A read-only SQLite database supplies the player pool. Each pick comes with a trading card showing the player’s stats.",
      "Simulate the group and knockout rounds, then share the result and team seed so friends can try the same draft.",
    ],
    "world-cup",
    "https://8-0-cwc.vercel.app/",
  ],
  [
    "TrackWise AI",
    "wallet",
    "Personal finance and automatic receipt scanning.",
    "NextAuth.js · Computer vision",
    "TrackWise brings bank accounts, wallets and credit cards into one expense tracker. I built the account and transaction flows to keep spending and available balances in sync.",
    [
      "Receipt scanning helps move purchases into the ledger. Users can review expenses and assign categories and payment methods.",
      "Adding, editing or deleting a transaction recalculates the corresponding balance, and budget views show where the money went.",
    ],
    "",
    "https://trackwise-eight-sage.vercel.app/",
  ],
  [
    "Palk Watch",
    "radar",
    "Maritime alerts from real-time vessel positions.",
    "Go · Geospatial",
    "Our hackathon team built an offline vessel monitor that reads AIS position messages. The repository calls the system Reef Watchers. A single Go process keeps vessel state in memory.",
    [
      "Zone crossings, implausible positions and unexpected gaps in transmissions trigger separate alerts.",
      "When a track goes silent, a projected position and patrol intercept geometry help reviewers decide where to look next.",
    ],
    "https://github.com/AbdulWasih05/SOSC-Hackathon",
  ],
  [
    "AuraFit",
    "shirt",
    "Clothing recommendations and virtual try-on.",
    "MediaPipe · CLIP",
    "AuraFit helps shoppers discover clothing across five storefronts and preview an item on their own photo. I worked on garment classification, background removal and pose estimation.",
    [
      "A recommender compares interests with 56 products using TF-IDF and cosine similarity, accounting for budget and ratings.",
      "The try-on pipeline uses 33 pose landmarks to estimate proportions and align the garment before blending it into the photo.",
    ],
    "Virtual-Try-On",
  ],
  [
    "AQI Forecasting System",
    "air",
    "Local air quality forecasts and personalized alerts.",
    "Flask · OpenAQ",
    "I built a Flask application that uses historical air quality and weather data to forecast AQI 24 to 48 hours ahead. Subscribers can check their forecast or receive WhatsApp notifications.",
    [
      "OpenAQ and OpenWeatherMap provide current readings. The dashboard uses fallback data when a feed is unavailable.",
      "Subscribers choose their preferred language and update their profiles. Administrators can manage subscriptions and trigger alerts.",
    ],
    "AQI-Forecasting-",
  ],
];
const detail = $("#detail");
const allowsMotion = () => !paused && !reduced.matches;
let scrollEngine;
function configureScroll() {
  if (!allowsMotion()) {
    scrollEngine?.destroy();
    scrollEngine = null;
  } else if (window.Lenis && !scrollEngine) {
    scrollEngine = new Lenis({ autoRaf: true, lerp: 0.13, smoothWheel: true, syncTouch: false });
  }
}
configureScroll();
motion.addEventListener("click", configureScroll);
reduced.addEventListener("change", configureScroll);
document.querySelectorAll('a[href^="#"]').forEach((link) =>
  link.addEventListener("click", (event) => {
    if (!scrollEngine || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.querySelector(link.hash);
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
    history.pushState(null, "", link.hash);
    scrollEngine.scrollTo(Math.max(0, top), {
      immediate: event.detail === 0,
      onComplete: () => {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      },
    });
  }),
);
const panel = $("#description");
let anchor,
  closing = false,
  trigger;
const ease = "power3.out";
function closeDetail(instant = false) {
  if (!detail.open || closing) return;
  closing = true;
  const finish = () => {
    window.gsap?.killTweensOf([detail, panel]);
    detail.close();
    scrollEngine?.start();
    trigger.focus({ preventScroll: true });
    closing = false;
  };
  if (instant || !allowsMotion() || !window.gsap) {
    finish();
    return;
  }
  gsap.killTweensOf(panel);
  gsap.to(detail, { opacity: 0, duration: 0.2, overwrite: true, ease, onComplete: finish });
  gsap.to(panel, { ...anchor, scale: 0.92, duration: 0.2, ease });
}
function openProject(row, project, event) {
  if (detail.open) return;
  const [name, icon, summary, tech, body, highlights, repo, live] = project;
  const url = repo.startsWith("https:") ? repo : user + repo;
  const button = (href, label, solid) =>
    '<a class="button ' +
    (solid ? "solid" : "") +
    '" target="_blank" rel="noopener noreferrer" href="' +
    href +
    '">' +
    label +
    ' <span aria-hidden="true">↗</span></a>';
  trigger = row;
  scrollEngine?.stop();
  panel.innerHTML = `
 <div class="project-top"><img alt="" src="assets/${icon}.png"><div><small>${tech}</small><h2 id="project-name">${name}</h2></div>
 <button class="dismiss" aria-label="Close" autofocus>×</button></div>
 <div class="reading" tabindex="0"><p>${body}</p><h3>Project highlights</h3><ul>${highlights.map((line) => "<li>" + line + "</li>").join("")}</ul></div>
 <div class="project-actions">${repo ? button(url, "Repository", true) : ""}${live ? button(live, "Live demo", !repo) : ""}${name === "CityGuide" ? button(url + "/blob/main/website/CityGuide-Research-Paper.pdf", "Paper", false) : ""}</div>`;
  $(".dismiss").onclick = (e) => closeDetail(!e.detail);
  detail.showModal();
  const r = row.getBoundingClientRect();

  anchor = {
    x: (r.left + r.width / 2 - innerWidth / 2) * 0.25,
    y: (r.top + r.height / 2 - innerHeight / 2) * 0.45,
  };
  if (window.gsap) {
    gsap.set(panel, { clearProps: "transform,transformOrigin,opacity" });
    gsap.set(detail, { clearProps: "opacity" });
    if (allowsMotion() && event.detail) {
      const b = panel.getBoundingClientRect();
      const origin =
        Math.max(0, Math.min(b.width, event.clientX - b.left)) +
        "px " +
        Math.max(0, Math.min(b.height, event.clientY - b.top)) +
        "px";
      gsap.fromTo(detail, { opacity: 0 }, { opacity: 1, duration: 0.2, ease });
      gsap.fromTo(
        panel,
        { ...anchor, scale: 0.91, transformOrigin: origin },
        { scale: 1, x: 0, y: 0, duration: 0.28, ease },
      );
    }
  }
}
detail.oncancel = (e) => {
  e.preventDefault();
  closeDetail(true);
};
detail.onclick = (e) => {
  if (e.target === detail) closeDetail();
};
function projectRow(project) {
  const [name, icon, summary, tech] = project;
  const row = document.createElement("button");
  row.className = "project";
  row.setAttribute("aria-haspopup", "dialog");
  row.innerHTML = `<img alt="" src="assets/${icon}.png"><span><b>${name}</b><span class="desc">${summary}</span></span><span class="tag">${tech}</span><span class="arrow" aria-hidden="true">↗</span>`;
  row.onclick = (e) => openProject(row, project, e);
  return row;
}
const extra = document.createElement("div");
extra.hidden = true;
extra.id = "extra";
projects.forEach((p, i) => (i < 5 ? $("#projects") : extra).append(projectRow(p)));
$("#projects").append(extra);
$("#more").onclick = (e) => {
  extra.hidden = !extra.hidden;
  $("#more").textContent = extra.hidden ? "More projects +" : "Fewer projects −";
  $("#more").setAttribute("aria-expanded", !extra.hidden);
  scrollEngine?.resize();
  if (!extra.hidden) {
    extra.firstChild.focus({ preventScroll: true });
    if (window.gsap && allowsMotion() && e.detail)
      gsap.fromTo(
        extra.children,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          stagger: 0.035,
          ease,
          overwrite: true,
          clearProps: "transform,opacity",
        },
      );
  }
};
$("#terminal").onclick = (e) => {
  const b = e.currentTarget.getBoundingClientRect();
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    e.currentTarget.close();
};
const labels = {
  TS: "TypeScript",
  JS: "JavaScript",
  Postgres: "PostgreSQL",
  NodeJS: "Node.js",
  NextJS: "Next.js",
  PyG: "PyTorch Geometric",
  sklearn: "scikit-learn",
  Tailwind: "Tailwind CSS",
};
for (const name of "Python PyTorch NumPy Pandas sklearn PyG XGBoost DuckDB FastAPI Flask SQL Postgres TS JS React NextJS NodeJS Tailwind MongoDB PostGIS Supabase Docker AWS Git".split(
  " ",
)) {
  const img = new Image();
  img.src = "assets/stack/" + name + ".png";
  img.alt = img.title = labels[name] || name;
  $("#stack").append(img);
}
if (window.gsap) {
  const enter = (items, stagger = 0.045) =>
    gsap.fromTo(
      items,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.28, stagger, ease, clearProps: "transform,opacity" },
    );
  if (allowsMotion() && window.scrollY === 0) enter(".intro > *");
  const reveal = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      reveal.unobserve(target);
      if (!allowsMotion()) return;
      if (target.id === "stack") enter(target.children, 0.018);
      else enter(target);
    }),
  );
  document
    .querySelectorAll(".content h2,.awards a,#stack,.timeline article")
    .forEach((el) => reveal.observe(el));
}

let count = 0,
  sequence = "";
$("#coffee").onclick = () => {
  $("#coffee").textContent = "☕ × " + ++count;
};
const terminal = $("#terminal"),
  input = $("#terminal input"),
  output = $("#terminal pre");
document.addEventListener("keydown", (e) => {
  if (document.querySelector("dialog[open]") || e.ctrlKey || e.metaKey || e.altKey) return;
  sequence = (sequence + e.key).slice(-4);
  if (sequence === "sudo") {
    e.preventDefault();
    terminal.showModal();
    input.focus();
    sequence = "";
  }
});
input.onkeydown = (e) => {
  if (e.key !== "Enter") return;
  const cmd = input.value.trim().toLowerCase();
  input.value = "";
  if (cmd === "exit") return terminal.close();
  if (cmd === "clear") {
    output.textContent = "";
    return;
  }
  const commands = {
    help: "whoami · projects · contact · coffee · clear · exit",
    whoami: "Abubaker Kadli · AI/ML engineer · Bengaluru",
    contact: "abubakerkadli82@gmail.com",
    projects: projects.map((p) => p[0]).join(", "),
    coffee: count + " cups so far.",
  };
  output.textContent += "\n$ " + cmd + "\n" + (Object.hasOwn(commands, cmd) ? commands[cmd] : "Try help.");
  output.scrollTop = output.scrollHeight;
};
console.info("Welcome to the winter railway. Type sudo to open the terminal.");
