(() => {
  const id = "G-FB43TZD3RC";
  const key = "portfolio-analytics";
  const panel = document.querySelector("#consent");
  const settings = document.querySelector("#privacy");
  const decline = document.querySelector("#decline");
  const production = location.hostname === "abubak3r.dev";
  let enabled = false;
  let loaded = false;
  let choice;
  try {
    choice = localStorage.getItem(key);
  } catch {
    // A visitor can still make a choice for this page.
  }

  function gtag() {
    window.dataLayer.push(arguments);
  }
  function enable() {
    if (!production || enabled) return;
    window["ga-disable-" + id] = false;
    enabled = true;
    if (loaded) {
      gtag("consent", "update", { analytics_storage: "granted" });
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : ""
    });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(tag);
  }

  function choose(allow) {
    const restore = panel.dataset.reopened === "yes";
    panel.hidden = true;
    if (restore) settings.focus({ preventScroll: true });
    try {
      localStorage.setItem(key, allow ? "yes" : "no");
    } catch {
      // Storage may be blocked.
    }
    if (allow) return enable();
    if (!enabled) return;
    enabled = false;
    window["ga-disable-" + id] = true;
    gtag("consent", "update", { analytics_storage: "denied" });
    for (const cookie of ["_ga", "_ga_" + id.slice(2)]) {
      document.cookie = cookie + "=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie = cookie + "=; Max-Age=0; Path=/; Domain=abubak3r.dev; SameSite=Lax";
    }
  }

  settings.hidden = false;
  settings.onclick = () => {
    panel.dataset.reopened = "yes";
    panel.hidden = false;
    decline.focus({ preventScroll: true });
  };
  decline.onclick = () => choose(false);
  document.querySelector("#allow").onclick = () => choose(true);
  if (choice === "yes") enable();
  else if (choice !== "no") panel.hidden = false;

  document.addEventListener("click", (event) => {
    if (!enabled) return;
    const link = event.target.closest("a");
    if (!link) return;
    if (link.matches(".project") && event.defaultPrevented) {
      gtag("event", "project_open", { project_name: link.querySelector("b").textContent });
    } else if (link.matches(".project-actions a")) {
      gtag("event", "project_link", {
        project_name: document.querySelector("#project-name").textContent,
        action: link.textContent.replace("↗", "").trim()
      });
    } else if (link.protocol === "mailto:") {
      gtag("event", "contact_click");
    } else if (link.pathname.endsWith("_Resume.pdf")) {
      gtag("event", "resume_open", { placement: link.closest("header") ? "header" : "footer" });
    }
  });
})();
