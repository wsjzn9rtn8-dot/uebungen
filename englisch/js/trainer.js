// Vokabeltrainer: Karteikarten, Quiz, Lückensatz, Nochmal üben, Test
(() => {
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
// Sprache: Englisch (Standard) oder z. B. Französisch über window.SPRACHE
const SP = Object.assign({ code: "en", kurz: "EN", name: "Englisch", adj: "englische", voice: "en-GB", akzente: "" }, window.SPRACHE || {});
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\(.*?\)/g, "").replace(/[.!?,;:«»]/g, "").replace(/\s+/g, " ").trim();

const id = new URLSearchParams(location.search).get("liste") || Object.keys(LISTEN)[0];
const L = LISTEN[id]; if (!L) { location.href = "index.html"; return; }
const W = L.woerter.map((w, i) => ({ ...w, i }));
const PART = 8, NP = Math.ceil(W.length / PART);
const partWords = p => W.slice(p * PART, p * PART + PART);
const partLabel = p => (p * PART + 1) + "–" + Math.min(W.length, p * PART + PART);
let sel = store("vt-" + id + "-sel") || [0];
sel = sel.filter(p => p < NP); if (!sel.length) sel = [0];
const starKey = "vt-" + id + "-star", medalKey = "vt-" + id + "-orden";
const stars = () => new Set(store(starKey) || []);
const setStar = (i, on) => { const s = stars(); on ? s.add(i) : s.delete(i); store(starKey, [...s]); };
const medals = () => new Set(store(medalKey) || []);
const selWords = () => sel.slice().sort((a, b) => a - b).flatMap(partWords);
const selText = () => sel.length === NP ? "alle " + W.length + " Wörter" : "Wörter " + sel.slice().sort((a, b) => a - b).map(partLabel).join(", ");

// Vorlesen (Stimme des Geräts in der jeweiligen Sprache)
function speak(t) {
  try { const u = new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g, "")); u.lang = SP.voice; u.rate = .85;
    const vs = speechSynthesis.getVoices(), v = vs.find(v => v.lang.replace("_", "-").toLowerCase() === SP.voice.toLowerCase()) || vs.find(v => v.lang.toLowerCase().startsWith(SP.code)); if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
}
const spk = t => `<button class="spk" type="button" aria-label="Vorlesen" data-say="${esc(t)}">🔊</button>`;
document.addEventListener("click", e => { const b = e.target.closest(".spk"); if (b) { e.stopPropagation(); speak(b.dataset.say); } });

const view = $("#view");
function header(title, sub, right) {
  return `<div class="vhead"><button class="backbtn" type="button" aria-label="Zurück">‹</button><div><div class="vt">${title}</div>${sub ? `<div class="vs">${sub}</div>` : ""}</div><div class="vr">${right || ""}</div></div>`;
}
function wireBack() { const b = view.querySelector(".backbtn"); if (b) b.onclick = home; }
const bar = (k, n) => `<div class="pbar"><div style="width:${Math.round(k / n * 100)}%"></div></div>`;

