(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const link = (href, text, cls) => {
    const a = el("a", cls, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  };

  // Profil
  const gh = "https://github.com/" + PROFILE.github;
  document.title = PROFILE.name + " — Portfolyo";
  $("name").textContent = PROFILE.name;
  $("title").textContent = PROFILE.title;
  $("about").textContent = PROFILE.about;
  $("avatar").src = gh + ".png?size=192";
  $("footer-name").textContent = PROFILE.name;
  $("year").textContent = new Date().getFullYear();

  const links = $("links");
  links.append(link(gh, "GitHub", "btn"));
  if (PROFILE.linkedin) links.append(link(PROFILE.linkedin, "LinkedIn", "btn"));
  if (PROFILE.email) {
    const m = el("a", "btn", "E-posta");
    m.href = "mailto:" + PROFILE.email;
    links.append(m);
  }

  PROFILE.skills.forEach((s) => $("skills").append(el("li", "chip", s)));

  (PROFILE.education || []).forEach((e) => {
    const li = el("li");
    li.append(el("strong", "", e.school));
    if (e.field) li.append(el("span", "", e.field));
    $("education").append(li);
  });

  // Öne çıkan projeler
  const card = (p) => {
    const c = el("article", "card");
    if (p.image) {
      const img = el("img", "thumb");
      img.src = p.image;
      img.alt = p.title;
      img.loading = "lazy";
      img.onerror = () => img.remove();
      c.append(img);
    }
    const body = el("div", "card-body");
    body.append(el("h3", "", p.title));
    if (p.description) body.append(el("p", "", p.description));
    if (p.tags && p.tags.length) {
      const t = el("ul", "chips small");
      p.tags.forEach((x) => t.append(el("li", "chip", x)));
      body.append(t);
    }
    const actions = el("div", "actions");
    actions.append(link(gh + "/" + p.repo, "Kodu gör", "btn"));
    if (p.demo) actions.append(link(p.demo, p.demoLabel || "Canlı demo", "btn primary"));
    body.append(actions);
    c.append(body);
    return c;
  };

  PROJECTS.forEach((p) => $("projects").append(card(p)));

  // Diğer herkese açık repolar (GitHub API'den otomatik)
  const known = new Set(PROJECTS.map((p) => p.repo.toLowerCase()));
  known.add((PROFILE.github + ".github.io").toLowerCase());

  fetch("https://api.github.com/users/" + PROFILE.github + "/repos?per_page=100&sort=updated")
    .then((r) => (r.ok ? r.json() : []))
    .then((repos) => {
      const rest = repos.filter((r) => !r.fork && !known.has(r.name.toLowerCase()));
      if (!rest.length) return;
      rest.forEach((r) =>
        $("other").append(
          card({
            repo: r.name,
            title: r.name.replace(/[-_]/g, " "),
            description: r.description || "",
            tags: r.language ? [r.language] : [],
            demo: r.homepage || "",
          })
        )
      );
      $("other-section").hidden = false;
    })
    .catch(() => {});
})();
