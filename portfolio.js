const $ = (selector) => document.querySelector(selector);
const root = document.documentElement;
const header = $("header");
const menu = $("#menu");
const theme = $("#theme");
const motion = $("#motion");

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const save = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Storage is optional in privacy mode. */
  }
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
const compact = matchMedia("(max-width: 1160px)");
const menuPanel = $("#navigation");
function toggleMenu(open, animate = false) {
  header.classList.toggle("menu-motion", animate);
  header.classList.toggle("open", open);
  menuPanel.inert = compact.matches && !open;
  menu.setAttribute("aria-expanded", open);
  if (open) $("#navigation a").focus({ preventScroll: true });
}
toggleMenu(false);
compact.addEventListener("change", () => toggleMenu(false));
document.addEventListener("focusin", (e) => {
  if (header.classList.contains("open") && !header.contains(e.target))
    toggleMenu(false, !e.target.matches(":focus-visible"));
});
menu.onclick = (e) => toggleMenu(!header.classList.contains("open"), e.detail > 0);
document.addEventListener("click", (e) => {
  if (header.classList.contains("open") && !menu.contains(e.target))
    toggleMenu(false, e.detail > 0);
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
const ctx = canvas?.getContext("2d");
const flakes = Array.from({ length: canvas ? 110 : 0 }, () => {
  const r = Math.random();
  return {
    x: Math.random(),
    y: Math.random(),
    speed: 0.013 + 0.034 * r,
    size: 1 + Math.floor(3 * r),
    alpha: 0.35 + r * 0.58,
  };
});
let manualPause = false;
let paused = reduced.matches,
  visible = false,
  raf,
  last = 0,
  t = 0;
try {
  manualPause = localStorage.snow === "off";
  paused ||= manualPause;
} catch {
  /* Storage is optional in privacy mode. */
}
function resize() {
  if (
    canvas.width === canvas.clientWidth &&
    canvas.height === canvas.clientHeight
  )
    return;
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  draw();
}
function draw() {
  const { width: w, height: h } = canvas;
  if (!ctx || !w || !h) return;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#fff";
  const count = Math.min(flakes.length, Math.ceil(w / 8));
  for (let i = 0; i < count; i++) {
    const { x, y, speed, size, alpha } = flakes[i];
    ctx.globalAlpha = alpha;
    const a = x * w + Math.sin(t * 0.001 + y * 9) * 13;
    const b = (y * h + t * speed) % h;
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
  root.classList.toggle("playing", !paused);
  root.classList.toggle("offscreen", !visible);
  motion.title = paused ? "Play animation" : "Pause animation";
  motion.setAttribute("aria-label", motion.title);
  motion
    .querySelector("path")
    .setAttribute(
      "d",
      paused ? "M5 3l12 7-12 7Z" : "M5 4h3v12H5zm7 0h3v12h-3z",
    );
  if (!paused && visible && !document.hidden)
    raf = requestAnimationFrame(animate);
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
if (canvas) {
  motion.onclick = () => {
    paused = !paused;
    manualPause = paused;
    save("snow", paused ? "off" : "on");
    syncMotion();
  };
  reduced.onchange = () => {
    paused = reduced.matches || manualPause;
    syncMotion();
  };
  syncMotion();
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener("visibilitychange", syncMotion);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe($("#home"));
}

const allowsMotion = () => !paused && !reduced.matches;
const ease = "power3.out";
$("#terminal").onclick = (e) => {
  const b = e.currentTarget.getBoundingClientRect();
  if (
    e.clientX < b.left ||
    e.clientX > b.right ||
    e.clientY < b.top ||
    e.clientY > b.bottom
  )
    e.currentTarget.close();
};
// The hero runs independently. Fetch the reveal library only as work comes into view.
if (canvas) {
  const prepare = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || !allowsMotion()) return;
    prepare.disconnect();
    const script = document.createElement("script");
    script.src = "/assets/vendor/gsap.min.js";
    script.onload = startReveals;
    document.head.append(script);
  });
  prepare.observe($("#work"));
}

function startReveals() {
  const enter = (items, stagger = 0.045) =>
    gsap.fromTo(
      items,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.28,
        stagger,
        ease,
        clearProps: "transform,opacity",
      },
    );

  const reveal = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (!isIntersecting) return;
      reveal.unobserve(target);
      if (!allowsMotion() || boundingClientRect.top < innerHeight * 0.6) return;
      if (target.id === "stack") enter(target.children, 0.035);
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
  if (
    e.target.matches("input,select,textarea") ||
    document.querySelector("dialog[open]") ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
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
    help: "whoami · sections · projects · contact · coffee · clear · exit",
    sections: Array.from(
      document.querySelectorAll("#navigation a"),
      (a, i) => String(i + 1).padStart(2, "0") + " / " + a.textContent,
    ).join("\n"),
    whoami: "Abubaker Kadli · AI/ML engineer · Bengaluru / Remote",
    contact: "abubakerkadli82@gmail.com",
    projects: "Browse all projects at /projects",
    coffee: count + " cups so far.",
  };
  output.textContent +=
    "\n$ " +
    cmd +
    "\n" +
    (Object.hasOwn(commands, cmd) ? commands[cmd] : "Try help.");
  output.scrollTop = output.scrollHeight;
};
console.info("Welcome to the winter railway. Type sudo to open the terminal.");

