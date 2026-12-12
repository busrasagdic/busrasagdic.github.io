(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const ext = (a) => { a.target = "_blank"; a.rel = "noopener"; return a; };
  const pad = (n) => String(n).padStart(2, "0");
  const gh = "https://github.com/" + PROFILE.github;
  const year = new Date().getFullYear();

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
  };
  const iconLink = (href, key, label) => {
    const a = el("a", "icon-btn");
    a.href = href;
    a.setAttribute("aria-label", label);
    a.innerHTML = ICONS[key];
    return href.startsWith("mailto:") ? a : ext(a);
  };

  // ---------- Giriş ----------
  $("title").textContent = PROFILE.title;
  $("tagline").textContent = PROFILE.tagline || PROFILE.about;
  $("year-top").textContent = year;
  $("year").textContent = year;
  $("footer-name").textContent = PROFILE.name;

  // İsim: harf harf beliren animasyon; soyadın ortası italik (editoryal görünüm).
  const [first, ...restName] = PROFILE.name.split(" ");
  const last = restName.join(" ");
  const nameEl = $("name");
  nameEl.textContent = ""; // HTML'deki statik isim (SEO için) animasyonlu sürümle değiştirilir
  nameEl.setAttribute("aria-label", PROFILE.name);
  let delay = 0;
  const addChars = (text, parent) => {
    [...text].forEach((c) => {
      const s = el("span", "ch", c === " " ? " " : c);
      s.style.animationDelay = (delay += 45) + "ms";
      parent.append(s);
    });
  };
  addChars(first + " ", nameEl);
  if (last) {
    const mid = Math.max(1, Math.floor(last.length / 3));
    addChars(last.slice(0, mid), nameEl);
    const em = el("em");
    addChars(last.slice(mid, mid * 2 + 1), em);
    nameEl.append(em);
    addChars(last.slice(mid * 2 + 1), nameEl);
  }

  const links = $("links");
  links.append(iconLink(gh, "github", "GitHub"));
  if (PROFILE.linkedin) links.append(iconLink(PROFILE.linkedin, "linkedin", "LinkedIn"));
  if (PROFILE.email) links.append(iconLink("mailto:" + PROFILE.email, "mail", "E-posta"));

  // Izgaradaki "+" süsleri
  const grid = document.querySelector(".grid-bg");
  [[12, 22], [30, 70], [55, 18], [78, 64], [88, 30], [20, 84], [64, 86], [45, 52]].forEach(([x, y]) => {
    const p = el("span", "plus");
    p.style.left = x + "%";
    p.style.top = y + "%";
    grid.append(p);
  });

  // ---------- Öne çıkan projeler ----------
  const projectCard = (p, i) => {
    const art = el("article", "project reveal");

    const detailHref = p.detail ? "proje.html?id=" + encodeURIComponent(p.id) : "";
    const media = el("a", "project-media");
    media.href = detailHref || p.demo || gh + "/" + p.repo;
    if (!detailHref) ext(media);
    media.setAttribute("aria-label", p.title);
    if (p.image) {
      const img = el("img");
      img.src = p.image;
      img.alt = p.title + " ekran görüntüsü";
      img.loading = "lazy";
      if (p.imageFit === "contain") img.classList.add("contain");
      img.onerror = () => { img.remove(); media.append(el("span", "no-img", p.title)); };
      media.append(img);
    } else {
      media.append(el("span", "no-img", p.title));
    }
    media.append(el("span", "project-index mono", pad(i + 1) + " / " + pad(PROJECTS.length)));
    art.append(media);

    if (p.program) art.append(el("p", "mono project-program", p.program));
    const head = el("div", "project-title");
    const h3 = el("h3", "", p.title);
    if (p.subtitle) h3.append(el("em", "", p.subtitle));
    head.append(h3, el("span", "mono muted", p.year || ""));
    art.append(head);

    // Türkçe kategoriler Türkçe kuralla, teknoloji adları İngilizce kuralla büyük harfe çevrilir
    // (yoksa "Vite" → "VİTE" olur).
    const tags = [
      ...(p.categories || []).map((t) => t.toLocaleUpperCase("tr")),
      ...(p.tags || []).map((t) => t.toLocaleUpperCase("en")),
    ];
    if (tags.length) art.append(el("p", "mono no-tt project-tags", tags.join(" / ")));
    if (p.description) art.append(el("p", "project-desc", p.description));

    const lk = el("div", "project-links mono");
    if (detailHref) { const dt = el("a", "", "Projeyi incele →"); dt.href = detailHref; lk.append(dt); }
    if (p.repo && p.repo !== PROFILE.github + ".github.io") { const code = el("a", "", "Kodu gör ↗"); code.href = gh + "/" + p.repo; lk.append(ext(code)); }
    if (p.demo) { const d = el("a", "", (p.demoLabel || "Canlı demo") + " ↗"); d.href = p.demo; lk.append(ext(d)); }
    art.append(lk);
    return art;
  };
  PROJECTS.forEach((p, i) => $("projects").append(projectCard(p, i)));

  // ---------- Diğer projeler (GitHub API'den otomatik) ----------
  const known = new Set(PROJECTS.filter((p) => p.repo).map((p) => p.repo.toLowerCase()));
  known.add((PROFILE.github + ".github.io").toLowerCase());
  let total = PROJECTS.length;
  const updateCount = () => ($("project-count").textContent = pad(total) + " proje");
  updateCount();

  fetch("https://api.github.com/users/" + PROFILE.github + "/repos?per_page=100&sort=updated")
    .then((r) => (r.ok ? r.json() : []))
    .then((repos) => {
      const rest = repos.filter((r) => !r.fork && !known.has(r.name.toLowerCase()));
      if (!rest.length) return;
      rest.forEach((r, i) => {
        const li = el("li", "reveal");
        const a = el("a");
        a.href = r.homepage || r.html_url;
        ext(a);
        a.append(
          el("span", "mono muted", pad(i + 1)),
          el("span", "t", r.name.replace(/[-_]/g, " ")),
          el("span", "d", r.description || r.language || ""),
          el("span", "mono muted y", new Date(r.created_at).getFullYear()),
          el("span", "", "↗")
        );
        li.append(a);
        $("other").append(li);
        observe(li);
      });
      total += rest.length;
      updateCount();
      $("diger").hidden = false;
    })
    .catch(() => {});

  // ---------- Hakkımda ----------
  $("about").textContent = PROFILE.about;
  (PROFILE.skillGroups || []).forEach((g) => {
    const box = el("div", "skill-group reveal");
    const words = g.title.split(" ");
    const h = el("h3");
    h.append(words[0] + " ");
    h.append(el("em", "", words.slice(1).join(" ")));
    box.append(h);
    if (g.lead) box.append(el("p", "", g.lead));
    const ul = el("ul", "tags");
    ul.lang = g.lang || "tr"; // büyük harf dönüşümü için (i → I / İ)
    g.items.forEach((s) => ul.append(el("li", "", s)));
    box.append(ul);
    $("skills").append(box);
  });
  (PROFILE.education || []).forEach((e) => {
    const li = el("li", "reveal");
    li.append(el("strong", "", e.school), el("span", "", e.field || ""));
    $("education").append(li);
  });

  // ---------- İletişim ----------
  const mail = $("cta-mail");
  if (PROFILE.email) mail.href = "mailto:" + PROFILE.email;
  else { mail.href = gh; ext(mail); mail.firstChild.textContent = "GitHub'da bul "; }
  const fl = $("footer-links");
  const f1 = el("a", "mono", "GitHub"); f1.href = gh; fl.append(ext(f1));
  if (PROFILE.linkedin) { const f2 = el("a", "mono", "LinkedIn"); f2.href = PROFILE.linkedin; fl.append(ext(f2)); }
  if (PROFILE.email) { const f3 = el("a", "mono", "E-posta"); f3.href = "mailto:" + PROFILE.email; fl.append(f3); }

  // ---------- Kaydırınca belirme ----------
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px -10% 0px" })
    : null;
  function observe(n) { io ? io.observe(n) : n.classList.add("in"); }
  document.querySelectorAll(".reveal").forEach(observe);
})();
