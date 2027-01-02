import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  cpSync,
  existsSync,
} from "node:fs";
import assert from "node:assert/strict";
import { demos, playground, missing } from "./play.mjs";
import { snowTown } from "./arcade.mjs";
const read = (f) => readFileSync(f, "utf8");
const { projects, tools, featured } = JSON.parse(read("site/projects.json"));
const layout = read("site/layout.html");
const origin = "https://abubak3r.dev";
const bySlug = new Map(projects.map((p) => [p.slug, p]));
const feature = featured.map((k) => bySlug.get(k));
const order = [...feature, ...projects.filter((p) => !feature.includes(p))];
const paper =
  "https://github.com/ABUBAK3R-K/Capstone-Project/blob/main/website/CityGuide-Research-Paper.pdf";
const root = "dist";
mkdirSync("dist/projects", { recursive: true });
writeFileSync(root + "/arcade.svg", snowTown());
writeFileSync(root + "/lost.svg", snowTown(true));
const targets = [
  ...Array.from(demos, ([slug, label]) => [
    label,
    "/playground#" + slug,
    "Experiment",
    bySlug.get(slug).name,
  ]),
  ...projects.map((p) => [
    p.name,
    urlForProject(p),
    "Project",
    p.tech.join(" ") + " " + p.tags.join(" "),
  ]),
];
writeFileSync(
  root + "/palette.js",
  read("site/palette.js").replace("__COMMAND_TARGETS__", () =>
    JSON.stringify(targets),
  ),
);
for (const item of [
  "assets",
  "analytics.js",
  "portfolio.js",
  "demos.js",
  "robots.txt",
  "favicon.ico",
  "favicon.png",
  "Abubaker_Kadli_Primary_Resume.pdf",
])
  cpSync(item, root + "/" + item, { recursive: true });
const styles = ["style.css", "pages.css", "winter.css"].map(read).join("\n");
writeFileSync(root + "/style.css", styles.replace(/\s*\r?\n\s*/g, " "));
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
function urlForProject(p) {
  return "/projects/" + p.slug;
}
const url = urlForProject;
const pathTo = (t) => "/projects?tool=" + encodeURIComponent(t);
const labels = (arr) =>
  arr.map((t) => `<a class="chip" href="${pathTo(t)}">${t === "Go" ? "Go (Golang)" : esc(t)}</a>`).join("");
