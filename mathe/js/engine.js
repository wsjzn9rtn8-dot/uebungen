// Übungs-Baukasten für die Arbeitskarten (AK) "Plus und Minus".
// Jede AK-Datei (ak1.js … ak7.js) trägt sich in AK_DATA ein.
const AK_DATA = {};

// ---------- Hilfsfunktionen ----------
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const nz = (a, b) => { let x; do { x = R(a, b); } while (x === 0); return x; };
const pick = arr => arr[R(0, arr.length - 1)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const r1 = x => Math.round(x * 10) / 10;
const r2 = x => Math.round(x * 100) / 100;
const f = n => { n = r2(n); if (Object.is(n, -0)) n = 0; return (n < 0 ? "−" : "") + String(Math.abs(n)).replace(".", ","); };
const fp = n => n > 0 ? "+" + f(n) : f(n);              // mit Vorzeichen
const sb = n => n < 0 ? "(" + f(n) + ")" : "(+" + f(n) + ")"; // in Klammern
const same = (a, b) => Math.abs(a - b) < 1e-9;
function parse(s) {
  s = String(s).trim().replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(",", ".").replace(/°c?$/i, "");
  if (!/^[+-]?\d+(\.\d+)?$/.test(s)) return null;
  return parseFloat(s);
}
function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ---------- Persisch (Farsi) ----------
// m(): Mathe-Ausdruck in persischem Text links-nach-rechts halten
const m = s => '<bdi dir="ltr">' + s + '</bdi>';
// tr(): deutscher, persischer und russischer Text, je nach gewählter Sprache wird einer angezeigt
const tr = (de, fa, ru) => (fa || ru) ? '<span class="de-only">' + de + '</span>' + (fa ? '<span class="fa-only" dir="rtl">' + fa + '</span>' : "") + (ru ? '<span class="ru-only">' + ru + '</span>' : "") : de;
// ruPl(n, "шаг", "шага", "шагов"): russische Mehrzahl
const ruPl = (n, one, few, many) => { const k = Math.abs(n) % 100, j = k % 10; return n + " " + (k > 10 && k < 20 ? many : j === 1 ? one : j > 1 && j < 5 ? few : many); };
const LNAME = { fa: "فارسی", ru: "Русский" };
const langBtns = (fa, ru, small) => (fa || ru) ? '<div class="langs' + (small ? " small" : "") + '">' + (fa ? '<button type="button" class="langbtn" data-l="fa">فارسی</button>' : "") + (ru ? '<button type="button" class="langbtn" data-l="ru">Русский</button>' : "") + '</div>' : "";
// Übersetzung wird nur dort angezeigt, wo man den Knopf antippt (Standard ist immer Deutsch).
document.addEventListener("click", e => { const b = e.target.closest(".langbtn"); if (!b) return; const box = b.closest(".bi"); if (!box) return;
  const l = b.dataset.l, on = !box.classList.contains(l); box.classList.remove("fa", "ru"); if (on) box.classList.add(l);
  box.querySelectorAll(".langbtn").forEach(x => { x.textContent = on && x.dataset.l === l ? "Deutsch" : LNAME[x.dataset.l]; }); });

// ---------- Bilder (SVG) ----------
// Zahlengerade mit Sprung: Start s, Sprung d
function numberLine(s, d) {
  const e = r2(s + d), lo = Math.floor(Math.min(s, e, 0)) - 1, hi = Math.ceil(Math.max(s, e, 0)) + 1, span = hi - lo;
  if (span > 40) return "";
  const W = 600, pad = 20, X = v => pad + (v - lo) / span * (W - 2 * pad), y = 50;
  let g = `<line x1="${pad}" y1="${y}" x2="${W - pad + 8}" y2="${y}" stroke="currentColor" stroke-width="2"/>`;
  const step = span > 24 ? 5 : span > 12 ? 2 : 1;
  for (let v = lo; v <= hi; v++) {
    const big = v % step === 0;
    g += `<line x1="${X(v)}" y1="${y - (big ? 7 : 4)}" x2="${X(v)}" y2="${y + (big ? 7 : 4)}" stroke="currentColor" stroke-width="${v === 0 ? 2.5 : 1}"/>`;
    if (big) g += `<text x="${X(v)}" y="${y + 26}" text-anchor="middle" font-size="15" fill="currentColor">${f(v)}</text>`;
  }
  const col = d >= 0 ? "#16a34a" : "#dc2626", x1 = X(s), x2 = X(e), mid = (x1 + x2) / 2;
  g += `<path d="M${x1} ${y - 6} Q ${mid} ${y - 44} ${x2} ${y - 6}" fill="none" stroke="${col}" stroke-width="3"/>`;
  g += `<circle cx="${x2}" cy="${y - 6}" r="5" fill="${col}"/><circle cx="${x1}" cy="${y}" r="5" fill="#2563eb"/>`;
  g += `<text x="${mid}" y="${y - 30}" text-anchor="middle" font-size="15" font-weight="700" fill="${col}">${d >= 0 ? "+" : "−"}${f(Math.abs(d))}</text>`;
  return `<svg class="nl" viewBox="0 0 ${W} 86" role="img" aria-label="Zahlengerade">${g}</svg>`;
}

// Zahlengerade zum Ablesen. Werte in "Einheiten" (unit = Wert eines Teilstrichs).
// lo/hi/labels/marks in Teilstrich-Nummern k; Wert = k*unit
function readLine({ lo, hi, unit, labels, marks }) {
  const W = 600, pad = 24, n = hi - lo, X = k => pad + (k - lo) / n * (W - 2 * pad), y = 46;
  let g = `<line x1="${pad - 10}" y1="${y}" x2="${W - pad + 14}" y2="${y}" stroke="currentColor" stroke-width="2"/>`;
  g += `<path d="M${W - pad + 14} ${y - 6} L ${W - pad + 22} ${y} L ${W - pad + 14} ${y + 6}" fill="currentColor"/>`;
  for (let k = lo; k <= hi; k++) {
    const lab = labels.includes(k), v = r2(k * unit);
    g += `<line x1="${X(k)}" y1="${y - (lab ? 9 : 5)}" x2="${X(k)}" y2="${y + (lab ? 9 : 5)}" stroke="currentColor" stroke-width="${lab ? 2 : 1}"/>`;
    if (lab) g += `<text x="${X(k)}" y="${y + 30}" text-anchor="middle" font-size="15" fill="currentColor">${f(v)}</text>`;
  }
  (marks || []).forEach(m => {
    g += `<line x1="${X(m.k)}" y1="${y - 30}" x2="${X(m.k)}" y2="${y - 6}" stroke="${m.col || "#2563eb"}" stroke-width="3"/>`;
    g += `<path d="M${X(m.k) - 6} ${y - 14} L ${X(m.k)} ${y - 4} L ${X(m.k) + 6} ${y - 14}" fill="${m.col || "#2563eb"}"/>`;
    g += `<text x="${X(m.k)}" y="${y - 34}" text-anchor="middle" font-size="17" font-weight="700" fill="${m.col || "#2563eb"}">${m.t}</text>`;
  });
  return `<svg class="nl" viewBox="0 0 ${W} 86" role="img" aria-label="Zahlengerade">${g}</svg>`;
}

// Thermometer (senkrecht), Temperatur t, Bereich lo..hi in ganzen Grad
function thermo(t, lo, hi) {
  const H = 300, top = 20, bot = 250, Y = v => bot - (v - lo) / (hi - lo) * (bot - top), cx = 70;
  let g = `<rect x="${cx - 9}" y="${top - 8}" width="18" height="${bot - top + 16}" rx="9" fill="#fff" stroke="currentColor" stroke-width="2"/>`;
  g += `<circle cx="${cx}" cy="${bot + 26}" r="18" fill="#dc2626" stroke="currentColor" stroke-width="2"/>`;
  g += `<rect x="${cx - 5}" y="${Y(t)}" width="10" height="${bot + 10 - Y(t)}" fill="#dc2626"/>`;
  for (let v = lo; v <= hi; v++) {
    const big = v % 5 === 0;
    g += `<line x1="${cx + 12}" y1="${Y(v)}" x2="${cx + (big ? 26 : 19)}" y2="${Y(v)}" stroke="currentColor" stroke-width="${v === 0 ? 2.5 : 1}"/>`;
    if (big) g += `<text x="${cx + 32}" y="${Y(v) + 5}" font-size="14" fill="currentColor">${f(v)}</text>`;
  }
  return `<svg class="thermo" viewBox="0 0 150 ${H + 10}" role="img" aria-label="Thermometer" style="overflow:visible">${g}<text x="${cx + 34}" y="${top - 6}" font-size="13" fill="currentColor">°C</text></svg>`;
}

// Koordinatensystem -M..M, Punkte [{x,y,t}]
const GRID_M = 6;
function grid(points, opts = {}) {
  const M = opts.M || GRID_M, S = 30, P = 18, W = 2 * M * S + 2 * P, X = x => P + (x + M) * S, Y = y => P + (M - y) * S;
  let g = "";
  for (let i = -M; i <= M; i++) {
    g += `<line x1="${X(i)}" y1="${Y(M)}" x2="${X(i)}" y2="${Y(-M)}" stroke="#cbd5e1" stroke-width="1"/>`;
    g += `<line x1="${X(-M)}" y1="${Y(i)}" x2="${X(M)}" y2="${Y(i)}" stroke="#cbd5e1" stroke-width="1"/>`;
  }
  g += `<line x1="${X(-M)}" y1="${Y(0)}" x2="${X(M) + 8}" y2="${Y(0)}" stroke="currentColor" stroke-width="2"/><line x1="${X(0)}" y1="${Y(-M)}" x2="${X(0)}" y2="${Y(M) - 8}" stroke="currentColor" stroke-width="2"/>`;
  g += `<text x="${X(M) + 2}" y="${Y(0) - 6}" font-size="14" fill="currentColor">x</text><text x="${X(0) + 6}" y="${Y(M) - 2}" font-size="14" fill="currentColor">y</text>`;
  for (let i = -M; i <= M; i++) if (i !== 0 && i % 2 === 0) {
    g += `<text x="${X(i)}" y="${Y(0) + 17}" text-anchor="middle" font-size="12" fill="currentColor">${f(i)}</text>`;
    g += `<text x="${X(0) - 6}" y="${Y(i) + 4}" text-anchor="end" font-size="12" fill="currentColor">${f(i)}</text>`;
  }
  g += `<text x="${X(0) - 6}" y="${Y(0) + 17}" text-anchor="end" font-size="12" fill="currentColor">0</text>`;
  if (opts.quadrants) [["I", 3, 3], ["II", -3, 3], ["III", -3, -3], ["IV", 3, -3]].forEach(([t, x, y]) => g += `<text x="${X(x)}" y="${Y(y) + 8}" text-anchor="middle" font-size="26" fill="#94a3b8" font-weight="700">${t}</text>`);
  (points || []).forEach(p => {
    g += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="6" fill="${p.col || "#2563eb"}"/>`;
    if (p.t) g += `<text x="${X(p.x) + 9}" y="${Y(p.y) - 8}" font-size="16" font-weight="700" fill="${p.col || "#2563eb"}">${p.t}</text>`;
  });
  return `<svg class="grid" viewBox="0 0 ${W} ${W}" data-m="${M}" data-s="${S}" data-p="${P}" role="img" aria-label="Koordinatensystem">${g}<g class="tapdot"></g></svg>`;
}

// ---------- Eingabe-Bausteine ----------
// Aufgabentypen: num (Standard), choice, pair, order, tap
function answerText(t) {
  switch (t.type) {
    case "choice": return esc(t.ans);
    case "pair": return "(" + f(t.ans[0]) + " | " + f(t.ans[1]) + ")";
    case "order": return t.desc ? t.ans.slice().sort((a, b) => b - a).map(f).join(" &gt; ") : t.ans.slice().sort((a, b) => a - b).map(f).join(" &lt; ");
    case "tap": return "(" + f(t.ans[0]) + " | " + f(t.ans[1]) + ")";
    default: return f(t.ans);
  }
}

function buildInput(t, i, c) {
  const box = c.querySelector(".inp");
  const pmBtn = () => `<button class="ghost pm" type="button" aria-label="Vorzeichen wechseln">±</button>`;
  const wirePm = (row) => row.querySelectorAll(".pm").forEach(pm => {
    const inp = pm.nextElementSibling;
    pm.onclick = () => { const v = inp.value.trim(); inp.value = /^[-−]/.test(v) ? v.replace(/^[-−]/, "") : "-" + v; inp.focus(); };
  });
  const type = t.type || "num";
  if (type === "num") {
    box.innerHTML = `<div class="row">${pmBtn()}<input autocomplete="off" aria-label="Ergebnis Aufgabe ${i}" placeholder="${t.ph || "Ergebnis"}"></div>`;
    wirePm(box); const inp = box.querySelector("input");
    return { get: () => parse(inp.value), filled: () => inp.value.trim() !== "", ok: v => v !== null && same(v, t.ans), invalid: v => v === null,
      lock: () => { inp.readOnly = true; box.querySelectorAll("button").forEach(b => b.disabled = true); }, enter: inp };
  }
  if (type === "pair") {
    box.innerHTML = `<div class="row pair"><span class="lbl">x =</span>${pmBtn()}<input autocomplete="off" aria-label="x-Koordinate" placeholder="x"><span class="lbl">y =</span>${pmBtn()}<input autocomplete="off" aria-label="y-Koordinate" placeholder="y"></div>`;
    wirePm(box); const [a, b] = box.querySelectorAll("input");
    return { get: () => [parse(a.value), parse(b.value)], filled: () => a.value.trim() !== "" && b.value.trim() !== "",
      ok: v => v[0] !== null && v[1] !== null && same(v[0], t.ans[0]) && same(v[1], t.ans[1]), invalid: v => v[0] === null || v[1] === null,
      lock: () => { a.readOnly = b.readOnly = true; box.querySelectorAll("button").forEach(x => x.disabled = true); }, enter: b };
  }
  if (type === "choice") {
    box.innerHTML = `<div class="choices">${t.opts.map(o => `<button type="button" class="opt">${esc(o)}</button>`).join("")}</div>`;
    let sel = null; const btns = [...box.querySelectorAll(".opt")];
    btns.forEach((b, k) => b.onclick = () => { if (b.disabled) return; sel = t.opts[k]; btns.forEach(x => x.classList.toggle("sel", x === b)); if (c._auto) c._auto(); });
    return { get: () => sel, filled: () => sel !== null, ok: v => v === t.ans, invalid: v => v === null,
      lock: () => btns.forEach(b => b.disabled = true), markWrong: () => btns.forEach(b => b.classList.contains("sel") && b.classList.add("wrong")), clearWrong: () => btns.forEach(b => b.classList.remove("wrong")) };
  }
  if (type === "order") {
    const items = shuffle(t.ans.map((v, k) => ({ v, k })));
    box.innerHTML = `<div class="hint">Tippe die Zahlen der Reihe nach an, ${t.desc ? "beginne mit der größten" : "beginne mit der kleinsten"}.</div><div class="choices">${items.map(o => `<button type="button" class="opt" data-k="${o.k}">${f(o.v)}</button>`).join("")}</div><div class="seq">Deine Reihenfolge: <span></span></div><button type="button" class="ghost reset small">Neu anfangen</button>`;
    let seq = []; const span = box.querySelector(".seq span"), btns = [...box.querySelectorAll(".opt")];
    const show = () => span.textContent = seq.length ? seq.map(f).join(t.desc ? "  >  " : "  <  ") : "–";
    btns.forEach(b => b.onclick = () => { if (b.disabled) return; seq.push(t.ans[+b.dataset.k]); b.disabled = true; b.classList.add("used"); show(); });
    box.querySelector(".reset").onclick = () => { seq = []; btns.forEach(b => { b.disabled = false; b.classList.remove("used"); }); show(); };
    show();
    const want = t.desc ? t.ans.slice().sort((a, b) => b - a) : t.ans.slice().sort((a, b) => a - b);
    return { get: () => seq.slice(), filled: () => seq.length === t.ans.length, ok: v => v.length === want.length && v.every((x, k) => same(x, want[k])), invalid: v => v.length < want.length,
      invalidMsg: "Tippe alle Zahlen an.", invalidFa: "روی همه‌ی عددها بزن.", invalidRu: "Нажми на все числа.", lock: () => box.querySelectorAll("button").forEach(b => b.disabled = true) };
  }
  if (type === "tap") {
    box.innerHTML = grid(t.points || [], { quadrants: false }) + `<div class="hint">Tippe auf die richtige Stelle im Koordinatensystem.</div><div class="seq">Gewählt: <span>–</span></div>`;
    const svg = box.querySelector("svg"), dot = svg.querySelector(".tapdot"), span = box.querySelector(".seq span");
    const M = +svg.dataset.m, S = +svg.dataset.s, P = +svg.dataset.p; let sel = null, locked = false;
    svg.style.cursor = "crosshair";
    svg.addEventListener("click", e => {
      if (locked) return;
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse());
      const x = Math.max(-M, Math.min(M, Math.round((q.x - P) / S - M))), y = Math.max(-M, Math.min(M, Math.round(M - (q.y - P) / S)));
      sel = [x, y]; dot.innerHTML = `<circle cx="${P + (x + M) * S}" cy="${P + (M - y) * S}" r="8" fill="#dc2626"/><text x="${P + (x + M) * S + 10}" y="${P + (M - y) * S - 10}" font-size="16" font-weight="700" fill="#dc2626">${t.label || ""}</text>`;
      span.textContent = "(" + f(x) + " | " + f(y) + ")";
    });
    return { get: () => sel, filled: () => sel !== null, ok: v => v !== null && v[0] === t.ans[0] && v[1] === t.ans[1], invalid: v => v === null,
      invalidMsg: "Tippe zuerst auf einen Punkt.", invalidFa: "اول روی یک نقطه بزن.", invalidRu: "Сначала нажми на точку.", lock: () => { locked = true; svg.style.cursor = "default"; } };
  }
}

