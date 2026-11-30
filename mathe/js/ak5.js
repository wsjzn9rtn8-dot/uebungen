// AK 5: Rationale Zahlen addieren und subtrahieren
(() => {
const fb = n => n < 0 ? "(" + f(n) + ")" : (Math.random() < .5 ? "(+" + f(n) + ")" : f(n));
// Aufgaben vom Papier-Übungsblatt, die online nicht vorkommen sollen
const PAPER = new Set(["7+-1","11--2","-4+9","-3-5","-6--8","5+-12","-5.1--2.1","-5.1-2.1","3.4+-5.6","-2.5+-1.5","0.8--1.7","-7.3--7.3"]);
function expl2(a, op, b, res) {
  const eff = op === "+" ? b : -b; let s = "";
  if (op === "−" && b < 0) s += f(a) + " − (" + f(b) + ") = " + f(a) + " + " + f(-b) + ". Minus eine negative Zahl wird zu plus. ";
  else if (op === "+" && b < 0) s += f(a) + " + (" + f(b) + ") = " + f(a) + " − " + f(-b) + ". Eine negative Zahl addieren heißt ihren Betrag abziehen. ";
  s += "Start bei " + f(a) + ", dann " + f(Math.abs(eff)) + (eff >= 0 ? " nach rechts" : " nach links") + ". Ergebnis: " + f(res) + ".";
  return s;
}
function binTask(a, op, b, br) {
  const res = r1(op === "+" ? a + b : a - b), key = a + (op === "+" ? "+" : "-") + b;
  const q = f(a) + " " + op + " " + (br === "always" ? sb(b) : br ? fb(b) : f(b));
  return { q: q + " =", ans: res, expl: expl2(a, op, b, res), line: [a, op === "+" ? b : -b], key };
}
AK_DATA[5] = {
  sub: "Plus und Minus: Ich kann ganze Zahlen (ℤ) anschaulich addieren und subtrahieren. Ich kann rationale Zahlen (ℚ) addieren und subtrahieren.",
  merke: ["Eine Zahl subtrahieren heißt ihre Gegenzahl addieren: a − (−b) = a + b",
          "Eine negative Zahl addieren heißt ihren Betrag subtrahieren: a + (−b) = a − b",
          "Auf der Zahlengerade: positive Zahl addieren → nach rechts, negative Zahl addieren → nach links."],
  levels: [
  { title: "Aufzug und Thermometer", tip: "Nach oben oder wärmer → plus rechnen. Nach unten oder kälter → minus rechnen.<br>Etagen unter dem Erdgeschoss und Minusgrade sind negative Zahlen.<br>Bei „Wie viele Etagen“ oder „Um wie viel wärmer“: Ziel minus Start.", info: "Ganze Zahlen anschaulich: Rechne mit Etagen und Temperaturen.",
    gen() {
      const t = R(0, 3);
      if (t === 0) { const a = R(-6, 17); let d; do { d = nz(-15, 15); } while (a + d < -6 || a + d > 17);
        return { q: "Du steigst in Etage " + f(a) + " in den Aufzug und fährst " + f(Math.abs(d)) + " Etagen " + (d > 0 ? "nach oben" : "nach unten") + ". In welcher Etage steigst du aus?", ans: a + d,
          expl: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". Etagen unter der Erde sind negativ, das Erdgeschoss ist 0.", line: [a, d] }; }
      if (t === 1) { const a = R(-6, 17); let e; do { e = R(-6, 17); } while (e === a);
        return { q: "Der Aufzug fährt von Etage " + f(a) + " nach Etage " + f(e) + ". Wie viele Etagen fährt er? Schreibe + für aufwärts und − für abwärts.", ans: e - a,
          expl: "Fahrt = Ausstieg − Einstieg = " + f(e) + " − " + sb(a) + " = " + f(e - a) + ". " + (e > a ? "Er fährt aufwärts, also positiv." : "Er fährt abwärts, also negativ."), line: [a, e - a] }; }
      if (t === 2) { const a = R(-12, 10), d = nz(-9, 9);
        return { q: "Morgens sind es " + f(a) + " °C. Bis mittags " + (d > 0 ? "steigt" : "fällt") + " die Temperatur um " + f(Math.abs(d)) + " Grad. Wie warm ist es mittags (in °C)?", ans: a + d,
          expl: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". " + (d > 0 ? "Steigen heißt: auf dem Thermometer nach oben." : "Fallen heißt: auf dem Thermometer nach unten."), line: [a, d] }; }
      const a = R(-15, 5); let b; do { b = R(-10, 12); } while (b <= a);
      return { q: "Nachts sind es " + f(a) + " °C, tagsüber " + f(b) + " °C. Um wie viel Grad ist es tagsüber wärmer?", ans: b - a,
        expl: f(b) + " − " + sb(a) + " = " + f(b - a) + ". Zähle die Schritte auf dem Thermometer von " + f(a) + " bis " + f(b) + ".", line: [a, b - a] };
    } },
  { title: "Ganze Zahlen im Kopf", tip: "Stell dich auf die erste Zahl auf der Zahlengerade.<br>+ heißt nach rechts gehen, − heißt nach links gehen.<br>Beispiel: −3 + 5: von −3 aus 5 nach rechts → 2.", info: "Aufgaben wie −7 + 4 oder 3 − 9, ohne Klammern.",
    gen() { let t; do { const a = nz(-20, 20), b = R(1, 20), op = pick(["+", "−"]); t = binTask(a, op, b, false); } while (PAPER.has(t.key) || t.ans === 0 && Math.random() < .7); return t; } },
  { title: "Ganze Zahlen mit Klammern", tip: "Erst die Klammer auflösen:<br>Beispiel mit der Zahl 4:<br>+ (−4) wird zu − 4.<br>− (−4) wird zu + 4 (minus minus wird plus).<br>+ (+4) und − (+4) bleiben + 4 und − 4.<br>Dann wie gewohnt auf der Zahlengerade rechnen.", info: "Plus und Minus mit negativen Zahlen in Klammern, z. B. 4 − (−6).",
    gen() { let t; do { const a = nz(-20, 20); let b = nz(-20, 20); if (Math.random() < .7) b = -Math.abs(b); t = binTask(a, pick(["+", "−"]), b, "always"); } while (PAPER.has(t.key)); return t; } },
  { title: "Dezimalzahlen", tip: "Erst die Klammer auflösen (− (−…) wird +, + (−…) wird −).<br>Dann mit den Kommazahlen rechnen wie mit Geld: −3,10 € + 1,20 €.<br>Wenn die Zahl mit Minus größer ist, wird das Ergebnis negativ.", info: "Rationale Zahlen mit einer Stelle nach dem Komma, z. B. −3,1 + 1,2.",
    gen() { let t, a, b; do { a = r1(nz(-99, 99) / 10); b = r1(nz(-99, 99) / 10); t = binTask(a, pick(["+", "−"]), b, b < 0 || Math.random() < .3 ? "always" : false); } while (PAPER.has(t.key) || Number.isInteger(a) && Number.isInteger(b)); return t; } },
  { title: "Gemischt und Knobeln", tip: "Bei drei Zahlen: immer von links nach rechts, Schritt für Schritt.<br>Bei der Lücke: Probiere eine Zahl aus und rechne nach, ob es passt. Oder rechne rückwärts.", info: "Drei Zahlen hintereinander und Aufgaben mit Lücke.",
    gen() {
      if (Math.random() < .5) {
        let a, b, c, o1, o2, x, y, key;
        do { const dec = Math.random() < .35, g = () => dec ? r1(nz(-60, 60) / 10) : nz(-15, 15);
          a = g(); b = g(); c = g(); o1 = pick(["+", "−"]); o2 = pick(["+", "−"]);
          x = r1(o1 === "+" ? a + b : a - b); y = r1(o2 === "+" ? x + c : x - c); key = [a, o1, b, o2, c].join("");
        } while (key === "4−-3+-10");
        return { q: f(a) + " " + o1 + " " + sb(b) + " " + o2 + " " + sb(c) + " =", ans: y,
          expl: "Schritt für Schritt von links: " + f(a) + " " + o1 + " " + sb(b) + " = " + f(x) + ", dann " + f(x) + " " + o2 + " " + sb(c) + " = " + f(y) + "." };
      }
      const a = nz(-15, 15), x = nz(-15, 15), op = pick(["+", "−"]), res = op === "+" ? a + x : a - x;
      return { q: f(a) + " " + op + " ☐ = " + f(res) + ". Welche Zahl gehört in die Lücke?", ans: x,
        expl: op === "+" ? "Gesucht ist, was man zu " + f(a) + " addieren muss: " + f(res) + " − " + sb(a) + " = " + f(x) + ". Probe: " + f(a) + " + " + sb(x) + " = " + f(res) + "."
                         : "Gesucht ist, was man von " + f(a) + " abziehen muss: " + f(a) + " − " + sb(res) + " = " + f(x) + ". Probe: " + f(a) + " − " + sb(x) + " = " + f(res) + "." };
    } }
  ],
  test: [0, 1, 1, 2, 2, 3, 3, 4, 4, 4]
};
})();
