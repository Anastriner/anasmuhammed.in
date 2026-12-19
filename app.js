(() => {
  const C = window.SITE;
  const video = document.getElementById("film");
  const overlays = document.getElementById("overlays");
  const nav = document.getElementById("nav");
  const scroller = document.getElementById("scroller");
  const fill = document.getElementById("progress-fill");
  const hint = document.getElementById("hint");
  const loader = document.getElementById("loader");
  const loaderFill = document.getElementById("loader-fill");

  const isMobile = matchMedia("(max-width: 760px)").matches;
  const src = isMobile ? C.film.mobile : C.film.desktop;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---- build panels from config (replaces the static copy in index.html, see build.mjs) ----
  overlays.textContent = "";
  C.sections.forEach(s => {
    const el = document.createElement("section");
    el.className = `panel ${s.side} ${s.id}`;
    el.id = s.id;
    const h = s.id === "intro" ? "h1" : "h2";
    let html = `<div class="kicker">${esc(s.kicker)}</div><${h}>${esc(s.title)}</${h}>`;
    if (s.body) html += `<p>${esc(s.body)}</p>`;
    if (s.stats) html += `<div class="stats">${s.stats.map(x => `<div class="stat"><b>${esc(x.value)}</b><span>${esc(x.label)}</span></div>`).join("")}</div>`;
    if (s.items) html += `<ul class="list">${s.items.map(x => x.url
      ? `<li><a href="${esc(x.url)}" target="_blank" rel="noopener"><strong>${esc(x.name)}</strong><small>${esc(x.note)}</small></a></li>`
      : `<li><div><strong>${esc(x.name)}</strong><small>${esc(x.note)}</small></div></li>`).join("")}</ul>`;
    if (s.skills) html += `<div class="chips">${s.skills.map(k => `<span>${esc(k)}</span>`).join("")}</div>`;
    if (s.links) html += `<div class="links">${s.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>`;
    el.innerHTML = html;
    overlays.appendChild(el);
    s.el = el;
    if (s.id !== "intro") {
      const a = document.createElement("a");
      a.href = "#" + s.id; a.textContent = s.kicker;
      a.addEventListener("click", e => { e.preventDefault(); goTo((s.in + s.out) / 2); });
      nav.appendChild(a); s.link = a;
    }
  });

  // ---- phones: name on the first screen, and a WhatsApp button that stays in the top bar ----
  if (isMobile) C.sections[0].in = 0;
  const wa = C.sections.flatMap(s => s.links || []).find(l => l.label === "WhatsApp");
  if (wa) {
    const a = document.createElement("a");
    a.className = "wa"; a.href = wa.url; a.target = "_blank"; a.rel = "noopener"; a.textContent = "WhatsApp";
    document.querySelector(".topbar").appendChild(a);
  }

  // ---- scroll length: ~ 1 viewport per 2.2 s of film ----
  const DUR = C.film.duration;
  const setHeight = () => { scroller.style.height = `${Math.round(DUR / 2.2 * 100 + 100)}vh`; };
  setHeight();
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
  const timeToY = t => (t / DUR) * maxScroll();
  function goTo(t) { scrollTo({ top: timeToY(Math.min(t, DUR)), behavior: "smooth" }); }
  document.querySelector(".brand").addEventListener("click", e => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); });

  // ---- load the film fully into memory so seeking is instant ----
  let ready = false;
  async function load() {
    try {
      const res = await fetch(src);
      const total = +res.headers.get("content-length") || 0;
      const reader = res.body.getReader();
      const chunks = []; let got = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value); got += value.length;
        if (total) loaderFill.style.width = (got / total * 100).toFixed(1) + "%";
      }
      video.src = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
    } catch { video.src = src; }
    video.addEventListener("loadeddata", () => {
      ready = true; loaderFill.style.width = "100%";
      setTimeout(() => loader.classList.add("done"), 250);
    }, { once: true });
    video.load();
  }
  load();

  // ---- scrub: ease the video toward the scroll position ----
  let target = 0, current = 0, seeking = false;
  video.addEventListener("seeked", () => { seeking = false; });
  const onScroll = () => {
    const p = Math.min(1, Math.max(0, scrollY / Math.max(1, maxScroll())));
    target = p * (DUR - 0.05);
    fill.style.width = (p * 100).toFixed(2) + "%";
    hint.classList.toggle("gone", scrollY > 40);
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { setHeight(); onScroll(); });

  // keep him centred when a portrait screen crops the 16:9 film
  let lastPos = "";
  function pan(t) {
    const W = innerHeight * 16 / 9, B = innerWidth;
    let pos = "50% 50%";
    if (W > B + 1 && C.focus) {
      const k = C.focus; let f = k[k.length - 1][1];
      for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
        const [t0, f0] = k[i - 1], [t1, f1] = k[i];
        f = f0 + (f1 - f0) * ((t - t0) / (t1 - t0)); break;
      }
      const p = Math.min(1, Math.max(0, (f * W - B / 2) / (W - B)));
      pos = `${(p * 100).toFixed(1)}% 50%`;
    }
    if (pos !== lastPos) { video.style.objectPosition = pos; lastPos = pos; }
  }

  let last = performance.now();
  function tick(now = performance.now()) {
    const dt = Math.min(0.25, (now - last) / 1000); last = now;
    current += (target - current) * (1 - Math.exp(-dt * 7)); // frame-rate independent easing
    if (Math.abs(target - current) < 0.002) current = target;
    if (ready && !seeking && Math.abs(video.currentTime - current) > 0.02) {
      seeking = true;
      video.currentTime = current; // exact seek (fastSeek would snap to the 8-frame keyframes)
    }
    pan(current);
    C.sections.forEach(s => {
      const on = current >= s.in && current < s.out;
      s.el.classList.toggle("show", on);
      if (s.link) s.link.classList.toggle("active", on);
    });
    requestAnimationFrame(tick);
  }
  onScroll(); requestAnimationFrame(tick);
})();