function taskCard(t, i, mode, tip, tipFa, tipRu) {
  const c = document.createElement("div"); c.className = "card task";
  const solPic = t.line ? numberLine(t.line[0], t.line[1]) : (t.solPic || "");
  c.innerHTML = `<div class="bi qbox"><div class="q">${i}) ${t.q}</div>${t.qfa ? `<div class="fa-only qfa" dir="rtl">${t.qfa}</div>` : ""}${t.qru ? `<div class="ru-only qfa qru">${t.qru}</div>` : ""}${langBtns(t.qfa, t.qru, true)}</div>${t.pic ? `<div class="pic">${t.pic}</div>` : ""}<div class="inp"></div>
    ${mode === "test" ? "" : "<div class='row'><button class='chk'>Prüfen</button>" + (tip ? "<button class='ghost help' type='button'>💡 Hilfe</button>" : "") + "</div>" + (tip ? "<div class='tip bi' hidden>" + tr("<strong>So gehst du bei solchen Aufgaben vor</strong> <span class=\"tag\">(die Zahlen im Tipp sind nur ein Beispiel, nicht deine Aufgabe)</span>:<br>" + tip, tipFa ? "<strong>در این نوع تمرین‌ها این‌طور پیش برو</strong> <span class=\"tag\">(عددهای راهنما فقط مثال هستند، نه تمرین خودت)</span>:<br>" + tipFa : "", tipRu ? "<strong>Как решать такие задания</strong> <span class=\"tag\">(числа в подсказке – только пример, а не твоё задание)</span>:<br>" + tipRu : "") + langBtns(tipFa, tipRu) + "</div>" : "")}
    <div class="fb"></div><div class="expl"><button class="ghost reveal">Lösungsweg zeigen</button><div class="sol bi" hidden>${tr("Lösung: <strong>" + answerText(t) + "</strong><br>" + (t.expl || ""), t.fa ? "پاسخ: <strong>" + m(answerText(t)) + "</strong><br>" + t.fa : "", t.ru ? "Ответ: <strong>" + answerText(t) + "</strong><br>" + t.ru : "")}${solPic}${langBtns(t.fa, t.ru)}</div></div>`;
  c._in = buildInput(t, i, c);
  c.querySelector(".reveal").onclick = e => { c.querySelector(".sol").hidden = false; e.target.hidden = true; };
  const hb = c.querySelector(".help");
  if (hb) hb.onclick = () => { const tb = c.querySelector(".tip"); tb.hidden = !tb.hidden; hb.textContent = tb.hidden ? "💡 Hilfe" : "💡 Hilfe ausblenden"; if (!tb.hidden) showSolution(c, false); };
  return c;
}
function showSolution(c, open) { c.querySelector(".expl").classList.add("show"); if (open) { c.querySelector(".sol").hidden = false; c.querySelector(".reveal").hidden = true; } }

