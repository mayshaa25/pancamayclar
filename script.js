"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const goTo = el => el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
 
/* ---------- progres jelajah ---------- */
const seen = new Set();
const TOTAL = 1 + 1 + SILA.length + EXTRAS.length + SEJARAH.length + DAY.length + 1;
function mark(key) {
  if (seen.has(key)) return;
  seen.add(key);
  const pct = Math.round(seen.size / TOTAL * 100);
  $("#pgl").textContent = "Jelajah " + pct + "%";
  $("#pgbar i").style.width = pct + "%";
  $("#pgbar").setAttribute("aria-valuenow", pct);
}
 
/* ---------- neraca lima sila ---------- */
const pen = Array(SILA.length).fill(null);
function renderNeraca() {
  $("#nr").innerHTML = SILA.map((s, k) => `<i class="s${s.n}" style="--f:${pen[k] === null ? 0 : (2 - pen[k]) * 50}%" title="Sila ${s.n}"></i>`).join("");
  const done = pen.filter(p => p !== null).length;
  $("#nr").setAttribute("aria-label", done ? "Neraca lima sila: " + SILA.map((s, k) => "Sila " + s.n + " " + (pen[k] === null ? "belum diisi" : (2 - pen[k]) + " dari 2 aman")).join(", ") : "Neraca lima sila, belum terisi");
}
function share(msgId, text) {
  const out = m => { $(msgId).textContent = m; };
  try { if (navigator.share) { navigator.share({ title: document.title, text, url: location.href }).catch(() => {}); return; } } catch (e) {}
  try { navigator.clipboard.writeText(text + " " + location.href).then(() => out("Teks dan link sudah disalin. Tempel ke chat temanmu."), () => out("Salin teks ini: " + text)); }
  catch (e) { out("Salin teks ini: " + text); }
}
 
/* ---------- reveal, parallax, navigasi ---------- */
function initMotion() {
  const items = $$("section h2, .sub, .panel, .tlcard, .qbox, .phone, .stop, .tl");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach(el => { el.classList.add("rv"); io.observe(el); });
    const vid = $("#vid"); let ticking = false;
    addEventListener("scroll", () => {
      if (ticking || scrollY > 900) return; ticking = true;
      requestAnimationFrame(() => { vid.style.transform = `translateY(${Math.round(scrollY * 0.06)}px)`; ticking = false; });
    }, { passive: true });
  }
  const links = $$('.menu a, .tab a'), secs = ["cerita", "lima-sila", "sejarah", "satu-hari", "kuis"].map(id => document.getElementById(id));
  if ("IntersectionObserver" in window) {
    const nav = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => nav.observe(s));
  }
}
 
/* ---------- video pengantar ---------- */
function initVideo() {
  const v = $("#intro"), fall = $("#vfall");
  const fail = () => { v.classList.add("hidden"); v.style.display = "none"; fall.classList.remove("hidden"); };
  $("source", v).addEventListener("error", fail);
  v.addEventListener("error", fail);
  v.addEventListener("play", () => mark("video"));
  if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && !v.paused) v.pause(); }), { threshold: 0.25 }).observe(v);
}
 
