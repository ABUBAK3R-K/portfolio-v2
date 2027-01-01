(() => {
  const dialog = document.querySelector("#palette"),
    open = document.querySelector("#jump");
  const input = dialog.querySelector("input"),
    list = dialog.querySelector("#matches");
  const themeButton = document.querySelector("#theme");
  const other = __COMMAND_TARGETS__;
  const commands = [
    ["Home", "/", "Page", "Abubaker Kadli"],
    ["Projects", "/projects", "Page", "archive work"],
    ["Playground", "/playground", "Page", "games arcade demos"],
    ["Research", "/research", "Page", "paper publication IJESTM"],
    ["Résumé", "/Abubaker_Kadli_Primary_Resume.pdf", "PDF", "cv"],
    ["Contact", "#contact", "Section", "email linkedin github"],
    [
      "Toggle day / night",
      () => themeButton.click(),
      "Action",
      "theme dark light",
    ],
    ["Experience", "/#experience", "Section", "education internship"],
    ["Trophy cabinet", "/#achievements", "Section", "awards hackathons"],
    ["Tech stack", "/#skills", "Section", "tools technologies"],
    ["About", "/#about", "Section", "bio"],
    ...other,
  ];
  if (document.querySelector("#motion"))
    commands.push([
      "Toggle animation",
      () => document.querySelector("#motion").click(),
      "Action",
      "snow play pause",
    ]);
  const norm = (s) =>
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f.]/g, "")
      .toLowerCase();
  let matches = [],
    index = 0;
  function select(n, scroll = true) {
    if (!matches.length) return;
    list.children[index]?.setAttribute("aria-selected", "false");
    index = (n + matches.length) % matches.length;
    const item = list.children[index];
    input.setAttribute("aria-activedescendant", item.id);
    item.setAttribute("aria-selected", "true");
    if (scroll) item.scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  function render() {
    const q = norm(input.value.trim());
    matches = commands.filter(([label, , group, keywords]) =>
      q
        .split(/\s+/)
        .every((part) =>
          norm([label, group, keywords].join(" ")).includes(part),
        ),
    );
    if (q)
      matches.sort(
        (a, b) =>
          Number(norm(b[0]).startsWith(q)) - Number(norm(a[0]).startsWith(q)),
      );
    list.replaceChildren(
      ...matches.map(([name, , group], i) => {
        const item = document.createElement("div"),
          hint = document.createElement("span");
        item.id = "match-" + i;
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", "false");
        hint.textContent = group;
        item.append(name, hint);
        item.onclick = () => run(i);
        return item;
      }),
    );
    list.scrollTop = 0;
    index = 0;
    input.removeAttribute("aria-activedescendant");
    dialog.querySelector("#no-match").hidden = !!matches.length;
    select(0, false);
  }
  function run(n) {
    if (!matches[n]) return;
    const target = matches[n][1];
    dialog.close();
    if (typeof target === "function") target();
    else location.assign(target);
  }
  function toggle() {
    if (dialog.open) return dialog.close();
    if (document.querySelector("dialog[open]")) return;
    if (
      document.querySelector("#menu").getAttribute("aria-expanded") === "true"
    )
      document.querySelector("#menu").click();
    input.value = "";
    dialog.showModal();
    input.focus();
    render();
  }
  open.hidden = false;
  if (/Mac|iPhone|iPad/.test(navigator.platform))
    open.querySelector("kbd").textContent = "⌘ K";
  open.onclick = toggle;
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  input.oninput = render;
  input.onkeydown = (e) => {
    if (e.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      select(index + (e.key === "ArrowUp" ? -1 : 1));
    }
    if (e.key === "Enter") {
      e.preventDefault();
      run(index);
    }
    if (e.key === "Escape") {
      e.preventDefault();
      dialog.close();
    }
  };
  document.addEventListener("keydown", (e) => {
    if (
      (e.ctrlKey || e.metaKey) &&
      !e.shiftKey &&
      !e.altKey &&
      e.key.toLowerCase() === "k"
    ) {
      e.preventDefault();
      if (!e.repeat) toggle();
    }
  });
})();