// ---------- Startseite des Trainers ----------
function home() {
  document.title = L.titel + " · Vokabeltrainer";
  const st = stars(), md = medals(), words = selWords(), first = Math.min(...sel);
  view.innerHTML = `
    <a class="back" href="index.html">← ${SP.name}</a>
    <h1>${esc(L.titel)}</h1>
    <div class="hero">
      <div class="hk">${sel.length === 1 ? "Teil " + (first + 1) + " von " + NP : sel.length === NP ? "Alle Teile" : sel.length + " Teile gewählt"}</div>
      <div class="ht">${sel.length === NP ? "Alle " + W.length + " Wörter" : "Wörter " + sel.slice().sort((a, b) => a - b).map(partLabel).join(", ") + " von " + W.length}</div>
      <div class="emo">${words.map(w => `<span title="${esc(w.en)}">${w.e}</span>`).join("")}</div>
      <div class="hrow"><span>Teile wählen (auch mehrere)</span><button class="chip all ${sel.length === NP ? "on" : ""}" type="button">Alle</button></div>
      <div class="parts">${Array.from({ length: NP }, (_, p) => `<button class="chip part ${sel.includes(p) ? "on" : ""}" data-p="${p}" type="button">${partLabel(p)}</button>`).join("")}</div>
      <div class="medals">${Array.from({ length: NP }, (_, p) => `<span class="medal ${md.has(p) ? "won" : ""}" title="Teil ${partLabel(p)}">🏅</span>`).join("")} <span>${md.size} von ${NP} Orden</span></div>
      <button class="go" type="button">Los geht's</button>
      <div class="hint2">Einen Orden bekommst du, wenn du im Test alle Wörter eines Teils richtig hast.</div>
    </div>
    <div class="modes">
      <button class="mode" data-m="cards" type="button"><span>🗂️</span>Karteikarten</button>
      <button class="mode" data-m="quiz" type="button"><span>❓</span>Quiz</button>
      <button class="mode" data-m="gap" type="button"><span>✏️</span>Lückensatz</button>
      <button class="mode test" data-m="test" type="button"><span>🏁</span>Test</button>
    </div>
    <button class="card again" type="button"><div class="arow"><strong>⭐ Nochmal üben</strong><span>${st.size} von ${W.length}</span></div>${bar(st.size, W.length)}<div class="tag">${st.size ? "Tippe hier, um nur diese Wörter zu üben." : "Wörter, die du nicht wusstest, landen hier."}</div></button>
    <button class="allw" type="button">Alle Wörter</button>`;
  view.querySelectorAll(".part").forEach(b => b.onclick = () => { const p = +b.dataset.p; sel = sel.includes(p) ? sel.filter(x => x !== p) : [...sel, p]; if (!sel.length) sel = [p]; store("vt-" + id + "-sel", sel); home(); });
  view.querySelector(".all").onclick = () => { sel = sel.length === NP ? [0] : Array.from({ length: NP }, (_, p) => p); store("vt-" + id + "-sel", sel); home(); };
  view.querySelector(".go").onclick = () => cards(selWords(), "Karteikarten");
  view.querySelectorAll(".mode").forEach(b => b.onclick = () => { const m = b.dataset.m, w = selWords(); m === "cards" ? cards(w, "Karteikarten") : m === "quiz" ? quiz(w) : m === "gap" ? gap(w) : test(w); });
  view.querySelector(".again").onclick = () => { const w = W.filter(x => stars().has(x.i)); if (w.length) cards(w, "Nochmal üben"); };
  view.querySelector(".allw").onclick = list;
  window.scrollTo(0, 0);
}

