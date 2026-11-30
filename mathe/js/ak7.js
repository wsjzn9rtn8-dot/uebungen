// AK 7: Das erweiterte Koordinatensystem
(() => {
const P = () => [R(-6, 6), R(-6, 6)];
const pp = (x, y) => "(" + f(x) + " | " + f(y) + ")";
const quad = (x, y) => x === 0 || y === 0 ? "auf einer Achse" : x > 0 ? (y > 0 ? "I" : "IV") : (y > 0 ? "II" : "III");
const L = () => pick(["A", "B", "C", "P", "Q", "R", "S"]);
AK_DATA[7] = {
  sub: "Plus und Minus: Ich kann mich im erweiterten Koordinatensystem orientieren.",
  merke: ["Ein Punkt wird so geschrieben: P(x | y). Zuerst x (nach rechts oder links), dann y (nach oben oder unten).",
          "Merksatz: Erst laufen, dann springen. Vom Ursprung (0 | 0) zuerst auf der x-Achse laufen, dann nach oben oder unten.",
          "Negative x-Werte: nach links. Negative y-Werte: nach unten.",
          "Die vier Quadranten: I oben rechts, II oben links, III unten links, IV unten rechts."],
  levels: [
  { title: "Punkte ablesen", tip: "Erst laufen, dann springen:<br>1. Vom Punkt senkrecht hoch oder runter zur x-Achse schauen → das ist x.<br>2. Vom Punkt waagerecht zur y-Achse schauen → das ist y.<br>Links von der y-Achse ist x negativ, unter der x-Achse ist y negativ.", info: "Lies die Koordinaten des Punktes ab.",
    gen() { let x, y; do { [x, y] = P(); } while (x === 0 && y === 0 || (x >= 0 && y >= 0 && Math.random() < .6)); const n = L();
      return { q: "Gib die Koordinaten von " + n + " an.", pic: grid([{ x, y, t: n }]), type: "pair", ans: [x, y], key: "a" + x + "," + y,
        expl: "Laufe vom Ursprung " + Math.abs(x) + (x >= 0 ? " nach rechts" : " nach links") + " und dann " + Math.abs(y) + (y >= 0 ? " nach oben" : " nach unten") + ". Also " + n + pp(x, y) + "." }; } },
  { title: "Quadranten", tip: "Schau auf die Vorzeichen:<br>x +, y + → I (oben rechts)<br>x −, y + → II (oben links)<br>x −, y − → III (unten links)<br>x +, y − → IV (unten rechts)<br>Ist eine Zahl 0, liegt der Punkt auf einer Achse.", info: "In welchem Quadranten liegt der Punkt?",
    gen() { let x, y; do { [x, y] = P(); } while ((x === 0 || y === 0) && Math.random() < .75); const n = L(), a = quad(x, y);
      return { q: "In welchem Quadranten liegt " + n + pp(x, y) + "?", type: "choice", opts: ["I", "II", "III", "IV", "auf einer Achse"], ans: a, solPic: grid([{ x, y, t: n }], { quadrants: true }),
        expl: "x ist " + (x > 0 ? "positiv (rechts)" : x < 0 ? "negativ (links)" : "0") + ", y ist " + (y > 0 ? "positiv (oben)" : y < 0 ? "negativ (unten)" : "0") + ". " + (a === "auf einer Achse" ? "Ist eine Koordinate 0, liegt der Punkt auf einer Achse." : "Das ist Quadrant " + a + ".") }; } },
  { title: "Punkte eintragen", tip: "Starte in der Mitte bei (0 | 0).<br>1. Erste Zahl (x): so viele Kästchen nach rechts (+) oder links (−).<br>2. Zweite Zahl (y): so viele Kästchen nach oben (+) oder unten (−).<br>Dann dort antippen.", info: "Tippe auf die richtige Stelle im Koordinatensystem.",
    gen() { let x, y; do { [x, y] = P(); } while (x === 0 && y === 0); const n = L();
      return { q: "Trage den Punkt " + n + pp(x, y) + " ein.", type: "tap", ans: [x, y], label: n, key: "t" + x + "," + y, solPic: grid([{ x, y, t: n, col: "#16a34a" }]),
        hint: "Noch nicht. Denk an: erst x (links/rechts), dann y (oben/unten).",
        expl: "Vom Ursprung " + Math.abs(x) + (x >= 0 ? " nach rechts" : " nach links") + ", dann " + Math.abs(y) + (y >= 0 ? " nach oben" : " nach unten") + "." }; } },
  { title: "Punkte verschieben und spiegeln", tip: "Verschieben: rechts → x größer, links → x kleiner, oben → y größer, unten → y kleiner.<br>Spiegeln an der x-Achse: y bekommt das andere Vorzeichen.<br>Spiegeln an der y-Achse: x bekommt das andere Vorzeichen.", info: "Wo landet der Punkt?",
    gen() { const n = L();
      if (Math.random() < .6) { let x, y, dx, dy; do { [x, y] = P(); dx = R(-5, 5); dy = R(-5, 5); } while ((dx === 0 && dy === 0) || Math.abs(x + dx) > 6 || Math.abs(y + dy) > 6);
        const parts = []; if (dx) parts.push(Math.abs(dx) + (dx > 0 ? " nach rechts" : " nach links")); if (dy) parts.push(Math.abs(dy) + (dy > 0 ? " nach oben" : " nach unten"));
        return { q: "Der Punkt " + n + pp(x, y) + " wird " + parts.join(" und ") + " verschoben. Gib die neuen Koordinaten an.", pic: grid([{ x, y, t: n }]), type: "pair", ans: [x + dx, y + dy],
          solPic: grid([{ x, y, t: n }, { x: x + dx, y: y + dy, t: n + "'", col: "#16a34a" }]),
          expl: "Rechts/links ändert x: " + f(x) + " " + (dx >= 0 ? "+ " : "− ") + Math.abs(dx) + " = " + f(x + dx) + ". Oben/unten ändert y: " + f(y) + " " + (dy >= 0 ? "+ " : "− ") + Math.abs(dy) + " = " + f(y + dy) + "." }; }
      let x, y; do { [x, y] = P(); } while (x === 0 || y === 0); const ax = Math.random() < .5 ? "x" : "y", nx = ax === "y" ? -x : x, ny = ax === "x" ? -y : y;
      return { q: "Spiegle " + n + pp(x, y) + " an der " + ax + "-Achse. Gib die Koordinaten des Bildpunktes an.", pic: grid([{ x, y, t: n }]), type: "pair", ans: [nx, ny],
        solPic: grid([{ x, y, t: n }, { x: nx, y: ny, t: n + "'", col: "#16a34a" }]),
        expl: ax === "x" ? "Beim Spiegeln an der x-Achse bleibt x gleich, y bekommt das andere Vorzeichen." : "Beim Spiegeln an der y-Achse bleibt y gleich, x bekommt das andere Vorzeichen." }; } },
  { title: "Rechtecke vervollständigen", tip: "Die fehlende Ecke liegt genau über oder unter einem Punkt und genau neben einem anderen.<br>Nimm den x-Wert vom Punkt darüber oder darunter und den y-Wert vom Punkt daneben.", info: "Finde die fehlende Ecke.",
    gen() { let x1, x2, y1, y2; do { x1 = R(-6, 5); x2 = R(x1 + 2, 6); y1 = R(-6, 5); y2 = R(y1 + 2, 6); } while (!(x1 < 0 || y1 < 0) || x2 - x1 > 9);
      const C = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], m = R(0, 3), names = ["A", "B", "C", "D"], miss = C[m];
      const shown = C.map((c, k) => ({ x: c[0], y: c[1], t: names[k] })).filter((_, k) => k !== m);
      return { q: "Die Punkte " + shown.map(p => p.t + pp(p.x, p.y)).join(", ") + " sind Ecken eines Rechtecks ABCD. Gib die Koordinaten von " + names[m] + " an.", pic: grid(shown), type: "pair", ans: miss,
        solPic: grid([...shown, { x: miss[0], y: miss[1], t: names[m], col: "#16a34a" }]),
        expl: "Im Rechteck haben gegenüberliegende Ecken entweder den gleichen x-Wert oder den gleichen y-Wert. Also " + names[m] + pp(miss[0], miss[1]) + "." }; } }
  ],
  test: [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]
};
})();
