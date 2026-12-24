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
    "Our team built a way to document 90 days of work with voice notes, selfies and location data in Kannada, Hindi and English. I worked on parallel verification checks and signed QR codes that reviewers can verify offline.",
    "NITK-Build-for-Billions",
  ],
  [
    "RingWatch",
    "graph",
    "Finding money laundering rings in transaction graphs.",
    "PyTorch Geometric · Louvain",
    "I used a graph neural network to flag suspicious transfers before grouping accounts with Louvain community detection. On simulated IBM AMLWorld data, the pipeline recovered 40 of 52 eligible rings, counting partial matches.",
    "Razorpay-Buildathon",
  ],
  [
    "Overtake",
    "flag",
    "An F1 simulator for comparing pit strategies.",
    "XGBoost · DuckDB",
    "My lap-time model reduced mean absolute error from 0.95 to 0.69 seconds on 14 held-out races, compared with a five-lap median baseline. I served the model through FastAPI.",
    "Overtake",
  ],
  [
    "CityGuide",
    "pin",
    "Local recommendations for visitors with little history.",
    "FastAPI · PostGIS",
    "I used distance, venue descriptions and visitor activity to recommend places. A GiST index supported radius queries. In the capstone benchmark, nearby searches took 48.6 ms at p95 and cached results took 14.2 ms.",
    "Capstone-Project",
  ],
  [
    "J.A.R.V.I.S.",
    "stack/NextJS",
    "Incident reports that link AI summaries to source logs.",
    "Next.js · TypeScript",
    "I built the evidence panel and redesigned the report so engineers could compare likely causes, affected services and log entries in one view. Our team finished in the top five of the NITS Hacks 9.0 software track.",
    "NITS-Hacks-9.0-Software-track",
  ],
  [
    "Gatekeeper",
    "stack/TS",
    "API permissions, quotas and cache control at the edge.",
    "Cloudflare Workers · D1",
    "I implemented token bucket rate limiting and versioned cache keys. I tested access controls, caching and quotas with 78 passing Vitest tests. The deployment is in progress.",
    "Gatekeeper",
  ],
  [
    "Persona Arena",
    "stack/Python",
    "Four rounds of AI debate with blind judging.",
    "Gemini · FastAPI",
    "I varied personas while holding model settings fixed, then scored arguments separately from how closely each agent stayed in character.",
    "PersonaArena",
  ],
  [
    "Samudra Sakshi",
    "stack/NumPy",
    "Matching simulated drift paths to vessel tracks.",
    "Python · Simulation",
    "I worked on drift simulation and vessel scoring. We withheld a match when no vessel crossed the search area and evaluated scoring weights on held-out synthetic data.",
    "",
    "https://fantastic-6.vercel.app/",
  ],
  [
    "ArenaX",
    "stack/NodeJS",
    "Live tournament scores across ten mini-games.",
    "Node.js · Socket.IO",
    "I built registration, game assignment and scoring APIs for 200+ participants and used Socket.IO to update the leaderboard after each match.",
    "Arena-eXperience",
    "https://arena-x-kappa.vercel.app/",
  ],
  [
    "8-0 CWC Draft XI",
    "flag",
    "A browser-based cricket draft.",
    "Web app",
    "Draft players by country and year, set a batting order, then simulate a tournament against historic World Cup teams.",
    "world-cup",
    "https://8-0-cwc.vercel.app/",
  ],
  [
    "TrackWise AI",
    "stack/NextJS",
    "Personal finance and automatic receipt scanning.",
    "NextAuth.js · Web app",
    "I built multi-account expense tracking with budget analytics, receipt scanning and automatic balance updates.",
    "",
    "https://trackwise-eight-sage.vercel.app/",
  ],
  [
    "Palk Watch",
    "pin",
    "Maritime alerts from real-time vessel positions.",
    "Go · Geospatial",
    "The system processes AIS messages and flags vessels that cross a zone boundary, report implausible positions or stop transmitting.",
    "https://github.com/AbdulWasih05/SOSC-Hackathon",
  ],
  [
    "AuraFit",
    "stack/Python",
    "Clothing recommendations and virtual try-on.",
    "MediaPipe · CLIP",
    "I combined garment classification, background removal and pose estimation to position clothing on a person using 33 body landmarks.",
    "",
  ],
  [
    "AQI Forecasting System",
    "stack/Python",
    "Forecasting air quality.",
    "Machine learning",
    "I combined air quality and weather data to forecast AQI 24–48 hours ahead in a Flask app.",
    "AQI-Forecasting-",
  ],
];
const detail = $("#detail");
function projectRow([name, icon, summary, tech, body, repo, live]) {
  const row = document.createElement("button");
  row.className = "project";
  row.setAttribute("aria-haspopup", "dialog");
  row.innerHTML =
    '<img alt="" src="assets/' +
    icon +
    '.png"><span><b>' +
    name +
    '</b><span class="desc">' +
    summary +
    '</span></span><span class="tag">' +
    tech +
    '</span><span class="arrow" aria-hidden="true">↗</span>';
  row.onclick = () => {
    const url = repo.startsWith("https:") ? repo : user + repo;
    const code = repo ? '<a class="button solid" href="' + url + '">View code ↗</a>' : "";
    $("#description").innerHTML =
      "<small>" +
      tech +
      '</small><h2 id="project-name">' +
      name +
      "</h2><p>" +
      body +
      '</p><div class="buttons">' +
      code +
      (live ? '<a class="button" href="' + live + '">Live site ↗</a>' : "") +
      "</div>";
    detail.showModal();
  };
  return row;
}
const extra = document.createElement("div");
extra.hidden = true;
extra.id = "extra";
projects.forEach((p, i) => (i < 4 ? $("#projects") : extra).append(projectRow(p)));
$("#projects").append(extra);
$("#more").onclick = () => {
  extra.hidden = !extra.hidden;
  $("#more").textContent = extra.hidden ? "More projects +" : "Fewer projects −";
  $("#more").setAttribute("aria-expanded", !extra.hidden);
  if (!extra.hidden) extra.firstChild.focus({ preventScroll: true });
};
document.querySelectorAll("dialog").forEach(
  (el) =>
    (el.onclick = (e) => {
      const b = el.getBoundingClientRect();
      if (
        e.target === el &&
        (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      )
        el.close();
    }),
);
for (const name of "Python PyTorch NumPy FastAPI Postgres Docker TS React NextJS NodeJS AWS Git".split(" ")) {
  const img = new Image();
  img.src = "assets/stack/" + name + ".png";
  img.alt = img.title =
    { TS: "TypeScript", Postgres: "PostgreSQL", NodeJS: "Node.js", NextJS: "Next.js" }[name] || name;
  $("#stack").append(img);
}
const reveal = new IntersectionObserver((entries) =>
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    reveal.unobserve(target);
    if (!paused && !reduced.matches)
      target.animate(
        [
          { opacity: 0.25, transform: "translateY(12px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 275, easing: "cubic-bezier(.2,.74,.24,1)" },
      );
  }),
);
document.querySelectorAll(".content section").forEach((el) => reveal.observe(el));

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
