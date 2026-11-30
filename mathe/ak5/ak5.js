// Übungen zu AK 5: Rationale Zahlen addieren und subtrahieren
// Aufgaben werden zufällig erzeugt, jede Runde mit neuen Zahlen.
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const nz = (a, b) => { let x; do { x = R(a, b); } while (x === 0); return x; };
const pick = arr => arr[R(0, arr.length - 1)];
const r1 = x => Math.round(x * 10) / 10;
const f = n => { n = r1(n); return (n < 0 ? "−" : "") + String(Math.abs(n)).replace(".", ","); };
const fb = n => n < 0 ? "(" + f(n) + ")" : (Math.random() < .5 ? "(+" + f(n) + ")" : f(n)); // Zahl als 2. Summand
const sb = n => n < 0 ? "(" + f(n) + ")" : "(+" + f(n) + ")";

// Aufgaben vom Papier-Übungsblatt, die online nicht vorkommen sollen
const PAPER = new Set(["7+-1","11--2","-4+9","-3-5","-6--8","5+-12","-5.1--2.1","-5.1-2.1","3.4+-5.6","-2.5+-1.5","0.8--1.7","-7.3--7.3"]);

function expl2(a, op, b, res) {
  // Erklärung für a op b
  const eff = op === "+" ? b : -b;
  let s = "";
  if (op === "−" && b < 0) s += f(a) + " − (" + f(b) + ") = " + f(a) + " + " + f(-b) + ". Minus eine negative Zahl wird zu plus. ";
  else if (op === "+" && b < 0) s += f(a) + " + (" + f(b) + ") = " + f(a) + " − " + f(-b) + ". Eine negative Zahl addieren heißt ihren Betrag abziehen. ";
  s += "Start bei " + f(a) + ", dann " + f(Math.abs(eff)) + (eff >= 0 ? " nach rechts" : " nach links") + ". Ergebnis: " + f(res) + ".";
  return s;
}

function binTask(a, op, b, showBrackets) {
  const res = r1(op === "+" ? a + b : a - b);
  const key = a + (op === "+" ? "+" : "-") + b;
  const q = f(a) + " " + op + " " + (showBrackets === "always" ? sb(b) : showBrackets ? fb(b) : f(b));
  return { q: q + " =", ans: res, expl: expl2(a, op, b, res), line: [a, op === "+" ? b : -b], key };
}

