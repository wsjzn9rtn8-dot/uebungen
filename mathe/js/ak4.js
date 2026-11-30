// AK 4: Rationale Zahlen ordnen und vergleichen
(() => {
const cmp = (a, b) => same(a, b) ? "=" : a < b ? "<" : ">";
function why(a, b) {
  const c = cmp(a, b); if (c === "=") return "Beide Zahlen sind gleich groß.";
  const lo = Math.min(a, b);
  let s = f(lo) + " liegt auf der Zahlengerade weiter links, also ist " + f(lo) + " kleiner. ";
  if (a < 0 && b < 0) s += "Bei zwei negativen Zahlen ist die mit dem größeren Betrag die kleinere Zahl.";
  else if (a < 0 || b < 0) s += "Jede negative Zahl ist kleiner als jede positive Zahl.";
  return s;
}
function distinct(n, g) { const s = new Set(); let guard = 0; while (s.size < n && guard++ < 200) s.add(g()); return [...s]; }
const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
AK_DATA[4] = {
  sub: "Plus und Minus: Ich kann rationale Zahlen (ℚ) ordnen und vergleichen.",
  merke: ["Auf der Zahlengerade ist die Zahl weiter links immer die kleinere: −5 < −2 < 0 < 3.",
          "Jede negative Zahl ist kleiner als jede positive Zahl.",
          "Bei zwei negativen Zahlen ist die mit dem größeren Betrag kleiner: −8 < −3, denn −8 ist weiter weg von der 0.",
          "< heißt „kleiner als“, > heißt „größer als“. Die Spitze zeigt immer zur kleineren Zahl."],
  levels: [
  { title: "Ganze Zahlen vergleichen", tip: "Stell dir die Zahlengerade vor: Was weiter links liegt, ist kleiner.<br>Jede negative Zahl ist kleiner als jede positive.<br>Bei zwei negativen Zahlen: Die mit dem größeren Betrag ist kleiner (−9 < −2).<br>Die Spitze von < oder > zeigt zur kleineren Zahl.", info: "Setze <, > oder = ein.",
    gen() { let a = nz(-30, 30), b = Math.random() < .1 ? a : nz(-30, 30); if (Math.random() < .5 && a !== b) { a = -Math.abs(a); b = -Math.abs(b); }
      return { q: f(a) + " ☐ " + f(b), type: "choice", opts: ["<", ">", "="], ans: cmp(a, b), expl: why(a, b) + " Also: " + f(a) + " " + cmp(a, b) + " " + f(b) + "." }; } },
  { title: "Rationale Zahlen vergleichen", tip: "Vergleiche zuerst die Zahl vor dem Komma, dann die Stellen nach dem Komma.<br>Bei negativen Zahlen dreht es sich um: −2,5 ist kleiner als −2,4, weil −2,5 weiter links liegt.<br>Die Spitze von < oder > zeigt zur kleineren Zahl.", info: "Dezimalzahlen: Setze <, > oder = ein.",
    gen() { let a = r1(nz(-80, 80) / 10), b;
      const t = R(0, 2);
      if (t === 0) b = r2(a + pick([-1, 1]) * R(1, 9) / 100); else if (t === 1) b = -a; else b = r1(nz(-80, 80) / 10);
      if (Math.random() < .08) b = a;
      return { q: f(a) + " ☐ " + f(b), type: "choice", opts: ["<", ">", "="], ans: cmp(a, b), expl: why(a, b) + " Also: " + f(a) + " " + cmp(a, b) + " " + f(b) + "." }; } },
  { title: "Kleinste und größte Zahl", tip: "Suche zuerst die negativen Zahlen. Die kleinste Zahl ist die negative mit dem größten Betrag.<br>Die größte Zahl ist die positive Zahl mit dem größten Betrag.", info: "Finde die kleinste oder die größte Zahl.",
    gen() { const dec = Math.random() < .5, nums = distinct(5, () => dec ? r1(nz(-60, 60) / 10) : nz(-25, 25)), small = Math.random() < .5;
      const ans = small ? Math.min(...nums) : Math.max(...nums);
      return { q: "Welche Zahl ist die " + (small ? "kleinste" : "größte") + "?", type: "choice", opts: nums.map(f), ans: f(ans),
        expl: "Stell dir die Zahlen auf der Zahlengerade vor. " + (small ? "Die kleinste liegt ganz links: " : "Die größte liegt ganz rechts: ") + f(ans) + "." }; } },
  { title: "Ganze Zahlen ordnen", tip: "Fang mit den negativen Zahlen an: Die mit dem größten Betrag kommt zuerst.<br>Dann kommen die positiven Zahlen, von klein nach groß.<br>Vertippt? Drück auf „Neu anfangen“.", info: "Bringe die Zahlen in die richtige Reihenfolge.",
    gen() { const nums = distinct(5, () => nz(-30, 30)), desc = Math.random() < .25, s = nums.slice().sort((a, b) => desc ? b - a : a - b);
      return { q: "Ordne die Zahlen. " + (desc ? "Beginne mit der größten Zahl." : "Beginne mit der kleinsten Zahl."), type: "order", ans: nums, desc,
        expl: "Richtige Reihenfolge: " + s.map(f).join(desc ? " > " : " < ") + ". Negative Zahlen mit großem Betrag liegen ganz links." }; } },
  { title: "Rationale Zahlen ordnen", tip: "Sortiere erst nach der Zahl vor dem Komma, dann nach den Stellen danach.<br>Bei negativen Zahlen ist die mit dem größeren Betrag kleiner: −3,32 < −2,23.<br>Vertippt? Drück auf „Neu anfangen“.", info: "Dezimalzahlen in die richtige Reihenfolge bringen.",
    gen() { const base = R(-5, 3), nums = distinct(5, () => r2(base + R(-15, 15) / 10 + (Math.random() < .3 ? R(1, 9) / 100 : 0))).filter(x => x !== 0);
      while (nums.length < 4) nums.push(r1(base - nums.length)); const desc = Math.random() < .25, s = nums.slice().sort((a, b) => desc ? b - a : a - b);
      return { q: "Ordne die Zahlen. " + (desc ? "Beginne mit der größten Zahl." : "Beginne mit der kleinsten Zahl."), type: "order", ans: nums, desc,
        expl: "Richtige Reihenfolge: " + s.map(f).join(desc ? " > " : " < ") + ". Tipp: Vergleiche erst die ganzen Zahlen, dann die Stellen nach dem Komma. Bei negativen Zahlen gilt: größerer Betrag → kleinere Zahl." }; } },
  { title: "Temperaturen in einer Woche", tip: "Am kältesten = kleinste Zahl, am wärmsten = größte Zahl.<br>Bei Minusgraden: −3,5° ist kälter als −1,2°.", info: "Lies die Tabelle und vergleiche.",
    gen() { const temps = distinct(7, () => r1(R(-40, 30) / 10)); const cold = Math.random() < .5, v = cold ? Math.min(...temps) : Math.max(...temps), day = DAYS[temps.indexOf(v)];
      const tbl = `<table class="tt"><tr>${DAYS.map(d => `<th>${d.slice(0, 2)}</th>`).join("")}</tr><tr>${temps.map(t => `<td>${f(t)}°</td>`).join("")}</tr></table>`;
      return { q: "Luca hat eine Woche lang im Dezember die Temperatur gemessen. An welchem Tag war es am " + (cold ? "kältesten" : "wärmsten") + "?", pic: tbl, type: "choice", opts: DAYS, ans: day,
        expl: (cold ? "Die kleinste Temperatur ist " : "Die größte Temperatur ist ") + f(v) + " °C, gemessen am " + day + "." }; } }
  ],
  test: [0, 0, 1, 1, 2, 3, 4, 5, 1, 2]
};
})();