function makeSet(gen, n) {
  const out = [], seen = new Set(); let guard = 0;
  while (out.length < n && guard++ < 800) { const t = gen(); const key = t.key || t.q + JSON.stringify(t.ans); if (!seen.has(key)) { seen.add(key); out.push(t); } }
  return out;
}

// ---------- Seiten ----------
function akParam() { const n = parseInt(new URLSearchParams(location.search).get("ak")); return AK_DATA[n] ? n : null; }
function loadAk(cb) {
  const n = parseInt(new URLSearchParams(location.search).get("ak"));
  if (!(n >= 1 && n <= 7)) { location.href = "../index.html"; return; }
  const s = document.createElement("script"); s.src = "js/ak" + n + ".js?v=202612032130";
  s.onload = () => cb(n, AK_DATA[n]);
  document.head.appendChild(s);
}
function merkeHtml(A) { if (!A.merke) return ""; const de = `<strong>Merke</strong><ol>${A.merke.map(x => `<li>${x}</li>`).join("")}</ol>`, fa = A.merkeFa ? `<strong>به خاطر بسپار</strong><ol>${A.merkeFa.map(x => `<li>${x}</li>`).join("")}</ol>` : "", ru = A.merkeRu ? `<strong>Запомни</strong><ol>${A.merkeRu.map(x => `<li>${x}</li>`).join("")}</ol>` : "";
  return `<div class="card merke bi">${tr(de, fa, ru)}${langBtns(fa, ru)}</div>`; }