// ---------- Karteikarten ----------
let dir = store("vt-dir") || "en";
function cards(words, title) {
  let deck = shuffle(words), k = 0, known = 0;
  function show() {
    if (k >= deck.length) return done();
    const w = deck[k], front = dir === "en" ? w.en : w.de, back = dir === "en" ? w.de : w.en, starred = stars().has(w.i);
    view.innerHTML = header(title, esc(L.titel) + " · " + selText(), (k + 1) + " / " + deck.length) + bar(k, deck.length) + `
      <div class="toolbar"><div class="seg"><button data-d="en" class="${dir === "en" ? "on" : ""}" type="button">${SP.kurz} → DE</button><button data-d="de" class="${dir === "de" ? "on" : ""}" type="button">DE → ${SP.kurz}</button></div>
      <button class="starbtn ${starred ? "on" : ""}" type="button">${starred ? "★" : "☆"} Nochmal üben</button></div>
      <div class="flip" tabindex="0"><div class="fi">
        <div class="face front">${spk(w.en)}<div class="emo1">${w.e}</div><div class="word">${esc(front)}</div>${w.note ? `<div class="note">${esc(w.note)}</div>` : ""}<div class="turn">↻ Tippen zum Umdrehen</div></div>
        <div class="face back">${spk(w.en)}<div class="word">${esc(back)}</div><div class="ipa">${esc(w.ipa)}</div><div class="ex">${esc(w.s.replace("___", w.gap || w.en))}</div><div class="turn">↻ Tippen zum Umdrehen</div></div>
      </div></div>
      <div class="kn"><button class="ghost no" type="button">Wusste ich nicht</button><button class="yes" type="button">Wusste ich</button></div>`;
    wireBack();
    const fl = view.querySelector(".flip");
    fl.onclick = e => { if (!e.target.closest(".spk")) fl.classList.toggle("flipped"); };
    view.querySelectorAll(".seg button").forEach(b => b.onclick = () => { dir = b.dataset.d; store("vt-dir", dir); show(); });
    view.querySelector(".starbtn").onclick = () => { setStar(w.i, !stars().has(w.i)); show(); };
    view.querySelector(".no").onclick = () => { setStar(w.i, true); k++; show(); };
    view.querySelector(".yes").onclick = () => { known++; if (title === "Nochmal üben") setStar(w.i, false); k++; show(); };
    if (dir === "en" && k === 0 && !show.spoke) { show.spoke = true; }
  }
  function done() {
    view.innerHTML = header(title, esc(L.titel) + " · " + selText(), "") + `<div class="card result"><strong>${known} von ${deck.length} gewusst</strong><br>${known === deck.length ? "Super! Jetzt kannst du das Quiz oder den Test probieren. 🎉" : "Die Wörter, die du nicht wusstest, findest du unter „⭐ Nochmal üben“."}
      <div class="btnrow"><button class="again2" type="button">Nochmal</button><button class="ghost home2" type="button">Zur Übersicht</button></div></div>`;
    wireBack(); view.querySelector(".again2").onclick = () => cards(title === "Nochmal üben" ? W.filter(x => stars().has(x.i)) : words, title); view.querySelector(".home2").onclick = home;
  }
  show(); window.scrollTo(0, 0);
}

// ---------- Quiz (Bedeutung wählen) ----------
function quiz(words) {
  const qs = shuffle(words), N = qs.length; let k = 0, ok = 0;
  function show() {
    if (k >= N) return end();
    const w = qs[k], en2de = Math.random() < .5, pool = shuffle(W.filter(x => x.i !== w.i && x.de !== w.de && x.en !== w.en)).slice(0, 3), opts = shuffle([w, ...pool]);
    view.innerHTML = header("Quiz", esc(L.titel) + " · " + selText(), (k + 1) + " / " + N) + bar(k, N) + `
      <div class="card qcard"><div class="qk">${en2de ? "Was heißt das auf Deutsch?" : "Was heißt das auf " + SP.name + "?"}</div>
      <div class="qw">${en2de ? spk(w.en) : ""}${esc(en2de ? w.en : w.de)}</div></div>
      <div class="opts">${opts.map(o => `<button class="opt2" type="button" data-i="${o.i}">${esc(en2de ? o.de : o.en)}</button>`).join("")}</div><div class="fb2"></div>`;
    wireBack();
    let tried = false;
    view.querySelectorAll(".opt2").forEach(b => b.onclick = () => {
      if (b.disabled) return; const right = +b.dataset.i === w.i;
      if (right) { b.classList.add("right"); if (!tried) ok++; view.querySelectorAll(".opt2").forEach(x => x.disabled = true); if (!en2de) speak(w.en);
        view.querySelector(".fb2").innerHTML = `<div class="okmsg">${tried ? "Jetzt stimmt's!" : "Richtig! 🎉"}</div><button class="nextq" type="button">Weiter →</button>`; view.querySelector(".nextq").onclick = () => { k++; show(); }; }
      else { b.classList.add("wrongx"); b.disabled = true; if (!tried) { tried = true; setStar(w.i, true); } view.querySelector(".fb2").innerHTML = `<div class="badmsg">Leider falsch. Versuch es nochmal. Das Wort kommt zu „⭐ Nochmal üben“.</div>`; }
    });
  }
  function end() {
    view.innerHTML = header("Quiz", esc(L.titel), "") + `<div class="card result"><strong>${ok} von ${N} beim ersten Versuch richtig</strong><br>${ok === N ? "Perfekt! 🏆" : "Übe die Wörter unter „⭐ Nochmal üben“."}
      <div class="btnrow"><button class="again2" type="button">Neues Quiz</button><button class="ghost home2" type="button">Zur Übersicht</button></div></div>`;
    wireBack(); view.querySelector(".again2").onclick = () => quiz(words); view.querySelector(".home2").onclick = home;
  }
  show(); window.scrollTo(0, 0);
}

