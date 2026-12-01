// AK 2: Ganze Zahlen, Gegenzahl, Betrag, Zahlengerade
(() => {
const PAPER_G = new Set([-17, -18, 56, 63, -28, 125, -9, -92, 34]);
const PAPER_B = new Set([-6, 4, -9, -11, 27, 15, 42, -51, -7]);
const Q_LINE = "Welche Zahl gehört an die Stelle mit dem Fragezeichen?", Q_LINE_FA = "کدام عدد جای علامت سؤال است؟";
AK_DATA[2] = {
  sub: "Plus und Minus: Ich kenne ganze Zahlen (ℤ), Gegenzahlen und den Betrag einer Zahl. Ich kann ganze Zahlen an der Zahlengerade ablesen und eintragen.",
  merke: ["Ganze Zahlen (ℤ): … −3, −2, −1, 0, 1, 2, 3 …",
          "Die Gegenzahl hat den gleichen Abstand zur 0, liegt aber auf der anderen Seite: Gegenzahl von −7 ist 7, Gegenzahl von 4 ist −4.",
          "Der Betrag ist der Abstand zur 0. Er ist nie negativ: |−7| = 7 und |7| = 7."],
  merkeFa: ["اعداد صحیح (ℤ): " + m("… −3, −2, −1, 0, 1, 2, 3 …"),
            "قرینه‌ی یک عدد (Gegenzahl) همان فاصله را تا 0 دارد، ولی در طرف دیگر است: قرینه‌ی " + m("−7") + " می‌شود " + m("7") + " و قرینه‌ی " + m("4") + " می‌شود " + m("−4") + ".",
            "قدر مطلق (Betrag) یعنی فاصله تا 0. قدر مطلق هیچ‌وقت منفی نیست: " + m("|−7| = 7") + " و " + m("|7| = 7") + "."],
  levels: [
  { title: "Zahlengerade ablesen", titleFa: "خواندن محور اعداد", info: "Welche Zahl gehört zum Pfeil?",
    tip: "1. Schau dir zwei beschriftete Zahlen an.<br>2. Zähle, wie viele Abschnitte dazwischen liegen. So weißt du, wie viel ein Teilstrich wert ist.<br>3. Zähle von der nächsten beschrifteten Zahl bis zum Pfeil. Links von der 0 werden die Zahlen negativ.",
    tipFa: "1. دو عددِ شماره‌دار را روی محور نگاه کن.<br>2. بشمار بین آن‌ها چند قسمت هست. این‌طوری می‌فهمی هر خط کوچک چقدر ارزش دارد.<br>3. از نزدیک‌ترین عدد شماره‌دار تا فلش بشمار. سمت چپ 0 عددها منفی می‌شوند.",
    gen() {
      const step = pick([1, 1, 2]), lo = R(-12, -2), hi = lo + 14;
      const lab = []; for (let k = lo; k <= hi; k++) if (k % 5 === 0) lab.push(k);
      let k; do { k = R(lo + 1, hi - 1); } while (lab.includes(k));
      return { q: Q_LINE, qfa: Q_LINE_FA, pic: readLine({ lo, hi, unit: step, labels: lab, marks: [{ k, t: "?" }] }), ans: k * step, key: "r" + lo + step + k,
        expl: "Ein Teilstrich ist " + step + (step === 1 ? " Einheit" : " Einheiten") + ". Gehe von einer beschrifteten Zahl aus und zähle die Striche. Links von der 0 werden die Zahlen negativ. Lösung: " + f(k * step) + ".",
        fa: "هر خط کوچک " + step + " واحد است. از یک عدد شماره‌دار شروع کن و خط‌ها را بشمار. سمت چپ 0 عددها منفی‌اند. پاسخ: " + m(f(k * step)) + "." };
    } },
  { title: "Gegenzahl", titleFa: "قرینه‌ی عدد", info: "Gib die Gegenzahl an.",
    tip: "Die Gegenzahl ist gleich weit von der 0 entfernt, aber auf der anderen Seite.<br>Du musst nur das Vorzeichen umdrehen: aus 5 wird −5, aus −5 wird 5.",
    tipFa: "قرینه (Gegenzahl) به همان اندازه از 0 دور است، ولی در طرف دیگر.<br>فقط علامت را برعکس کن: " + m("5") + " می‌شود " + m("−5") + " و " + m("−5") + " می‌شود " + m("5") + ".",
    gen() { let x; do { x = nz(-150, 150); } while (PAPER_G.has(x));
      return { q: "Gib die Gegenzahl von " + f(x) + " an.", qfa: "قرینه‌ی عدد " + m(f(x)) + " را بنویس.", ans: -x,
        expl: "Die Gegenzahl liegt auf der anderen Seite der 0, gleich weit entfernt. Aus " + f(x) + " wird " + f(-x) + ".",
        fa: "قرینه در طرف دیگر 0 است، با همان فاصله. " + m(f(x)) + " می‌شود " + m(f(-x)) + "." }; } },
  { title: "Betrag", titleFa: "قدر مطلق", info: "Gib den Betrag an.",
    tip: "Der Betrag ist der Abstand zur 0. Ein Abstand ist nie negativ.<br>Lass einfach das Minuszeichen weg: |−8| = 8 und |8| = 8.",
    tipFa: "قدر مطلق (Betrag) یعنی فاصله تا 0. فاصله هیچ‌وقت منفی نیست.<br>فقط علامت منفی را حذف کن: " + m("|−8| = 8") + " و " + m("|8| = 8") + ".",
    gen() {
      if (Math.random() < .25) { const b = R(2, 60);
        return { q: "Welche negative Zahl hat den Betrag " + b + "?", qfa: "کدام عدد منفی قدر مطلقش " + m(b) + " است؟", ans: -b,
          expl: "Die Zahlen mit Betrag " + b + " sind " + b + " und −" + b + ". Die negative davon ist −" + b + ".",
          fa: "عددهایی که قدر مطلقشان " + m(b) + " است: " + m(b) + " و " + m("−" + b) + ". عدد منفی بین آن‌ها " + m("−" + b) + " است." }; }
      let x; do { x = nz(-99, 99); } while (PAPER_B.has(x));
      return { q: "|" + f(x) + "| =", qfa: "قدر مطلق " + m(f(x)) + " چند است؟", ans: Math.abs(x),
        expl: "Der Betrag ist der Abstand zur 0, ohne Vorzeichen: |" + f(x) + "| = " + Math.abs(x) + ".",
        fa: "قدر مطلق یعنی فاصله تا 0، بدون علامت: " + m("|" + f(x) + "| = " + Math.abs(x)) + "." }; } },
  { title: "Gemischt", titleFa: "تمرین‌های مختلف", info: "Hochhaus, Zahlengerade und Nachbarzahlen.",
    tip: "Rechts auf der Zahlengerade = größer, links = kleiner.<br>Das Erdgeschoss ist 0, darunter zählt man −1, −2, …<br>Für die Mitte: Abstand der beiden Zahlen ausrechnen, halbieren und von der kleineren Zahl aus so weit gehen.",
    tipFa: "روی محور اعداد: سمت راست یعنی بزرگ‌تر، سمت چپ یعنی کوچک‌تر.<br>طبقه‌ی همکف 0 است، پایین‌تر از آن " + m("−1, −2, …") + " می‌شمریم.<br>برای وسط: فاصله‌ی دو عدد را حساب کن، نصف کن و از عدد کوچک‌تر همان‌قدر جلو برو.",
    gen() {
      const t = R(0, 3);
      if (t === 0) { const a = R(-15, 15), d = R(2, 9), right = Math.random() < .5, r = right ? a + d : a - d;
        return { q: "Welche Zahl liegt auf der Zahlengerade " + d + " Schritte " + (right ? "rechts" : "links") + " von " + f(a) + "?",
          qfa: "کدام عدد روی محور اعداد " + m(d) + " قدم " + (right ? "سمت راستِ" : "سمت چپِ") + " " + m(f(a)) + " است؟", ans: r, line: [a, right ? d : -d],
          expl: (right ? "Rechts" : "Links") + " heißt " + (right ? "größer" : "kleiner") + ". Von " + f(a) + " aus " + d + " Schritte " + (right ? "nach rechts" : "nach links") + " landest du bei " + f(r) + ".",
          fa: (right ? "راست یعنی بزرگ‌تر" : "چپ یعنی کوچک‌تر") + ". از " + m(f(a)) + " به اندازه‌ی " + m(d) + " قدم " + (right ? "به راست" : "به چپ") + " برو، می‌رسی به " + m(f(r)) + "." }; }
      if (t === 1) { const e = R(1, 6);
        return { q: "Ein Hochhaus hat Etagen unter der Erde. Welche Zahl hat die Etage, die " + e + " Etage" + (e > 1 ? "n" : "") + " unter dem Erdgeschoss liegt?",
          qfa: "یک ساختمان بلند طبقه‌های زیرزمینی دارد. طبقه‌ای که " + m(e) + " طبقه پایین‌تر از همکف است، چه شماره‌ای دارد؟", ans: -e,
          expl: "Das Erdgeschoss ist 0. Darunter zählt man −1, −2, −3 … Also " + f(-e) + ".",
          fa: "همکف 0 است. پایین‌تر از آن " + m("−1, −2, −3 …") + " می‌شمریم. پس " + m(f(-e)) + "." }; }
      if (t === 2) { let a, b; do { a = R(-20, 10); b = a + 2 * R(1, 8); } while (b > 20);
        return { q: "Welche ganze Zahl liegt genau in der Mitte zwischen " + f(a) + " und " + f(b) + "?",
          qfa: "کدام عدد صحیح دقیقاً وسطِ " + m(f(a)) + " و " + m(f(b)) + " است؟", ans: (a + b) / 2, line: [a, (b - a) / 2],
          expl: "Der Abstand von " + f(a) + " bis " + f(b) + " ist " + (b - a) + ". Die Hälfte davon ist " + (b - a) / 2 + ". " + f(a) + " + " + (b - a) / 2 + " = " + f((a + b) / 2) + ".",
          fa: "فاصله از " + m(f(a)) + " تا " + m(f(b)) + " برابر " + m(b - a) + " است. نصفش " + m((b - a) / 2) + " است. " + m(f(a) + " + " + (b - a) / 2 + " = " + f((a + b) / 2)) + "." }; }
      const x = nz(-30, 30);
      return { q: "Gib die Gegenzahl von |" + f(x) + "| an.", qfa: "قرینه‌ی " + m("|" + f(x) + "|") + " را بنویس.", ans: -Math.abs(x),
        expl: "Erst den Betrag: |" + f(x) + "| = " + Math.abs(x) + ". Davon die Gegenzahl: " + f(-Math.abs(x)) + ".",
        fa: "اول قدر مطلق: " + m("|" + f(x) + "| = " + Math.abs(x)) + ". بعد قرینه‌اش: " + m(f(-Math.abs(x))) + "." };
    } }
  ],
  test: [0, 0, 1, 1, 2, 2, 3, 3, 3, 0]
};
})();