const ext = (u, label, solid = false) =>
  `<a class="button${solid ? " solid" : ""}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const pages = new Map();
const options = (xs) =>
  Array.from(new Set(xs))
    .sort()
    .map((x) => `<option>${esc(x)}</option>`)
    .join("");
function card(p, index, group) {
  const screenshot = { shippd: "shippd-pink", "world-cup-draft-xi": "8-0-cwc" }[
    p.slug
  ];
  const file = "/assets/" + (screenshot || "covers/" + p.slug);
  return `<a class="project tile" href="${url(p)}" data-name="${esc(p.name)}" data-tags="${p.tags.join("|")}" data-tech="${p.tech.join("|")}" data-date="${p.date}" data-live="${Boolean(p.live)}">
 <div class="scene"><img ${group === order && index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} width="800" height="420" alt="" src="${file}.webp" srcset="${file}-sm.webp 400w, ${file}.webp 800w" sizes="(max-width: 680px) 94vw, (max-width: 1024px) 48vw, 370px"><span>${p.tags[0]}</span>${p.live ? '<span class="online">Live</span>' : ""}</div>
 <div class="tile-body"><b>${esc(p.name)}</b><p>${esc(p.summary)}</p>
 <div class="caption">${p.stack}</div><div class="result">${esc(p.metric)} <span aria-hidden="true">↗</span></div></div></a>`;
}
function render(
  path,
  body,
  { title, desc, art, kind = "WebPage", crumb, extra = {} } = {},
) {
  const home = path === "/";
  let page = layout;
  if (home) {
    page = page.replace('    <script defer src="/portfolio.js">', `    <script>
      const sky = document.createElement("link");
      sky.rel = "preload";
      sky.as = "image";
      sky.fetchPriority = "high";
      sky.href = document.documentElement.dataset.theme === "night" ? "/assets/night.webp" : "/assets/day.webp";
      document.head.append(sky);
    </script>
    <script defer src="/assets/vendor/gsap.min.js"></script>
    <script defer src="/portfolio.js">`);
  }
  if (!home) {
    const full = title + " | Abubaker Kadli";
    const image = origin + "/assets/covers/" + art + "-share.png";
    const crumbs = [
      ["Home", "/"],
      ...(crumb ? [["Projects", "/projects"]] : []),
      [crumb || title, path],
    ];
    const graph = [
      {
        "@type": kind,
        name: title,
        url: origin + path,
        description: desc,
        image,
        author: {
          "@type": "Person",
          name: "Abubaker Kadli",
          url: origin + "/",
        },
        ...extra,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, u], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: origin + u,
        })),
      },
    ];
    page = page.replace(
      /<title>[\s\S]*?<link rel="icon"/,
      `<title>${esc(full)}</title>
    <meta name="description" content="${esc(desc)}">
    <link rel="canonical" href="${origin + path}">
    <meta property="og:type" content="${crumb ? "article" : "website"}">
    <meta property="og:site_name" content="Abubaker Kadli">
    <meta property="og:url" content="${origin + path}">
    <meta name="twitter:card" content="summary_large_image">
    ${["og", "twitter"]
      .map((key) =>
        Object.entries({
          title: full,
          description: desc,
          image,
          "image:alt": full,
        })
          .map(
            ([n, v]) =>
              `<meta ${key === "og" ? "property" : "name"}="${key}:${n}" content="${esc(v)}">`,
          )
          .join("\n"),
      )
      .join("\n")}
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>
    <script defer src="/analytics.js"></script>
    <link rel="icon"`,
    );
    body = `<main class="wrap inner" id="main"><nav class="crumb" aria-label="Breadcrumb">${crumbs.map(([n, u], i) => (i === crumbs.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${u}">${n}</a> / `)).join("")}</nav>${body}</main>`;
  }
  page = page
    .replace("{{main}}", () => body)
    .replace(
      '<a href="' + path + '">',
      '<a aria-current="page" href="' + path + '">',
    );
  assert(!page.includes("{{") && !page.includes("undefined"), path);
  pages.set(path, page);
}
const stats = [
  ["award1", "3", "Hackathon placements"],
  ["monitor", projects.length, "Projects"],
  ["pin", "1", "Accepted paper"],
  ["helmet", "8.5", "CGPA / 10"],
]
  .map(
    ([icon, n, caption]) =>
      `<div><img src="/assets/${icon}.png" width="38" height="38" alt=""><strong>${n}</strong><span>${caption}</span></div>`,
  )
  .join("");
const groups = [...new Set(tools.map((t) => t.group))]
  .map(
    (group) =>
      `<div class="skillrow"><h3>${group}</h3><div>${tools
        .filter((t) => t.group === group)
        .map(
          (t) =>
            `<a href="${pathTo(t.name)}"><img loading="lazy" width="48" height="48" alt="" src="/assets/stack/${t.file}">${t.name}</a>`,
        )
        .join("")}</div></div>`,
  )
  .join("");
render(
  "/",
  read("site/home.html")
    .replace("{{stats}}", `<div class="stats">${stats}</div>`)
    .replace("{{tools}}", `<div id="stack">${groups}</div>`)
    .replace(
      "{{featured}}",
      `<div class="tiles featured">${feature.map(card).join("")}</div>`,
    ),
);
render(
  "/projects",
  `<div class="archive-head"><div><small>Software · Research · Games</small><h1>Project <em>archive</em></h1><p>${projects.length} builds, from financial graphs to cricket drafts.</p></div><img src="/assets/train.png" width="240" height="22" alt=""></div>
 <form id="filters">
 <label>Search<input name="q" type="search" placeholder="Name, topic or tool" maxlength="90"></label>
 <label>Category<select name="category"><option value="">All categories</option>${options(projects.flatMap((p) => p.tags))}</select></label>
 <label>Technology<select name="tool"><option value="">All tools</option>${options(projects.flatMap((p) => p.tech))}</select></label>
 <label>Order<select name="sort"><option value="">Featured first</option><option value="new">Newest first</option><option value="az">Name A–Z</option></select></label>
 <div class="toolbar"><output aria-live="polite"></output><label><input type="checkbox" name="live" value="yes"> Live demos</label><button type="reset">Reset</button><button type="button" id="view" aria-pressed="false">List view</button></div></form>
 <p id="empty" hidden>No matching projects. Try a different tool or reset the filters.</p>
 <div class="tiles" id="archive" data-order="">${order.map(card).join("")}</div>`,
  {
    title: "Projects",
    desc: "Explore 18 projects by Abubaker Kadli across machine learning, backend engineering, full-stack apps and games.",
    art: "projects",
    kind: "CollectionPage",
  },
);

const diagram = (steps) =>
  `<ol class="pipeline">${steps.map((step, i) => `<li><small>0${i + 1}</small>${esc(step)}</li>`).join("")}</ol>`;
const section = (heading, content, id = "") =>
  `<section class="chapter" ${id ? 'id="' + id + '"' : ""}><h2>${esc(heading)}</h2><div>${content}</div></section>`;
const paras = (items) => items.map((s) => `<p>${esc(s)}</p>`).join("");
for (const p of projects) {
  const related = projects
    .filter((q) => q !== p)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 2);
  function score(q) {
    return (
      q.tags.filter((t) => p.tags.includes(t)).length * 3 +
      q.tech.filter((t) => p.tech.includes(t)).length
    );
  }
  const date = p.date
    ? new Date(p.date).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "";
  const actions = [
    demos.has(p.slug)
      ? `<a class="button solid" href="/playground#${p.slug}">Try the demo →</a>`
      : "",
    p.repo ? ext(p.repo, "Repository", !demos.has(p.slug)) : "",
    p.live ? ext(p.live, "Live demo", !p.repo) : "",
    p.icon === "pin" ? '<a class="button" href="/research">Research →</a>' : "",
  ].join("");
  const award = p.secondary
    ? section(
        "Two builds, one problem",
        `<p>At NITK Surathkal, our AWS version took first place in the main track at Build for Billions among about 50 finalist teams. We used Lambda, DynamoDB and Rekognition for the check-in workflow.</p><p>For the Agent37 Challenge at IIT Guwahati, we rebuilt the workflow with the sponsors’ tools. ElevenLabs handled voice replies and Agent37 summarized cases for officers. That version placed third.</p>${ext(p.secondary, "IIT Guwahati repository")}`,
        "hackyard",
      )
    : "";
  const screen = { shippd: "shippd-pink", cricket: "8-0-cwc" }[p.icon];
  const cover = screen || "covers/" + p.slug;
  const body = `<article>
 <div class="case-head">
  <div><small>${esc(p.role)}</small><h1>${esc(p.name)}</h1>
  <p class="lede">${esc(p.intro)}</p><div class="case-actions">${actions}</div></div>
  <figure><img src="/assets/${cover}.webp" fetchpriority="high" srcset="/assets/${cover}-sm.webp 400w, /assets/${cover}.webp 800w" sizes="(max-width: 880px) 90vw, 520px" alt="${screen ? esc(p.name) + " game screen" : ""}" width="800" height="${screen ? 488 : 420}">
  <figcaption>${esc(p.metric)}${date ? `<time datetime="${p.date}">${p.repo ? "Repo · " : ""}${date}</time>` : ""}</figcaption></figure>
 </div>
 <div class="chips">${labels(p.tech)}</div>
 <div class="flow"><small>How it works</small>${diagram(p.flow)}</div>
 ${section(p.question, paras([p.decision]))}
 ${section("Implementation", paras(p.notes))}
 ${award}
 ${section("What to take away", paras([p.lesson]))}
 </article>
 <div class="spread next"><h2>Related <em>work</em></h2><a href="/projects">All projects →</a></div>
 <div class="tiles featured">${related.map(card).join("")}</div>`;
  render(url(p), body, {
    title: p.name + " — " + p.stack,
    crumb: p.name,
    desc:
      p.name +
      " by Abubaker Kadli. " +
      p.summary +
      " " +
      p.stack +
      ". " +
      p.question,
    art: p.slug,
    kind: "TechArticle",
    extra: { headline: p.name + " — " + p.summary, keywords: p.tech },
  });
}
const paperTitle =
  "Geo-Adaptive Cold-Start POI Recommendation and Crowdsourced Civic Triage on Zero-Cost Cloud Infrastructure";