// ---------- Lückensatz ----------
function gap(words) {
  const qs = shuffle(words), N = qs.length; let k = 0, ok = 0;
  const overlap = (a, b) => { const A = norm(a).split(" "), B = norm(b).split(" "); return A.some(x => x.length > 3 && B.includes(x)); };
  function show() {
    if (k >= N) return end();
    const w = qs[k], ans = w.gap || w.en, pool = shuffle(W.filter(x => x.i !== w.i && !overlap(x.en, ans))).slice(0, 3), opts = shuffle([w, ...pool]);
    const [a, b] = w.s.split("___");
    view.innerHTML = header("Lückensatz", esc(L.titel) + " · " + selText(), (k + 1) + " / " + N) + bar(k, N) + `
      <div class="card qcard"><div class="qk">Welches Wort fehlt?</div><div class="sent">${esc(a)}<span class="blank">&nbsp;</span>${esc(b)}</div><div class="tipp">Tipp: ${esc(w.de)}</div></div>
      <div class="opts">${opts.map(o => `<button class="opt2" type="button" data-i="${o.i}">${esc(o.gap || o.en)}</button>`).join("")}</div><div class="fb2"></div>`;
    wireBack();
    let tried = false;
    view.querySelectorAll(".opt2").forEach(btn => btn.onclick = () => {
      if (btn.disabled) return;
      if (+btn.dataset.i === w.i) { btn.classList.add("right"); if (!tried) ok++; view.querySelectorAll(".opt2").forEach(x => x.disabled = true);
        const full = w.s.replace("___", ans); view.querySelector(".blank").textContent = ans; view.querySelector(".blank").classList.add("filled"); speak(full);
        view.querySelector(".fb2").innerHTML = `<div class="okmsg">${tried ? "Jetzt stimmt's!" : "Richtig! 🎉"} ${spk(full)}</div><button class="nextq" type="button">Weiter →</button>`; view.querySelector(".nextq").onclick = () => { k++; show(); }; }
      else { btn.classList.add("wrongx"); btn.disabled = true; if (!tried) { tried = true; setStar(w.i, true); } view.querySelector(".fb2").innerHTML = `<div class="badmsg">Passt nicht. Lies den Tipp und versuch es nochmal.</div>`; }
    });
  }
  function end() {
    view.innerHTML = header("Lückensatz", esc(L.titel), "") + `<div class="card result"><strong>${ok} von ${N} beim ersten Versuch richtig</strong><br>${ok === N ? "Perfekt! 🏆" : "Übe die Wörter unter „⭐ Nochmal üben“."}
      <div class="btnrow"><button class="again2" type="button">Nochmal</button><button class="ghost home2" type="button">Zur Übersicht</button></div></div>`;
    wireBack(); view.querySelector(".again2").onclick = () => gap(words); view.querySelector(".home2").onclick = home;
  }
  show(); window.scrollTo(0, 0);
}