/* ---------- cerita: sehari di grup chat ---------- */
function initStory() {
  const el = $("#story"), N = STORY.length, DUR = 7000;
  let i = 0, t = 0, timer = null, userPaused = false;
  el.innerHTML = `<div class="segs">${STORY.map((_, k) => `<button class="seg" data-k="${k}" aria-label="Adegan ${k + 1}"></button>`).join("")}</div>
    <div class="shead"><span class="time"></span><strong class="stitle"></strong></div><div class="chat"></div><p class="stext"></p><div class="slot"></div>
    <div class="ctrl"><button class="ic" data-a="prev" aria-label="Adegan sebelumnya">‹</button><button class="ic main" data-a="play" aria-label="Putar cerita">▶</button><button class="ic" data-a="next" aria-label="Adegan berikutnya">›</button></div>`;
  const segs = $$(".seg", el), playBtn = $('[data-a="play"]', el);
  const paint = () => segs.forEach((s, k) => { s.classList.toggle("done", k < i); s.classList.toggle("now", k === i); s.style.setProperty("--p", (t / DUR * 100) + "%"); });
  function show(n) {
    i = Math.max(0, Math.min(N - 1, n)); t = 0;
    const sc = STORY[i];
    el.className = "phone " + (reduce ? "" : "rv in ") + (sc.sila === null ? "s1" : "s" + (sc.sila + 1));
    $(".time", el).textContent = sc.time; $(".stitle", el).textContent = sc.title; $(".stext", el).textContent = sc.text;
    $(".chat", el).innerHTML = sc.chat.map(([w, m, me]) => `<div class="msg${me ? " me" : ""}"><small>${w}</small>${m}</div>`).join("");
    $$(".msg", el).forEach((m, k) => reduce ? m.classList.add("in") : setTimeout(() => m.classList.add("in"), 250 + k * 550));
    $(".slot", el).innerHTML = sc.end ? '<a class="cta" href="#lima-sila">Kenali lima sila-nya</a>' : "";
    if (sc.end) { mark("story"); pause(); }
    paint();
  }
  function play() { if (timer || i >= N - 1) return; timer = setInterval(() => { t += 100; if (t >= DUR) { show(i + 1); } else paint(); }, 100); playBtn.textContent = "⏸"; playBtn.setAttribute("aria-label", "Jeda cerita"); }
  function pause() { clearInterval(timer); timer = null; playBtn.textContent = "▶"; playBtn.setAttribute("aria-label", "Putar cerita"); }
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.k) { show(+b.dataset.k); return; }
    if (b.dataset.a === "prev") show(i - 1);
    if (b.dataset.a === "next") show(i + 1);
    if (b.dataset.a === "play") { if (timer) { userPaused = true; pause(); } else { userPaused = false; if (i >= N - 1) show(0); play(); } }
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !reduce && !userPaused && i < N - 1) play();
    if (!e.isIntersecting) pause();
  }), { threshold: 0.6 }).observe(el);
  show(0);
}
 