render(
  "/research",
  `<article>
 <small>CityGuide · Capstone research</small><h1 class="paper-title">${paperTitle}</h1>
 <p class="lede">How do you recommend a place in Bhatkal before anyone has rated it?</p>
 <p class="authors">Abubaker Kadli · Abdul Barr · Mohammed Enad · Abul Hasan Tawwab · Prof. Sayed Nooreain</p>
 <p>International Journal of Engineering, Science, Technology and Management (IJESTM) · <strong>Accepted, awaiting publication</strong></p>
 <div class="case-actions">${ext(paper, "Read the paper", true)}<a class="button" href="/projects/cityguide">CityGuide project →</a></div>
 ${section("The question", "<p>A place with no visits has no interaction history for a collaborative model to learn from. In a small city, that can leave useful local businesses out of the results. My work focused on ranking places from the first query and measuring when historical signals help.</p>")}
 ${diagram(["Place descriptions", "Distance weighting", "Interaction history", "Top 10 results"])}
 ${section("Method", "<p>TF-IDF turns place categories and descriptions into vectors. Geographic proximity helps favor reachable options. With enough interactions, the hybrid system blends those scores with patterns learned from views, saves and visits.</p><p>The civic reporting workflow lets residents attach a photo and location to a report. The ranking experiment below evaluates recommendations only.</p>")}
 ${section("Results", '<p>In a simulation with 80 users and 300 places, the fraction of relevant items in the first ten results increased by 74% relative to the baseline.</p><figure class="chart"><figcaption>Precision@10 · Higher is better</figcaption>Content and distance · 0.0297<div><i style="width:57.56%"></i></div>Hybrid · 0.0516<div><i style="width:100%"></i></div></figure><p>The absolute gain was 0.0219. These are offline results. A live study with residents and visitors would be needed to evaluate real-world usefulness.</p>')}
 </article>`,
  {
    title: "CityGuide research",
    desc: "Abubaker Kadli’s first-author capstone study on cold-start recommendations in Bhatkal, accepted by IJESTM. Read the paper, methods and simulation results.",
    art: "research",
    kind: "ScholarlyArticle",
    extra: {
      headline: paperTitle,
      author: [
        "Abubaker Kadli",
        "Abdul Barr",
        "Mohammed Enad",
        "Abul Hasan Tawwab",
        "Sayed Nooreain",
      ].map((name) => ({ "@type": "Person", name })),
    },
  },
);
render("/playground", playground(bySlug), {
  title: "Playground",
  desc: "Play SHIPPD and World Cup Draft XI, then try Abubaker Kadli’s interactive race strategy, graph, recommendation and rate limiting demos.",
  art: "playground",
  kind: "CollectionPage",
});
const errorPage = layout
  .replace(
    /<title>[\s\S]*?<link rel="icon"/,
    '<title>404 · Wrong stop | Abubaker Kadli</title><meta name="robots" content="noindex"><script defer src="/analytics.js"></script><link rel="icon"',
  )
  .replace("{{main}}", missing);