// ---------- Test (Fremdsprache schreiben) ----------
function test(words) {
  const qs = shuffle(words), N = qs.length;
  view.innerHTML = header("Test", esc(L.titel) + " · " + selText(), N + " Wörter") + `
    <p class="sub">Schreibe das ${SP.adj} Wort. Groß- und Kleinschreibung ist egal.${SP.akzente ? " Für Buchstaben mit Akzent kannst du die Knöpfe unter dem Feld benutzen." : ""} Ob du richtig liegst, siehst du erst, wenn du auf „Test auswerten“ drückst.</p>
    ${qs.map((w, k) => `<div class="card task trow"><div class="q">${k + 1}) ${esc(w.de)} <span class="emo2">${w.e}</span></div><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="auf ${SP.name}">${SP.akzente ? `<div class="akz">${[...SP.akzente].map(c => `<button type="button" class="ak">${c}</button>`).join("")}</div>` : ""}<div class="fb"></div></div>`).join("")}
    <div class="btnrow"><button id="eval" type="button">Test auswerten</button></div><div class="card result" id="tres" hidden></div>`;
  wireBack();
  const rows = [...view.querySelectorAll(".trow")], btn = view.querySelector("#eval");
  view.querySelectorAll(".ak").forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => { const inp = b.closest(".trow").querySelector("input"); if (inp.readOnly) return;
    const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a; inp.value = inp.value.slice(0, a) + b.textContent + inp.value.slice(z); inp.focus(); inp.setSelectionRange(a + 1, a + 1); }; });
  btn.onclick = () => {
    const empty = rows.filter(r => !r.querySelector("input").value.trim()).length;
    if (empty && !btn.dataset.w) { btn.dataset.w = 1; btn.textContent = empty + " Wort/Wörter noch leer. Trotzdem auswerten?"; return; }
    let ok = 0; const wrongParts = new Set();
    rows.forEach((r, k) => { const w = qs[k], inp = r.querySelector("input"), v = norm(inp.value), sol = [w.en, ...(w.alt || [])].map(norm), exact = sol.includes(v), good = exact || (SP.akzente && sol.map(plain).includes(plain(v))); inp.readOnly = true;
      const fb = r.querySelector(".fb");
      if (good) { ok++; fb.className = "fb ok"; fb.innerHTML = exact ? "Richtig" : "Richtig. Achte auf die Akzente: <strong>" + esc(w.en) + "</strong>"; r.classList.add("done"); }
      else { wrongParts.add(Math.floor(w.i / PART)); setStar(w.i, true); fb.className = "fb bad"; fb.innerHTML = "Richtig ist: <strong>" + esc(w.en) + "</strong> " + spk(w.en); } });
    // Orden: ein Teil ist geschafft, wenn alle seine Wörter im Test vorkamen und richtig waren
    const md = medals(), newM = []; sel.forEach(p => { if (!wrongParts.has(p) && !md.has(p)) { md.add(p); newM.push(p); } }); store(medalKey, [...md]);
    btn.hidden = true; const res = view.querySelector("#tres"); res.hidden = false;
    const q = ok / N, msg = q >= .9 ? "Hervorragend! 🏆" : q >= .7 ? "Gut gemacht! 👍" : q >= .5 ? "Schon ordentlich. Übe die falschen Wörter noch einmal." : "Übe noch etwas mit Karteikarten und Quiz, dann klappt es. 💪";
    res.innerHTML = `<strong>${ok} von ${N} Wörtern richtig</strong><br>${msg}${newM.length ? "<br>🏅 Neuer Orden für Teil " + newM.map(partLabel).join(", ") + "!" : ""}<br>Falsche Wörter stehen jetzt unter „⭐ Nochmal üben“.
      <div class="btnrow"><button class="again2" type="button">Neuer Test</button><button class="ghost home2" type="button">Zur Übersicht</button></div>`;
    res.querySelector(".again2").onclick = () => test(words); res.querySelector(".home2").onclick = home; res.scrollIntoView({ behavior: "smooth" });
  };
  window.scrollTo(0, 0);
}

// ---------- Alle Wörter ----------
function list() {
  view.innerHTML = header("Alle Wörter", esc(L.titel), W.length + " Wörter") + `<div class="wlist">${W.map(w => `<div class="wl">${spk(w.en)}<div><strong>${esc(w.en)}</strong> <span class="ipa">${esc(w.ipa)}</span><br>${esc(w.de)}</div><span class="emo2">${w.e}</span></div>`).join("")}</div>`;
  wireBack(); window.scrollTo(0, 0);
}

home();
})();