function runOverview(n, A) {
  document.title = "Übungen zu AK " + n;
  document.getElementById("title").textContent = "Übungen zu AK " + n;
  document.getElementById("sub").innerHTML = A.sub;
  document.getElementById("merke").innerHTML = merkeHtml(A);
  document.getElementById("count").textContent = A.levels.length;
  const box = document.getElementById("levels");
  A.levels.forEach((L, i) => {
    const best = store("ak" + n + "-s" + (i + 1));
    const a = document.createElement("a"); a.className = "card"; a.href = "ueben.html?ak=" + n + "&stufe=" + (i + 1);
    a.innerHTML = `<strong>${tr("Stufe " + (i + 1) + ": " + L.title, L.titleFa ? "مرحله‌ی " + (i + 1) + ": " + L.titleFa : "", L.titleRu ? "Уровень " + (i + 1) + ": " + L.titleRu : "")}</strong><br><span class="tag">${L.info} · ${L.n || 8} Aufgaben</span>${best !== null ? ` <span class="stars">✓ beste Runde: ${best}/${L.n || 8} beim ersten Versuch</span>` : ""}`;
    box.appendChild(a);
  });
  const t = document.getElementById("testlink"); t.href = "test.html?ak=" + n;
  const tb = store("ak" + n + "-test"); document.getElementById("tcount").textContent = A.test.length;
  if (tb !== null) document.getElementById("tbest").textContent = "Bestes Ergebnis: " + tb + "/" + A.test.length;
}