writeFileSync(root + "/404.html", errorPage);
assert.equal(pages.size, projects.length + 4);
assert.equal(feature.length, 4);
for (const slug of demos.keys()) {
  assert(
    pages.get("/projects/" + slug)?.includes('href="/playground#' + slug + '"'),
    slug,
  );
  assert(pages.get("/playground").includes('id="panel-' + slug + '"'), slug);
}
for (const t of tools)
  assert(
    projects.some((p) => p.tech.includes(t.name)),
    t.name,
  );
for (const [path, html] of [...pages, ["/404", errorPage]]) {
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, path + " has duplicate IDs");
  for (const [, id] of html.matchAll(
    /(?:aria-controls|href="#)(?:=")?([^"]+)"/g,
  ))
    assert(ids.includes(id), path + " missing " + id);
  for (const [, v] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const u = new URL(v, origin);
    assert(pages.has(u.pathname) || existsSync(root + u.pathname), v);
    if (u.hash)
      assert(pages.get(u.pathname).includes('id="' + u.hash.slice(1) + '"'), v);
  }
  for (const [, list] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const candidate of list.split(",")) {
      const [file] = candidate.trim().split(/\s+/);
      assert(existsSync(root + file), path + " missing responsive image " + file);
    }
  }
  for (const [, j] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]+?)<\/script>/g,
  ))
    JSON.parse(j);
  if (path === "/404") {
    assert(html.includes('name="robots" content="noindex"'));
    continue;
  }
  assert(html.includes('rel="canonical" href="' + origin + path + '"'));
  writeFileSync(root + (path === "/" ? "/index" : path) + ".html", html);
}
writeFileSync(
  root + "/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...pages.keys()].map((path) => `  <url><loc>${origin + path}</loc></url>`).join("\n")}
</urlset>\n`,
);
console.log(
  "Validated",
  pages.size,
  "static pages and",
  tools.length,
  "skill links.",
);