const LEVELS = [
 { title: "Stufe 1: Aufzug und Thermometer", info: "Ganze Zahlen anschaulich: Rechne mit Etagen und Temperaturen.",
   gen() {
     const t = R(0, 3);
     if (t === 0) { // Aufzug: Ausstieg
       const a = R(-6, 17); let d; do { d = nz(-15, 15); } while (a + d < -6 || a + d > 17);
       return { q: "Du steigst in Etage " + f(a) + " in den Aufzug und fährst " + f(Math.abs(d)) + " Etagen " + (d > 0 ? "nach oben" : "nach unten") + ". In welcher Etage steigst du aus?", ans: a + d,
         expl: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". Etagen unter der Erde sind negativ, das Erdgeschoss ist 0.", line: [a, d] };
     }
     if (t === 1) { // Aufzug: Fahrt gesucht
       const a = R(-6, 17); let e; do { e = R(-6, 17); } while (e === a);
       return { q: "Der Aufzug fährt von Etage " + f(a) + " nach Etage " + f(e) + ". Wie viele Etagen fährt er? Schreibe + für aufwärts und − für abwärts.", ans: e - a,
         expl: "Fahrt = Ausstieg − Einstieg = " + f(e) + " − " + sb(a) + " = " + f(e - a) + ". " + (e > a ? "Er fährt aufwärts, also positiv." : "Er fährt abwärts, also negativ."), line: [a, e - a] };
     }
     if (t === 2) { // Temperatur steigt/fällt
       const a = R(-12, 10); const d = nz(-9, 9);
       return { q: "Morgens sind es " + f(a) + " °C. Bis mittags " + (d > 0 ? "steigt" : "fällt") + " die Temperatur um " + f(Math.abs(d)) + " Grad. Wie warm ist es mittags (in °C)?", ans: a + d,
         expl: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". " + (d > 0 ? "Steigen heißt: auf dem Thermometer nach oben." : "Fallen heißt: auf dem Thermometer nach unten."), line: [a, d] };
     }
     // Temperaturunterschied
     const a = R(-15, 5); let b; do { b = R(-10, 12); } while (b <= a);
     return { q: "Nachts sind es " + f(a) + " °C, tagsüber " + f(b) + " °C. Um wie viel Grad ist es tagsüber wärmer?", ans: b - a,
       expl: f(b) + " − " + sb(a) + " = " + f(b - a) + ". Zähle die Schritte auf dem Thermometer von " + f(a) + " bis " + f(b) + ".", line: [a, b - a] };
   } },
 { title: "Stufe 2: Ganze Zahlen im Kopf", info: "Aufgaben wie −7 + 4 oder 3 − 9, ohne Klammern.",
   gen() { let a, b, op, t; do { a = nz(-20, 20); b = R(1, 20); op = pick(["+", "−"]); t = binTask(a, op, b, false); } while (PAPER.has(t.key) || t.ans === 0 && Math.random() < .7); return t; } },
 { title: "Stufe 3: Ganze Zahlen mit Klammern", info: "Plus und Minus mit negativen Zahlen in Klammern, z. B. 4 − (−6).",
   gen() { let a, b, op, t; do { a = nz(-20, 20); b = nz(-20, 20); if (Math.random() < .7) b = -Math.abs(b); op = pick(["+", "−"]); t = binTask(a, op, b, "always"); } while (PAPER.has(t.key)); return t; } },
 { title: "Stufe 4: Dezimalzahlen", info: "Rationale Zahlen mit einer Stelle nach dem Komma, z. B. −3,1 + 1,2.",
   gen() { let a, b, op, t; do { a = r1(nz(-99, 99) / 10); b = r1(nz(-99, 99) / 10); op = pick(["+", "−"]); const br = b < 0 || Math.random() < .3; t = binTask(a, op, b < 0 ? b : b, br ? "always" : false); } while (PAPER.has(t.key) || Number.isInteger(a) && Number.isInteger(b)); return t; } },
 { title: "Stufe 5: Gemischt und Knobeln", info: "Drei Zahlen hintereinander und Aufgaben mit Lücke.",
   gen() {
     if (Math.random() < .5) { // drei Glieder
       let a, b, c, o1, o2, x, y, key;
       do {
         const dec = Math.random() < .35;
         const g = () => dec ? r1(nz(-60, 60) / 10) : nz(-15, 15);
         a = g(); b = g(); c = g(); o1 = pick(["+", "−"]); o2 = pick(["+", "−"]);
         x = r1(o1 === "+" ? a + b : a - b); y = r1(o2 === "+" ? x + c : x - c);
         key = [a, o1, b, o2, c].join("");
       } while (key === "4−-3+-10");
       return { q: f(a) + " " + o1 + " " + sb(b) + " " + o2 + " " + sb(c) + " =", ans: y,
         expl: "Schritt für Schritt von links: " + f(a) + " " + o1 + " " + sb(b) + " = " + f(x) + ", dann " + f(x) + " " + o2 + " " + sb(c) + " = " + f(y) + "." };
     }
     // Lücke
     const a = nz(-15, 15), x = nz(-15, 15), op = pick(["+", "−"]);
     const res = op === "+" ? a + x : a - x;
     return { q: f(a) + " " + op + " ☐ = " + f(res) + ". Welche Zahl gehört in die Lücke?", ans: x,
       expl: op === "+" ? "Gesucht ist, was man zu " + f(a) + " addieren muss: " + f(res) + " − " + sb(a) + " = " + f(x) + ". Probe: " + f(a) + " + " + sb(x) + " = " + f(res) + "."
                        : "Gesucht ist, was man von " + f(a) + " abziehen muss: " + f(a) + " − " + sb(res) + " = " + f(x) + ". Probe: " + f(a) + " − " + sb(x) + " = " + f(res) + "." };
   } }
];

function makeSet(gen, n) {
  const out = [], seen = new Set();
  let guard = 0;
  while (out.length < n && guard++ < 500) { const t = gen(); if (!seen.has(t.q)) { seen.add(t.q); out.push(t); } }
  return out;
}

function parse(s) {
  s = s.trim().replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(",", ".").replace(/°c?$/i, "");
  if (!/^[+-]?\d+(\.\d+)?$/.test(s)) return null;
  return parseFloat(s);
}
const same = (a, b) => Math.abs(a - b) < 1e-9;