function runLevel(n, A) {
  let s = parseInt(new URLSearchParams(location.search).get("stufe")) || 1; if (s < 1 || s > A.levels.length) s = 1;
  const L = A.levels[s - 1], N = L.n || 8;
  document.title = "AK " + n + " · Stufe " + s;
  document.getElementById("back").href = "ak.html?ak=" + n; document.getElementById("back").textContent = "← Übungen zu AK " + n;
  document.getElementById("title").innerHTML = tr("AK " + n + " · Stufe " + s + ": " + L.title, L.titleFa ? "AK " + n + " · مرحله‌ی " + s + ": " + L.titleFa : "", L.titleRu ? "AK " + n + " · Уровень " + s + ": " + L.titleRu : "");
  document.getElementById("info").textContent = L.info;
  const nx = document.getElementById("next");
  if (s < A.levels.length) nx.href = "ueben.html?ak=" + n + "&stufe=" + (s + 1); else { nx.href = "test.html?ak=" + n; nx.textContent = "Weiter zum Test →"; }
  const box = document.getElementById("tasks"), score = document.getElementById("score");
  function round() {
    box.innerHTML = ""; const set = makeSet(L.gen, N), solved = new Set(); let first = 0;
    const upd = () => {
      score.textContent = solved.size + " von " + N + " richtig";
      if (solved.size === N) {
        score.textContent = "Geschafft! " + first + " von " + N + " beim ersten Versuch richtig.";
        const best = store("ak" + n + "-s" + s); if (best === null || first > best) store("ak" + n + "-s" + s, first);
        nx.hidden = false;
      }
    };
    set.forEach((t, k) => {
      const c = taskCard(t, k + 1, "ueben", L.tip, L.tipFa, L.tipRu), I = c._in, fbx = c.querySelector(".fb"); let tries = 0;
      const check = () => {
        if (solved.has(k)) return;
        const v = I.get();
        if (I.invalid(v)) { fbx.className = "fb bad"; fbx.innerHTML = I.invalidMsg ? tr(I.invalidMsg, I.invalidFa, I.invalidRu) : t.type === "pair" ? tr("Bitte x und y als Zahl eingeben.", "لطفاً x و y را به صورت عدد وارد کن.", "Введи x и y как числа.") : t.type === "choice" ? tr("Wähle eine Antwort.", "یک پاسخ انتخاب کن.", "Выбери ответ.") : tr("Bitte eine Zahl eingeben, z. B. -3 oder 2,5.", "لطفاً یک عدد وارد کن، مثلاً " + m("-3") + " یا " + m("2,5") + ".", "Введи число, например −3 или 2,5."); return; }
        tries++;
        if (I.ok(v)) { fbx.className = "fb ok"; fbx.innerHTML = tries === 1 ? tr("Richtig! 🎉", "درست است! 🎉", "Правильно! 🎉") : tr("Richtig, gut nachgedacht! 👍", "درست است، خوب فکر کردی! 👍", "Правильно, хорошо подумал(а)! 👍"); c.classList.add("done"); solved.add(k); if (tries === 1) first++; showSolution(c, false); I.lock(); }
        else { if (I.markWrong) I.markWrong(); fbx.className = "fb bad"; fbx.innerHTML = tries < 2 ? tr((t.hint || "Noch nicht.") + " Tipp: Drück auf „💡 Hilfe“ oder schau dir den Lösungsweg an.", "هنوز نه. راهنما: روی «💡 Hilfe» بزن یا راه‌حل («Lösungsweg zeigen») را ببین.", "Пока нет. Совет: нажми «💡 Hilfe» (помощь) или посмотри решение («Lösungsweg zeigen»).") : tr("Leider falsch. Schau dir die Hilfe oder den Lösungsweg an und versuch es dann nochmal.", "متأسفانه غلط است. راهنما یا راه‌حل را ببین و دوباره امتحان کن.", "К сожалению, неверно. Посмотри помощь или решение и попробуй ещё раз."); showSolution(c, false); }
        upd();
      };
      if (t.type === "choice") c._auto = () => { if (I.clearWrong) I.clearWrong(); check(); };
      c.querySelector(".chk").onclick = check;
      if (t.type === "choice") c.querySelector(".chk").hidden = true;
      if (I.enter) I.enter.onkeydown = e => { if (e.key === "Enter") check(); };
      box.appendChild(c);
    });
    nx.hidden = true; upd(); window.scrollTo(0, 0);
  }
  document.getElementById("again").onclick = round;
  round();
}