/* ---------- lima sila + Garuda ---------- */
function initExplore() {
  const REG = [ // sila -> posisi pada perisai, latar, warna simbol
    { k: 3, x: 24, y: 20, w: 96, h: 130, bg: "#C8102E", fg: "#fff", cx: 72, cy: 85 },
    { k: 2, x: 120, y: 20, w: 96, h: 130, bg: "#fff", fg: "#1E7A47", cx: 168, cy: 85 },
    { k: 4, x: 24, y: 150, w: 96, h: 150, bg: "#fff", fg: "#B88A00", cx: 72, cy: 205 },
    { k: 1, x: 120, y: 150, w: 96, h: 150, bg: "#C8102E", fg: "#F2C200", cx: 168, cy: 205 }
  ];
  const clip = "M24 20H216V168C216 238 152 276 120 288C88 276 24 238 24 168Z";
  const icon = (k, cx, cy, sz, fg) => `<svg x="${cx - sz / 2}" y="${cy - sz / 2}" width="${sz}" height="${sz}" viewBox="0 0 100 100" style="color:${fg}">${SYMBOLS[SILA[k].sym]}</svg>`;
  $("#shield").innerHTML = `<svg viewBox="0 0 240 340" role="group" aria-label="Perisai Garuda Pancasila"><defs><clipPath id="clip"><path d="${clip}"/></clipPath></defs>
    <g clip-path="url(#clip)">${REG.map(r => `<g class="reg" data-k="${r.k}" tabindex="0" role="button" aria-label="Sila ${r.k + 1}: ${SILA[r.k].s}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="${r.bg}"/>${icon(r.k, r.cx, r.cy, 62, r.fg)}<rect class="hl" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/></g>`).join("")}
    <g class="reg" data-k="0" tabindex="0" role="button" aria-label="Sila 1: Ketuhanan"><circle cx="120" cy="150" r="38" fill="#111"/>${icon(0, 120, 150, 52, "#F2C200")}<circle class="hl" cx="120" cy="150" r="38"/></g></g>
    <path d="${clip}" fill="none" stroke="currentColor" stroke-width="3"/>
    <g class="rib" data-x="pita" tabindex="0" role="button" aria-label="Pita Bhinneka Tunggal Ika"><rect x="34" y="304" width="172" height="28" rx="6"/><text x="120" y="323" text-anchor="middle">Bhinneka Tunggal Ika</text></g></svg>`;
  $("#pills").innerHTML = SILA.map((s, k) => `<button class="pill s${s.n}" data-k="${k}" aria-pressed="false" aria-label="Sila ${s.n}: ${s.s}">${s.n}</button>`).join("");
  $("#extras").innerHTML = EXTRAS.map(x => `<button class="chip" data-x="${x.id}" aria-pressed="false">${x.t}</button>`).join("");
  const panel = $("#panel"); let cur = -1, tab = 0, ex = null;
  const TABS = ["Makna", "Sehari-hari", "Pelanggaran"];
  function sync() {
    $$(".reg").forEach(r => r.classList.toggle("on", +r.dataset.k === cur && !ex));
    $(".rib").classList.toggle("on", ex === "pita");
    $$(".pill").forEach(p => p.setAttribute("aria-pressed", String(+p.dataset.k === cur && !ex)));
    $$(".chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.x === ex)));
  }
  function body(s) {
    if (tab === 0) return `<h4>Simbol</h4><p>${s.simbol}</p><h4>Makna</h4><p>${s.makna}</p><h4>Nilai-nilai</h4><ul class="tags">${s.nilai.map(n => `<li>${n}</li>`).join("")}</ul>`;
    if (tab === 1) return `<h4>Contoh dalam sehari-hari</h4><p>${s.contoh}</p><h4>Cara menjaganya</h4><p>${s.fix}</p>`;
    return `<h4>Bentuk pelanggaran yang sering terjadi</h4><ul>${s.forms.map(f => `<li>${f}</li>`).join("")}</ul><h4>Dampaknya</h4><p>${s.dampak}</p>`;
  }
  function render() {
    sync();
    if (ex) { const x = EXTRAS.find(e => e.id === ex); panel.innerHTML = `<div class="ph"><div><small>Simbol pada Garuda</small><h3>${x.t}</h3></div></div><div class="pbody"><p>${x.p}</p><h4>Untukmu hari ini</h4><p>${x.c}</p></div>`; return; }
    if (cur < 0) { panel.innerHTML = `<div class="pbody"><h3>Mulai dari mana saja</h3><p style="margin-top:8px">Sentuh satu bagian perisai Garuda Pancasila di samping, atau pilih nomor sila. Kamu akan melihat bunyi sila, simbol, makna, nilai, contoh sehari-hari, dan bentuk pelanggarannya.</p></div>`; return; }
    const s = SILA[cur];
    panel.className = "panel in s" + s.n;
    panel.innerHTML = `<div class="ph">${sym(s.sym)}<div><small>Sila ${s.n}</small><h3>${s.bunyi}</h3></div></div>
      <div class="ptabs" role="tablist">${TABS.map((t, k) => `<button role="tab" data-t="${k}" aria-selected="${k === tab}">${t}</button>`).join("")}</div><div class="pbody">${body(s)}</div>`;
  }
  function reveal() { if (innerWidth >= 820) return; const top = panel.getBoundingClientRect().top; if (top > innerHeight * 0.55) scrollBy({ top: top - innerHeight * 0.45, behavior: reduce ? "auto" : "smooth" }); }
  function pick(k) { cur = k; ex = null; tab = 0; mark("sila" + k); render(); reveal(); }
  function pickX(id) { ex = id; panel.className = "panel in"; mark("x-" + id); render(); reveal(); }
  $("#shield").addEventListener("click", e => { const r = e.target.closest(".reg"), x = e.target.closest(".rib"); if (r) pick(+r.dataset.k); else if (x) pickX("pita"); });
  $("#shield").addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const r = e.target.closest(".reg"), x = e.target.closest(".rib"); if (r || x) { e.preventDefault(); r ? pick(+r.dataset.k) : pickX("pita"); } });
  $("#pills").addEventListener("click", e => { const b = e.target.closest(".pill"); if (b) pick(+b.dataset.k); });
  $("#extras").addEventListener("click", e => { const b = e.target.closest(".chip"); if (b) pickX(b.dataset.x); });
  panel.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (!b) return; tab = +b.dataset.t; const s = SILA[cur]; $$("[data-t]", panel).forEach(x => x.setAttribute("aria-selected", String(x === b))); const pb = $(".pbody", panel); pb.innerHTML = body(s); pb.style.animation = "none"; pb.offsetHeight; pb.style.animation = ""; });
  render();
}
 
/* ---------- linimasa sejarah ---------- */
function initTimeline() {
  let c = 0;
  $("#tl").innerHTML = SEJARAH.map((s, k) => `<button role="tab" id="tlb${k}" data-k="${k}" aria-selected="false">${s.d}</button>`).join("");
  function show(k, scroll, init) {
    c = Math.max(0, Math.min(SEJARAH.length - 1, k)); const s = SEJARAH[c];
    $$("#tl button").forEach((b, j) => { b.setAttribute("aria-selected", String(j === c)); if (j === c && !init) b.classList.add("seen"); });
    const card = $("#tlcard"); card.style.animation = "none"; card.offsetHeight; card.style.animation = "";
    card.innerHTML = `<time>${s.d}</time><h3>${s.t}</h3><p>${s.p}</p><p class="kai"><b>Kaitannya denganmu:</b> ${s.k}</p>`;
    $("#tlprev").disabled = c === 0; $("#tlnext").disabled = c === SEJARAH.length - 1;
    if (!init) mark("tl" + c);
    if (scroll) $("#tlb" + c).scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" });
  }
  $("#tl").addEventListener("click", e => { const b = e.target.closest("button"); if (b) show(+b.dataset.k, true); });
  $("#tlprev").onclick = () => show(c - 1, true);
  $("#tlnext").onclick = () => show(c + 1, true);
  show(0, false, true);
}
 
/* ---------- satu hari, lima pilihan ---------- */
function initDay() {
  const ol = $("#day"), res = $("#day-result");
  pen.fill(null); renderNeraca(); res.innerHTML = "";
  ol.innerHTML = DAY.map((d, k) => `<li class="stop s${d.sila + 1}${reduce ? "" : " rv in"}" id="stop${k}" data-st="${k ? "locked" : "open"}"><div class="when">${d.time}</div><div class="dcard"></div></li>`).join("");
  function draw(k) {
    const d = DAY[k], li = $("#stop" + k), card = $(".dcard", li);
    if (li.dataset.st === "locked") { card.innerHTML = `<h3>${d.title}</h3><p class="msgline">Terbuka setelah kamu memilih di waktu sebelumnya.</p>`; return; }
    card.innerHTML = `<h3>${d.title}</h3><p>${d.text}</p><div class="opts">${shuffle(d.opts).map(o => `<button data-p="${o[1]}">${o[0]}</button>`).join("")}</div><div class="fbs"></div>`;
  }
  DAY.forEach((_, k) => draw(k));
  ol.onclick = e => {
    if (e.target.closest("[data-fin]")) { result(); return; }
    const b = e.target.closest("[data-p]"), nx = e.target.closest("[data-next]");
    if (nx) { const k = +nx.dataset.next, li = $("#stop" + k); li.dataset.st = "open"; draw(k); goTo(li); $("button", li).focus({ preventScroll: true }); return; }
    if (!b) return;
    const li = b.closest(".stop"), k = +li.id.slice(4), d = DAY[k], p = +b.dataset.p, best = d.opts.find(o => o[1] === 0)[0];
    pen[d.sila] = p; renderNeraca(); mark("day" + k); li.dataset.st = "done";
    $$(".opts button", li).forEach(x => { x.disabled = true; if (+x.dataset.p === 0) x.classList.add("best"); else if (x === b) x.classList.add("picked"); });
    const s = SILA[d.sila], last = k === DAY.length - 1;
    $(".fbs", li).innerHTML = `<div class="fb"><p>${p === 0 ? "Pilihan terbaik. " : (p === 1 ? "Cukup aman, tapi ada yang lebih baik: " : "Ini jebakannya. Pilihan terbaik: ") + best + ". "}Dampak jika terlewat di Sila ${s.n}: ${s.dampak}</p>${last ? '<button class="pbtn" data-fin="1">Lihat hasil hariku</button>' : `<button class="pbtn" data-next="${k + 1}">Lanjut ke ${DAY[k + 1].time}</button>`}</div>`;
    $("button", $(".fbs", li)).focus({ preventScroll: true });
  };
  function result() {
    const tot = pen.reduce((a, b) => a + b, 0); let w = 0; pen.forEach((v, k) => { if (v > pen[w]) w = k; });
    const t = tot === 0 ? "Penjaga sila" : tot <= 3 ? "Kuat, tapi ada celah" : tot <= 6 ? "Banyak jebakan kecil" : "Waktunya reset";
    const d = tot === 0 ? "Semua pilihanmu paling baik. Ajak temanmu mencoba dan bandingkan neraca kalian." : `Sila ${SILA[w].n} paling sering terjebak (${SILA[w].s}). ${SILA[w].fix}`;
    res.innerHTML = `<div class="verdict"><div class="big">${t}</div><p>${d}</p></div>${SILA.map((s, k) => `<div class="row s${s.n}"><div class="rt"><span>Sila ${s.n}: ${s.s}</span><span>${2 - pen[k]}/2 aman</span></div><div class="trk"><i style="width:${(2 - pen[k]) * 50}%"></i></div></div>`).join("")}
      <div class="acts"><button class="pbtn" id="dshare">Bagikan hasilku</button><button class="gbtn" id="dagain">Ulangi satu hari</button></div><p class="msgline" id="dmsg" role="status"></p>`;
    $("#dshare").onclick = () => share("#dmsg", `Hasil “Satu hari, lima pilihan”-ku: ${t}.` + (tot ? ` Sila yang paling sering terjebak: Sila ${SILA[w].n}.` : "") + " Coba juga!");
    $("#dagain").onclick = () => { initDay(); goTo($("#satu-hari")); };
    goTo(res);
  }
}
 
/* ---------- kuis ---------- */
function initQuiz() {
  const box = $("#quiz"); let order, i, s;
  function go() { order = shuffle(QUIZ); i = 0; s = 0; draw(); }
  function draw() {
    if (i >= order.length) {
      mark("quiz");
      const m = s >= 7 ? "Jagoan Pancasila!" : s >= 5 ? "Mantap, tinggal sedikit lagi." : "Jelajahi lagi bagian Lima sila dan Sejarah, lalu coba ulang.";
      box.innerHTML = `<div class="verdict"><div class="big">Skor ${s} dari ${order.length}</div><p>${m}</p></div><div class="acts"><button class="pbtn" id="qa">Main lagi</button><button class="gbtn" id="qs">Bagikan skor</button></div><p class="msgline" id="qm" role="status"></p>`;
      $("#qa").onclick = go; $("#qs").onclick = () => share("#qm", `Skorku di Kuis jebakan Pancasila: ${s} dari ${order.length}. Berani coba?`); return;
    }
    const q = order[i], correct = q.o[q.a];
    box.innerHTML = `<div class="meta"><span>Soal ${i + 1} dari ${order.length}</span><span>Skor ${s}</span></div><div class="pb"><i style="width:${i / order.length * 100}%"></i></div><p class="q">${q.q}</p><div class="opts">${q.o.map(o => `<button data-o="${o === correct ? 1 : 0}">${o}</button>`).join("")}</div><div id="qf"></div>`;
    $(".opts", box).onclick = e => {
      const b = e.target.closest("button"); if (!b || b.disabled) return; const ok = b.dataset.o === "1"; if (ok) s++;
      $$(".opts button", box).forEach(x => { x.disabled = true; if (x.dataset.o === "1") x.classList.add("best"); });
      if (!ok) b.classList.add("picked");
      $("#qf").innerHTML = `<div class="fb"><p>${ok ? "Benar! " : "Belum tepat. "}${q.why}</p><button class="pbtn" id="qn">${i === order.length - 1 ? "Lihat skor" : "Soal berikutnya"}</button></div>`;
      $("#qn").focus({ preventScroll: true }); $("#qn").onclick = () => { i++; draw(); };
    };
  }
  go();
}
 
/* ---------- mulai ---------- */
renderNeraca();
initMotion(); initVideo(); initStory(); initExplore(); initTimeline(); initDay(); initQuiz();