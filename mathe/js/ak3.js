// AK 3: Rationale Zahlen an der Zahlengerade
(() => {
const Q = "Welche Zahl gehört an die Stelle mit dem Fragezeichen?", QF = "کدام عدد جای علامت سؤال است؟", QR = "Какое число стоит на месте вопросительного знака?";
AK_DATA[3] = {
  sub: "Plus und Minus: Ich kenne rationale Zahlen (ℚ). Ich kann rationale Zahlen an der Zahlengerade ablesen und eintragen.",
  merke: ["Rationale Zahlen (ℚ) sind alle Zahlen, die man als Bruch schreiben kann, auch Dezimalzahlen wie −2,5 oder 0,75.",
          "Zuerst herausfinden: Wie viel ist ein Teilstrich wert? Abstand zwischen zwei beschrifteten Zahlen geteilt durch die Anzahl der Abschnitte.",
          "Links von der 0 sind die Zahlen negativ. −2,1 liegt links von −2, denn −2,1 ist kleiner als −2."],
  merkeFa: ["اعداد گویا (ℚ) همه‌ی عددهایی هستند که می‌شود به صورت کسر نوشت، مثل عددهای اعشاری " + m("−2,5") + " یا " + m("0,75") + ". (در آلمان به جای ممیز، کاما می‌نویسند.)",
            "اول بفهم هر خط کوچک چقدر ارزش دارد: فاصله‌ی بین دو عدد شماره‌دار را بر تعداد قسمت‌ها تقسیم کن.",
            "سمت چپ 0 عددها منفی‌اند. " + m("−2,1") + " سمت چپ " + m("−2") + " است، چون " + m("−2,1") + " کوچک‌تر از " + m("−2") + " است."],
  merkeRu: ["Рациональные числа (ℚ) – это все числа, которые можно записать дробью, в том числе десятичные дроби, например −2,5 или 0,75.",
            "Сначала выясни: сколько стоит одна чёрточка? Расстояние между двумя подписанными числами раздели на количество отрезков.",
            "Слева от 0 числа отрицательные. −2,1 лежит левее −2, потому что −2,1 меньше, чем −2."],
  levels: [
  { title: "Zehntel ablesen", titleFa: "خواندن دهم‌ها", titleRu: "Читаем десятые", info: "Ein Teilstrich ist 0,1 wert.",
    tip: "Zwischen zwei ganzen Zahlen sind 10 Abschnitte. Jeder Teilstrich ist also 0,1.<br>Zähle von der ganzen Zahl links vom Pfeil die Striche bis zum Pfeil.<br>Achtung bei negativen Zahlen: Rechts von −2 kommt −1,9, −1,8 …",
    tipFa: "بین دو عدد صحیح 10 قسمت هست. پس هر خط کوچک " + m("0,1") + " است.<br>از عدد صحیحِ سمت چپ فلش، خط‌ها را تا فلش بشمار.<br>مراقب عددهای منفی باش: سمت راستِ " + m("−2") + " می‌آید " + m("−1,9 , −1,8 …"),
    tipRu: "Между двумя целыми числами 10 отрезков. Значит, каждая чёрточка – 0,1.<br>Считай чёрточки от целого числа слева от стрелки до стрелки.<br>Осторожно с отрицательными числами: справа от −2 идут −1,9, −1,8 …",
    gen() { const a = R(-4, 2), lo = a * 10, hi = lo + 20; let k; do { k = R(lo + 1, hi - 1); } while (k % 10 === 0);
      return { q: Q, qfa: QF, qru: QR, pic: readLine({ lo, hi, unit: .1, labels: [lo, lo + 10, hi], marks: [{ k, t: "?" }] }), ans: r1(k / 10), key: "z" + k,
        expl: "Zwischen zwei ganzen Zahlen gibt es 10 Abschnitte, also ist ein Teilstrich 0,1. " + (k < 0 ? "Achtung: Links von der 0 zählst du von der ganzen Zahl aus weiter ins Negative. " : "") + "Lösung: " + f(k / 10) + ".",
        fa: "بین دو عدد صحیح 10 قسمت هست، پس هر خط " + m("0,1") + " است. " + (k < 0 ? "مراقب باش: سمت چپ 0 عددها منفی‌اند. " : "") + "پاسخ: " + m(f(k / 10)) + ".",
        ru: "Между двумя целыми числами 10 отрезков, значит одна чёрточка – 0,1. " + (k < 0 ? "Осторожно: слева от 0 считаешь от целого числа дальше в минус. " : "") + "Ответ: " + f(k / 10) + "." }; } },
  { title: "Halbe und Fünftel", titleFa: "نصف‌ها و پنجم‌ها", titleRu: "Половины и пятые", info: "Finde zuerst heraus, wie viel ein Teilstrich wert ist.",
    tip: "Zähle zuerst die Abschnitte zwischen zwei ganzen Zahlen.<br>2 Abschnitte → ein Strich ist 0,5. 5 Abschnitte → ein Strich ist 0,2.<br>Dann von der ganzen Zahl aus in diesen Schritten weiterzählen.",
    tipFa: "اول قسمت‌های بین دو عدد صحیح را بشمار.<br>2 قسمت: هر خط " + m("0,5") + " است. 5 قسمت: هر خط " + m("0,2") + " است.<br>بعد از عدد صحیح با همین قدم‌ها جلو برو.",
    tipRu: "Сначала посчитай отрезки между двумя целыми числами.<br>2 отрезка → одна чёрточка – 0,5. 5 отрезков → одна чёрточка – 0,2.<br>Потом считай от целого числа такими шагами.",
    gen() { const unit = pick([.5, .2]), per = Math.round(1 / unit), a = R(-5, 2), lo = a * per, hi = lo + 3 * per; let k; do { k = R(lo + 1, hi - 1); } while (k % per === 0);
      const lab = []; for (let j = lo; j <= hi; j += per) lab.push(j);
      return { q: Q, qfa: QF, qru: QR, pic: readLine({ lo, hi, unit, labels: lab, marks: [{ k, t: "?" }] }), ans: r2(k * unit), key: "h" + unit + k,
        expl: "Zwischen zwei ganzen Zahlen sind " + per + " Abschnitte, also ist ein Teilstrich 1 : " + per + " = " + f(unit) + ". Lösung: " + f(k * unit) + ".",
        fa: "بین دو عدد صحیح " + m(per) + " قسمت هست، پس هر خط " + m("1 : " + per + " = " + f(unit)) + " است. پاسخ: " + m(f(k * unit)) + ".",
        ru: "Между двумя целыми числами " + ruPl(per, "отрезок", "отрезка", "отрезков") + ", значит одна чёрточка – 1 : " + per + " = " + f(unit) + ". Ответ: " + f(k * unit) + "." }; } },
  { title: "Hundertstel ablesen", titleFa: "خواندن صدم‌ها", titleRu: "Читаем сотые", info: "Ganz genau hinschauen: Ein Teilstrich ist 0,01 wert.",
    tip: "Zwischen den beiden beschrifteten Zahlen liegt 0,1. Das sind 10 Abschnitte, also ist ein Strich 0,01.<br>Zähle von der linken Zahl aus nach rechts: z. B. −2,50 → −2,49 → −2,48 …",
    tipFa: "فاصله‌ی دو عدد شماره‌دار " + m("0,1") + " است. این 10 قسمت است، پس هر خط " + m("0,01") + " است.<br>از عدد سمت چپ به راست بشمار، مثلاً " + m("−2,50 → −2,49 → −2,48 …"),
    tipRu: "Между двумя подписанными числами 0,1. Это 10 отрезков, значит одна чёрточка – 0,01.<br>Считай от левого числа вправо: например, −2,50 → −2,49 → −2,48 …",
    gen() { const a = R(-40, 20), lo = a * 10, hi = lo + 10; let k; do { k = R(lo + 1, hi - 1); } while (k === lo + 5 && Math.random() < .5);
      return { q: Q, qfa: QF, qru: QR, pic: readLine({ lo, hi, unit: .01, labels: [lo, hi], marks: [{ k, t: "?" }] }), ans: r2(k / 100), key: "u" + k,
        expl: "Von " + f(lo / 100) + " bis " + f(hi / 100) + " sind es 0,1. Das sind 10 Abschnitte, also ist ein Teilstrich 0,01. Lösung: " + f(k / 100) + ".",
        fa: "از " + m(f(lo / 100)) + " تا " + m(f(hi / 100)) + " فاصله " + m("0,1") + " است. این 10 قسمت است، پس هر خط " + m("0,01") + " است. پاسخ: " + m(f(k / 100)) + ".",
        ru: "От " + f(lo / 100) + " до " + f(hi / 100) + " – это 0,1. Это 10 отрезков, значит одна чёрточка – 0,01. Ответ: " + f(k / 100) + "." }; } },
  { title: "Gegenzahl, Betrag und Mitte", titleFa: "قرینه، قدر مطلق و وسط", titleRu: "Противоположное число, модуль и середина", info: "Rationale Zahlen ohne Bild.",
    tip: "Gegenzahl: nur das Vorzeichen umdrehen.<br>Betrag: Abstand zur 0, also Minus weglassen.<br>Mitte: Abstand ausrechnen, halbieren, von der kleineren Zahl aus dazuzählen.",
    tipFa: "قرینه (Gegenzahl): فقط علامت را برعکس کن.<br>قدر مطلق (Betrag): فاصله تا 0، پس منفی را حذف کن.<br>وسط (Mitte): فاصله را حساب کن، نصف کن، به عدد کوچک‌تر اضافه کن.",
    tipRu: "Противоположное число (Gegenzahl): просто поменяй знак.<br>Модуль (Betrag): расстояние до 0, то есть убери минус.<br>Середина (Mitte): найди расстояние, раздели пополам, прибавь к меньшему числу.",
    gen() {
      const t = R(0, 2), x = r1(nz(-99, 99) / 10) || 1.5;
      if (t === 0) return { q: "Gib die Gegenzahl von " + f(x) + " an.", qfa: "قرینه‌ی " + m(f(x)) + " را بنویس.", qru: "Запиши число, противоположное " + f(x) + ".", ans: -x,
        expl: "Gleicher Abstand zur 0, andere Seite: " + f(-x) + ".", fa: "همان فاصله تا 0، طرف دیگر: " + m(f(-x)) + ".", ru: "То же расстояние до 0, другая сторона: " + f(-x) + "." };
      if (t === 1) { const y = r2(nz(-999, 999) / 100);
        return { q: "|" + f(y) + "| =", qfa: "قدر مطلق " + m(f(y)) + " چند است؟", qru: "Чему равен модуль числа " + f(y) + "?", ans: Math.abs(y),
          expl: "Der Betrag ist der Abstand zur 0: " + f(Math.abs(y)) + ".", fa: "قدر مطلق یعنی فاصله تا 0: " + m(f(Math.abs(y))) + ".", ru: "Модуль – это расстояние до 0: " + f(Math.abs(y)) + "." }; }
      const a = r1(R(-40, 30) / 10), b = r1(a + 2 * R(1, 6) / 10), h = r2((b - a) / 2), mid = r2((a + b) / 2);
      return { q: "Welche Zahl liegt genau in der Mitte zwischen " + f(a) + " und " + f(b) + "?", qfa: "کدام عدد دقیقاً وسطِ " + m(f(a)) + " و " + m(f(b)) + " است؟", qru: "Какое число лежит ровно посередине между " + f(a) + " и " + f(b) + "?", ans: mid, line: [a, h],
        expl: "Abstand: " + f(r1(b - a)) + ". Die Hälfte davon: " + f(h) + ". " + f(a) + " + " + f(h) + " = " + f(mid) + ".",
        fa: "فاصله: " + m(f(r1(b - a))) + ". نصفش: " + m(f(h)) + ". " + m(f(a) + " + " + f(h) + " = " + f(mid)) + ".",
        ru: "Расстояние: " + f(r1(b - a)) + ". Половина: " + f(h) + ". " + f(a) + " + " + f(h) + " = " + f(mid) + "." };
    } }
  ],
  test: [0, 0, 0, 1, 1, 2, 2, 3, 3, 3]
};
})();