// Zahlengerade als SVG: Start s, Sprung d
function numberLine(s, d) {
  const e = r1(s + d), lo = Math.floor(Math.min(s, e, 0)) - 1, hi = Math.ceil(Math.max(s, e, 0)) + 1, span = hi - lo;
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

function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

function taskCard(t, i, mode) {
  const c = document.createElement("div"); c.className = "card task";
  c.innerHTML = `<div class="q">${i}) ${t.q}</div>
    <div class="row"><button class="ghost pm" type="button" aria-label="Vorzeichen wechseln">±</button><input autocomplete="off" aria-label="Ergebnis Aufgabe ${i}" placeholder="Ergebnis">${mode === "test" ? "" : "<button class='chk'>Prüfen</button>"}</div>
    <div class="fb"></div><div class="expl"><button class="ghost reveal">Lösungsweg zeigen</button><div class="sol" hidden>Lösung: <strong>${f(t.ans)}</strong><br>${t.expl}${t.line ? numberLine(t.line[0], t.line[1]) : ""}</div></div>`;
  const inp = c.querySelector("input"), pm = c.querySelector(".pm");
  pm.onclick = () => { const v = inp.value.trim(); inp.value = /^[-−]/.test(v) ? v.replace(/^[-−]/, "") : "-" + v; inp.focus(); };
  c.querySelector(".reveal").onclick = e => { c.querySelector(".sol").hidden = false; e.target.hidden = true; };
  return c;
}

function showSolution(c, open) { const ex = c.querySelector(".expl"); ex.classList.add("show"); if (open) { c.querySelector(".sol").hidden = false; c.querySelector(".reveal").hidden = true; } }

function runLevel(L, idx) {
  document.getElementById("title").textContent = L.title;
  document.getElementById("info").textContent = L.info;
  const box = document.getElementById("tasks"), score = document.getElementById("score");
  function round() {
    box.innerHTML = ""; const set = makeSet(L.gen, 10), solved = new Set(); let firstTry = 0;
    const upd = () => {
      score.textContent = solved.size + " von 10 richtig";
      if (solved.size === 10) {
        score.textContent = "Geschafft! " + firstTry + " von 10 beim ersten Versuch richtig.";
        const best = store("ak5-s" + idx) || 0; if (firstTry > best) store("ak5-s" + idx, firstTry);
        document.getElementById("next").hidden = false;
      }
    };
    set.forEach((t, k) => {
      const c = taskCard(t, k + 1, "ueben"), inp = c.querySelector("input"), fbx = c.querySelector(".fb"); let tries = 0;
      const check = () => {
        if (solved.has(k)) return;
        const v = parse(inp.value);
        if (v === null) { fbx.className = "fb bad"; fbx.textContent = "Bitte eine Zahl eingeben, z. B. -3 oder 2,5."; return; }
        tries++;
        if (same(v, t.ans)) { fbx.className = "fb ok"; fbx.textContent = tries === 1 ? "Richtig! 🎉" : "Richtig, gut nachgedacht! 👍"; c.classList.add("done"); solved.add(k); if (tries === 1) firstTry++; showSolution(c, false); inp.readOnly = true; }
        else { fbx.className = "fb bad"; fbx.textContent = tries < 2 ? "Noch nicht. Prüfe das Vorzeichen und versuch es nochmal." : "Leider falsch. Versuch es weiter oder schau dir den Lösungsweg an."; if (tries >= 2) showSolution(c, false); }
        upd();
      };
      c.querySelector(".chk").onclick = check; inp.onkeydown = e => { if (e.key === "Enter") check(); };
      box.appendChild(c);
    });
    document.getElementById("next").hidden = true; upd(); window.scrollTo(0, 0);
  }
  document.getElementById("again").onclick = round;
  round();
}

function runTest() {
  const box = document.getElementById("tasks"), btn = document.getElementById("finish"), res = document.getElementById("result");
  function round() {
    box.innerHTML = ""; res.innerHTML = ""; res.hidden = true; btn.hidden = false;
    const set = [0, 1, 1, 2, 2, 3, 3, 4, 4, 4].map(l => LEVELS[l].gen());
    const cards = set.map((t, k) => { const c = taskCard(t, k + 1, "test"); box.appendChild(c); return c; });
    btn.onclick = () => {
      const empty = cards.filter(c => c.querySelector("input").value.trim() === "").length;
      if (empty && !btn.dataset.warned) { btn.dataset.warned = 1; btn.textContent = empty + " Aufgabe(n) leer. Trotzdem auswerten?"; return; }
      let ok = 0;
      cards.forEach((c, k) => {
        const inp = c.querySelector("input"), v = parse(inp.value), fbx = c.querySelector(".fb"); inp.readOnly = true; c.querySelector(".pm").disabled = true;
        if (v !== null && same(v, set[k].ans)) { ok++; fbx.className = "fb ok"; fbx.textContent = "Richtig"; c.classList.add("done"); }
        else { fbx.className = "fb bad"; fbx.textContent = "Falsch. Richtig ist " + f(set[k].ans) + "."; showSolution(c, false); }
      });
      btn.hidden = true; delete btn.dataset.warned; btn.textContent = "Test auswerten";
      const best = store("ak5-test") || 0; if (ok > best) store("ak5-test", ok);
      const msg = ok >= 9 ? "Hervorragend! Du beherrschst AK 5. 🏆" : ok >= 7 ? "Gut gemacht! Schau dir die Fehler noch einmal an. 👍" : ok >= 5 ? "Schon ordentlich. Übe die Stufen, bei denen du Fehler hattest, noch einmal." : "Übe die Stufen noch einmal und versuch den Test danach erneut. Du schaffst das! 💪";
      res.innerHTML = `<strong>${ok} von 10 Punkten</strong><br>${msg}<br><button id="retest">Neuer Test</button>`;
      res.hidden = false; document.getElementById("retest").onclick = round; res.scrollIntoView({ behavior: "smooth" });
    };
    window.scrollTo(0, 0);
  }
  round();
}
