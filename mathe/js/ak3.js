// AK 3: Rationale Zahlen an der Zahlengerade
(() => {
AK_DATA[3] = {
  sub: "Plus und Minus: Ich kenne rationale Zahlen (ℚ). Ich kann rationale Zahlen an der Zahlengerade ablesen und eintragen.",
  merke: ["Rationale Zahlen (ℚ) sind alle Zahlen, die man als Bruch schreiben kann, auch Dezimalzahlen wie −2,5 oder 0,75.",
          "Zuerst herausfinden: Wie viel ist ein Teilstrich wert? Abstand zwischen zwei beschrifteten Zahlen geteilt durch die Anzahl der Abschnitte.",
          "Links von der 0 sind die Zahlen negativ. −2,1 liegt links von −2, denn −2,1 ist kleiner als −2."],
  levels: [
  { title: "Zehntel ablesen", tip: "Zwischen zwei ganzen Zahlen sind 10 Abschnitte. Jeder Teilstrich ist also 0,1.<br>Zähle von der ganzen Zahl links vom Pfeil die Striche bis zum Pfeil.<br>Achtung bei negativen Zahlen: Rechts von −2 kommt −1,9, −1,8 …", info: "Ein Teilstrich ist 0,1 wert.",
    gen() { const a = R(-4, 2), lo = a * 10, hi = lo + 20; let k; do { k = R(lo + 1, hi - 1); } while (k % 10 === 0);
      return { q: "Welche Zahl gehört an die Stelle mit dem Fragezeichen?", pic: readLine({ lo, hi, unit: .1, labels: [lo, lo + 10, hi], marks: [{ k, t: "?" }] }), ans: r1(k / 10), key: "z" + k,
        expl: "Zwischen zwei ganzen Zahlen gibt es 10 Abschnitte, also ist ein Teilstrich 0,1. " + (k < 0 ? "Achtung: Links von der 0 zählst du von der ganzen Zahl aus weiter ins Negative. " : "") + "Lösung: " + f(k / 10) + "." }; } },
  { title: "Halbe und Fünftel", tip: "Zähle zuerst die Abschnitte zwischen zwei ganzen Zahlen.<br>2 Abschnitte → ein Strich ist 0,5. 5 Abschnitte → ein Strich ist 0,2.<br>Dann von der ganzen Zahl aus in diesen Schritten weiterzählen.", info: "Finde zuerst heraus, wie viel ein Teilstrich wert ist.",
    gen() { const unit = pick([.5, .2]), per = Math.round(1 / unit), a = R(-5, 2), lo = a * per, hi = lo + 3 * per; let k; do { k = R(lo + 1, hi - 1); } while (k % per === 0);
      const lab = []; for (let j = lo; j <= hi; j += per) lab.push(j);
      return { q: "Welche Zahl gehört an die Stelle mit dem Fragezeichen?", pic: readLine({ lo, hi, unit, labels: lab, marks: [{ k, t: "?" }] }), ans: r2(k * unit), key: "h" + unit + k,
        expl: "Zwischen zwei ganzen Zahlen sind " + per + " Abschnitte, also ist ein Teilstrich 1 : " + per + " = " + f(unit) + ". Lösung: " + f(k * unit) + "." }; } },
  { title: "Hundertstel ablesen", tip: "Zwischen den beiden beschrifteten Zahlen liegt 0,1. Das sind 10 Abschnitte, also ist ein Strich 0,01.<br>Zähle von der linken Zahl aus nach rechts: z. B. −2,50 → −2,49 → −2,48 …", info: "Ganz genau hinschauen: Ein Teilstrich ist 0,01 wert.",
    gen() { const a = R(-40, 20), lo = a * 10, hi = lo + 10; let k; do { k = R(lo + 1, hi - 1); } while (k === lo + 5 && Math.random() < .5);
      return { q: "Welche Zahl gehört an die Stelle mit dem Fragezeichen?", pic: readLine({ lo, hi, unit: .01, labels: [lo, hi], marks: [{ k, t: "?" }] }), ans: r2(k / 100), key: "u" + k,
        expl: "Von " + f(lo / 100) + " bis " + f(hi / 100) + " sind es 0,1. Das sind 10 Abschnitte, also ist ein Teilstrich 0,01. Lösung: " + f(k / 100) + "." }; } },
  { title: "Gegenzahl, Betrag und Mitte", tip: "Gegenzahl: nur das Vorzeichen umdrehen.<br>Betrag: Abstand zur 0, also Minus weglassen.<br>Mitte: Abstand ausrechnen, halbieren, von der kleineren Zahl aus dazuzählen.", info: "Rationale Zahlen ohne Bild.",
    gen() {
      const t = R(0, 2), x = r1(nz(-99, 99) / 10) || 1.5;
      if (t === 0) return { q: "Gib die Gegenzahl von " + f(x) + " an.", ans: -x, expl: "Gleicher Abstand zur 0, andere Seite: " + f(-x) + "." };
      if (t === 1) { const y = r2(nz(-999, 999) / 100); return { q: "|" + f(y) + "| =", ans: Math.abs(y), expl: "Der Betrag ist der Abstand zur 0: " + f(Math.abs(y)) + "." }; }
      const a = r1(R(-40, 30) / 10), b = r1(a + 2 * R(1, 6) / 10);
      return { q: "Welche Zahl liegt genau in der Mitte zwischen " + f(a) + " und " + f(b) + "?", ans: r2((a + b) / 2), line: [a, r2((b - a) / 2)],
        expl: "Abstand: " + f(r1(b - a)) + ". Die Hälfte davon: " + f(r2((b - a) / 2)) + ". " + f(a) + " + " + f(r2((b - a) / 2)) + " = " + f(r2((a + b) / 2)) + "." };
    } }
  ],
  test: [0, 0, 0, 1, 1, 2, 2, 3, 3, 3]
};
})();