const filters = $("#filters");
if (filters) {
  const archive = $("#archive");
  const view = $("#view");
  const cards = [...archive.children];
  const fields = ["q", "category", "tool", "sort"];
  const field = (name) => filters.elements.namedItem(name);
  let list = false;
  function renderArchive(remember) {
    const query = field("q").value.trim().toLowerCase();
    const category = field("category").value;
    const tool = field("tool").value;
    const sort = field("sort").value;
    const rows = [...cards];
    if (sort === "new")
      rows.sort((a, b) => b.dataset.date.localeCompare(a.dataset.date));
    if (sort === "az")
      rows.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
    let count = 0;
    for (const row of rows) {
      const data = row.dataset;
      const corpus = [row.textContent, data.tech, data.tags]
        .join(" ")
        .toLowerCase();
      row.hidden =
        (category && !data.tags.split("|").includes(category)) ||
        (tool && !data.tech.split("|").includes(tool)) ||
        (field("live").checked && data.live !== "true") ||
        !query.split(/\s+/).every((term) => corpus.includes(term));
      if (!row.hidden) count++;
    }
    if (archive.dataset.order !== sort) {
      archive.replaceChildren(...rows);
      archive.dataset.order = sort;
    }
    archive.classList.toggle("list", list);
    view.setAttribute("aria-pressed", String(list));
    view.textContent = list ? "Grid view" : "List view";
    $("#empty").hidden = count > 0;
    filters.querySelector("output").textContent =
      count + " of " + cards.length + " projects";
    if (remember) {
      const params = new URLSearchParams(new FormData(filters));
      for (const name of fields) if (!params.get(name)) params.delete(name);
      if (list) params.set("view", "list");
      history.replaceState(
        null,
        "",
        location.pathname + (params.size ? "?" + params : ""),
      );
    }
  }
  const initial = new URLSearchParams(location.search);
  for (const name of fields)
    field(name).value = (initial.get(name) || "").slice(0, 90);
  field("live").checked = initial.get("live") === "yes";
  list = initial.get("view") === "list";
  filters.hidden = false;
  renderArchive(false);
  filters.oninput = () => renderArchive(true);
  filters.onsubmit = (event) => event.preventDefault();
  filters.onreset = (event) => {
    event.preventDefault();
    for (const name of fields) field(name).value = "";
    field("live").checked = false;
    list = false;
    renderArchive(true);
  };
  view.onclick = () => {
    list = !list;
    renderArchive(true);
  };
}
