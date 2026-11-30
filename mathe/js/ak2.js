// AK 2: Ganze Zahlen, Gegenzahl, Betrag, Zahlengerade
(() => {
const PAPER_G = new Set([-17, -18, 56, 63, -28, 125, -9, -92, 34]);
const PAPER_B = new Set([-6, 4, -9, -11, 27, 15, 42, -51, -7]);
AK_DATA[2] = {
  sub: "Plus und Minus: Ich kenne ganze Zahlen (ℤ), Gegenzahlen und den Betrag einer Zahl. Ich kann ganze Zahlen an der Zahlengerade ablesen und eintragen.",
  merke: ["Ganze Zahlen (ℤ): … −3, −2, −1, 0, 1, 2, 3 …",
          "Die Gegenzahl hat den gleichen Abstand zur 0, liegt aber auf der anderen Seite: Gegenzahl von −7 ist 7, Gegenzahl von 4 ist −4.",
          "Der Betrag ist der Abstand zur 0. Er ist nie negativ: |−7| = 7 und |7| = 7."],
  levels: [
  { title: "Zahlengerade ablesen", tip: "1. Schau dir zwei beschriftete Zahlen an.<br>2. Zähle, wie viele Abschnitte dazwischen liegen. So weißt du, wie viel ein Teilstrich wert ist.<br>3. Zähle von der nächsten beschrifteten Zahl bis zum Pfeil. Links von der 0 werden die Zahlen negativ.", info: "Welche Zahl gehört zum Pfeil?",
    gen() {
      const step = pick([1, 1, 2]), lo = R(-12, -2), hi = lo + 14;
      const lab = []; for (let k = lo; k <= hi; k++) if (k % 5 === 0) lab.push(k);
      let k; do { k = R(lo + 1, hi - 1); } while (lab.includes(k));
      return { q: "Welche Zahl gehört an die Stelle mit dem Fragezeichen?", pic: readLine({ lo, hi, unit: step, labels: lab, marks: [{ k, t: "?" }] }), ans: k * step, key: "r" + lo + step + k,
        expl: "Ein Teilstrich ist " + step + (step === 1 ? " Einheit" : " Einheiten") + ". Gehe von einer beschrifteten Zahl aus und zähle die Striche. Links von der 0 werden die Zahlen negativ. Lösung: " + f(k * step) + "." };
    } },
  { title: "Gegenzahl", tip: "Die Gegenzahl ist gleich weit von der 0 entfernt, aber auf der anderen Seite.<br>Du musst nur das Vorzeichen umdrehen: aus 5 wird −5, aus −5 wird 5.", info: "Gib die Gegenzahl an.",
    gen() { let x; do { x = nz(-150, 150); } while (PAPER_G.has(x)); return { q: "Gib die Gegenzahl von " + f(x) + " an.", ans: -x, expl: "Die Gegenzahl liegt auf der anderen Seite der 0, gleich weit entfernt. Aus " + f(x) + " wird " + f(-x) + "." }; } },
  { title: "Betrag", tip: "Der Betrag ist der Abstand zur 0. Ein Abstand ist nie negativ.<br>Lass einfach das Minuszeichen weg: |−8| = 8 und |8| = 8.", info: "Gib den Betrag an.",
    gen() {
      if (Math.random() < .25) { const b = R(2, 60); return { q: "Welche negative Zahl hat den Betrag " + b + "?", ans: -b, expl: "Die Zahlen mit Betrag " + b + " sind " + b + " und −" + b + ". Die negative davon ist −" + b + "." }; }
      let x; do { x = nz(-99, 99); } while (PAPER_B.has(x));
      return { q: "|" + f(x) + "| =", ans: Math.abs(x), expl: "Der Betrag ist der Abstand zur 0, ohne Vorzeichen: |" + f(x) + "| = " + Math.abs(x) + "." }; } },
  { title: "Gemischt", tip: "Rechts auf der Zahlengerade = größer, links = kleiner.<br>Das Erdgeschoss ist 0, darunter zählt man −1, −2, …<br>Für die Mitte: Abstand der beiden Zahlen ausrechnen, halbieren und von der kleineren Zahl aus so weit gehen.", info: "Hochhaus, Zahlengerade und Nachbarzahlen.",
    gen() {
      const t = R(0, 3);
      if (t === 0) { const a = R(-15, 15), d = R(2, 9), right = Math.random() < .5, r = right ? a + d : a - d;
        return { q: "Welche Zahl liegt auf der Zahlengerade " + d + " Schritte " + (right ? "rechts" : "links") + " von " + f(a) + "?", ans: r, line: [a, right ? d : -d],
          expl: (right ? "Rechts" : "Links") + " heißt " + (right ? "größer" : "kleiner") + ". Von " + f(a) + " aus " + d + " Schritte " + (right ? "nach rechts" : "nach links") + " landest du bei " + f(r) + "." }; }
      if (t === 1) { const e = R(1, 6); return { q: "Ein Hochhaus hat Etagen unter der Erde. Welche Zahl hat die Etage, die " + e + " Etage" + (e > 1 ? "n" : "") + " unter dem Erdgeschoss liegt?", ans: -e,
          expl: "Das Erdgeschoss ist 0. Darunter zählt man −1, −2, −3 … Also " + f(-e) + "." }; }
      if (t === 2) { let a, b; do { a = R(-20, 10); b = a + 2 * R(1, 8); } while (b > 20);
        return { q: "Welche ganze Zahl liegt genau in der Mitte zwischen " + f(a) + " und " + f(b) + "?", ans: (a + b) / 2, line: [a, (b - a) / 2],
          expl: "Der Abstand von " + f(a) + " bis " + f(b) + " ist " + (b - a) + ". Die Hälfte davon ist " + (b - a) / 2 + ". " + f(a) + " + " + (b - a) / 2 + " = " + f((a + b) / 2) + "." }; }
      const x = nz(-30, 30); return { q: "Gib die Gegenzahl von |" + f(x) + "| an.", ans: -Math.abs(x), expl: "Erst den Betrag: |" + f(x) + "| = " + Math.abs(x) + ". Davon die Gegenzahl: " + f(-Math.abs(x)) + "." };
    } }
  ],
  test: [0, 0, 1, 1, 2, 2, 3, 3, 3, 0]
};
})();
