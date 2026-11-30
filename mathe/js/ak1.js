// AK 1: Negative Zahlen im Alltag
(() => {
const SIT = [
  n => ["Ein Taucher ist " + n + " m unter dem Meeresspiegel. Gib seine Höhe als Zahl an (in m).", -n, "„Unter dem Meeresspiegel“ ist negativ."],
  n => ["Eine Bergspitze liegt " + n * 10 + " m über dem Meeresspiegel. Gib die Höhe als Zahl an (in m).", n * 10, "„Über dem Meeresspiegel“ ist positiv."],
  n => ["Auf Tims Konto sind " + n + " € Schulden. Gib den Kontostand als Zahl an (in €).", -n, "Schulden sind negativ."],
  n => ["Auf Mias Konto sind " + n + " € Guthaben. Gib den Kontostand als Zahl an (in €).", n, "Guthaben ist positiv."],
  n => ["Ein Auto parkt im " + Math.min(n, 6) + ". Untergeschoss der Tiefgarage. Gib die Etage als Zahl an.", -Math.min(n, 6), "Untergeschosse liegen unter dem Erdgeschoss (0), sie sind negativ."],
  n => ["Eine Praxis ist im " + Math.min(n, 17) + ". Obergeschoss. Gib die Etage als Zahl an.", Math.min(n, 17), "Obergeschosse liegen über dem Erdgeschoss (0), sie sind positiv."],
  n => ["Heute Nacht hatte es " + Math.min(n, 30) + " Grad unter null. Gib die Temperatur als Zahl an (in °C).", -Math.min(n, 30), "„Unter null“ ist negativ."],
  n => ["Am Nachmittag waren es " + Math.min(n, 35) + " Grad über null. Gib die Temperatur als Zahl an (in °C).", Math.min(n, 35), "„Über null“ ist positiv."],
  n => ["Ein Verein macht beim Sommerfest " + n * 10 + " € Verlust. Gib das Ergebnis als Zahl an (in €).", -n * 10, "Verlust ist negativ."],
  n => ["Der Kiosk macht an einem Tag " + n * 10 + " € Gewinn. Gib das Ergebnis als Zahl an (in €).", n * 10, "Gewinn ist positiv."],
  n => ["Ein U-Boot taucht auf " + n * 10 + " m Tiefe. Gib die Höhe als Zahl an (in m).", -n * 10, "Tiefe unter dem Meeresspiegel ist negativ."],
  n => ["Ein Flugzeug fliegt in " + n * 100 + " m Höhe. Gib die Höhe als Zahl an (in m).", n * 100, "Höhe über dem Meeresspiegel ist positiv."]
];
const WORDS = [["Guthaben", "positiv"], ["Schulden", "negativ"], ["Gewinn", "positiv"], ["Verlust", "negativ"], ["über dem Meeresspiegel", "positiv"], ["unter dem Meeresspiegel", "negativ"],
  ["Plusgrade", "positiv"], ["Minusgrade", "negativ"], ["Einnahmen", "positiv"], ["Ausgaben", "negativ"], ["Obergeschoss", "positiv"], ["Kellergeschoss", "negativ"],
  ["die Temperatur steigt", "positiv"], ["die Temperatur fällt", "negativ"], ["Geld einzahlen", "positiv"], ["Geld abheben", "negativ"], ["Vorsprung", "positiv"], ["Rückstand", "negativ"],
  ["Tiefgarage", "negativ"], ["Dachterrasse", "positiv"], ["Zunahme", "positiv"], ["Abnahme", "negativ"], ["Tauchtiefe", "negativ"], ["Flughöhe", "positiv"]];
const TEMPS = [["im Gefrierfach", -18], ["im Kühlschrank", 6], ["in einem Klassenzimmer", 21], ["im Körper eines gesunden Menschen", 37], ["in kochendem Wasser", 100],
  ["an einem Wintertag mit Schnee", -4], ["am Nordpol im Winter", -40], ["in Eiswasser, das gerade gefriert", 0]];
AK_DATA[1] = {
  sub: "Plus und Minus: Ich kenne negative Zahlen und kann ihre Bedeutung in Alltagssituationen erklären.",
  merke: ["Negative Zahlen erkennt man am „−“ vor der Zahl, z. B. −10.",
          "Negative Zahlen stehen für Werte unter null: Minusgrade, Schulden, Tiefe unter dem Meeresspiegel, Etagen unter dem Erdgeschoss.",
          "Positive Zahlen kann man mit „+“ schreiben oder ohne Zeichen: +5 = 5."],
  levels: [
  { title: "Thermometer ablesen", tip: "1. Suche die 0 auf dem Thermometer.<br>2. Jeder kleine Strich ist 1 Grad, die langen Striche sind beschriftet (in 5er-Schritten).<br>3. Schau, wo die rote Säule aufhört. Liegt das unter der 0, ist die Temperatur negativ (mit −).", info: "Lies die Temperatur auf dem Thermometer ab.",
    gen() { const lo = pick([-20, -15, -10]), hi = lo + 30; let t; do { t = R(lo + 1, hi - 1); } while (t === 0 && Math.random() < .6);
      return { q: "Welche Temperatur zeigt das Thermometer an (in °C)?", pic: thermo(t, lo, hi), ans: t, key: "t" + t + lo,
        expl: "Suche die 0 und zähle von dort die kleinen Striche. Jeder kleine Strich ist 1 Grad. " + (t < 0 ? "Die Säule endet unter der 0, also ist die Temperatur negativ: " : "Die Säule endet bei ") + f(t) + " °C." }; } },
  { title: "Alltag in Zahlen", tip: "Frag dich: Ist es über oder unter null, mehr oder weniger, oben oder unten?<br>Unter null, Schulden, Verlust, Tiefe, Keller → Zahl mit <strong>−</strong>.<br>Über null, Guthaben, Gewinn, Höhe, Obergeschoss → Zahl ohne Minus.", info: "Schreibe die Situation als Zahl mit dem richtigen Vorzeichen.",
    gen() { const s = pick(SIT)(R(2, 40)); return { q: s[0], ans: s[1], expl: s[2] + " Also: " + f(s[1]) + "." }; } },
  { title: "Positiv oder negativ?", tip: "Negativ passt zu: unter null, weniger werden, nach unten, etwas fehlt oder man schuldet es.<br>Positiv passt zu: über null, mehr werden, nach oben, etwas ist da.", info: "Entscheide, ob der Begriff zu positiven oder negativen Zahlen passt.",
    gen() { const [w, a] = pick(WORDS); return { q: "Passt „" + w + "“ zu positiven oder zu negativen Zahlen?", type: "choice", opts: ["positiv", "negativ"], ans: a,
      expl: "„" + w + "“ ist " + a + (a === "negativ" ? ": Es geht um etwas unter null, weniger oder nach unten." : ": Es geht um etwas über null, mehr oder nach oben.") }; } },
  { title: "Temperaturen zuordnen", tip: "Denke an echte Erfahrungen: Wo friert es (unter 0 °C)? Wo ist es angenehm warm (um 20 °C)? Was ist heiß?<br>Beim Vergleichen: Je weiter unten auf dem Thermometer, desto kälter. −10 °C ist kälter als −2 °C.", info: "Wähle die passende Temperatur oder die kältere Temperatur.",
    gen() {
      if (Math.random() < .5) { const [s, t] = pick(TEMPS); const opts = shuffle([t, ...shuffle(TEMPS.filter(x => x[1] !== t)).slice(0, 3).map(x => x[1])]).map(v => f(v) + " °C");
        return { q: "Welche Temperatur ist " + s + " ungefähr?", type: "choice", opts, ans: f(t) + " °C", expl: s.charAt(0).toUpperCase() + s.slice(1) + " sind es ungefähr " + f(t) + " °C." }; }
      let a, b; do { a = R(-25, 25); b = R(-25, 25); } while (a === b || (a > 0 && b > 0 && Math.random() < .6));
      const lo = Math.min(a, b);
      return { q: "Welche Temperatur ist kälter?", type: "choice", opts: [f(a) + " °C", f(b) + " °C"], ans: f(lo) + " °C",
        expl: "Auf dem Thermometer liegt " + f(lo) + " °C weiter unten. " + (lo < 0 ? "Je größer der Betrag einer negativen Zahl, desto kälter." : "") }; } }
  ],
  test: [0, 0, 1, 1, 1, 2, 2, 3, 3, 3]
};
})();