function runTest(n, A) {
  document.title = "AK " + n + " · Test";
  document.getElementById("back").href = "ak.html?ak=" + n; document.getElementById("back").textContent = "← Übungen zu AK " + n;
  document.getElementById("title").textContent = "Test zu AK " + n;
  const box = document.getElementById("tasks"), btn = document.getElementById("finish"), res = document.getElementById("result"), T = A.test.length;
  document.getElementById("tn").textContent = T;
  function round() {
    box.innerHTML = ""; res.innerHTML = ""; res.hidden = true; btn.hidden = false; delete btn.dataset.warned; btn.textContent = "Test auswerten";
    const set = []; const seen = new Set();
    A.test.forEach(l => { let t, g = 0; do { t = A.levels[l].gen(); } while (seen.has(t.q + JSON.stringify(t.ans)) && g++ < 50); seen.add(t.q + JSON.stringify(t.ans)); set.push(t); });
    const cards = set.map((t, k) => { const c = taskCard(t, k + 1, "test"); box.appendChild(c); return c; });
    btn.onclick = () => {
      const empty = cards.filter(c => !c._in.filled()).length;
      if (empty && !btn.dataset.warned) { btn.dataset.warned = 1; btn.textContent = empty + " Aufgabe(n) noch offen. Trotzdem auswerten?"; return; }
      let ok = 0;
      cards.forEach((c, k) => {
        const I = c._in, v = I.get(), fbx = c.querySelector(".fb"); I.lock();
        if (!I.invalid(v) && I.ok(v)) { ok++; fbx.className = "fb ok"; fbx.innerHTML = tr("Richtig", "درست", "Правильно"); c.classList.add("done"); }
        else { if (I.markWrong) I.markWrong(); fbx.className = "fb bad"; fbx.innerHTML = tr("Falsch. Richtig ist " + answerText(set[k]) + ".", "غلط. پاسخ درست: " + m(answerText(set[k])), "Неверно. Правильный ответ: " + answerText(set[k]) + "."); showSolution(c, false); }
      });
      btn.hidden = true;
      const best = store("ak" + n + "-test"); if (best === null || ok > best) store("ak" + n + "-test", ok);
      const q = ok / T;
      const msg = q >= .9 ? "Hervorragend! Du beherrschst AK " + n + ". 🏆" : q >= .7 ? "Gut gemacht! Schau dir die Fehler noch einmal an. 👍" : q >= .5 ? "Schon ordentlich. Übe die Stufen, bei denen du Fehler hattest, noch einmal." : "Übe die Stufen noch einmal und versuch den Test danach erneut. Du schaffst das! 💪";
      res.innerHTML = `<strong>${ok} von ${T} Punkten</strong><br>${msg}<br><button id="retest">Neuer Test</button> <a class="btn ghost" href="ak.html?ak=${n}">Zurück zur Übersicht</a>`;
      res.hidden = false; document.getElementById("retest").onclick = round; res.scrollIntoView({ behavior: "smooth" });
    };
    window.scrollTo(0, 0);
  }
  round();
}
