// AK 6: Rationale Zahlen multiplizieren und dividieren
(() => {
const nn = (a, b) => { let x; do { x = nz(a, b); } while (Math.abs(x) === 1); return x; };
const ruleMul = (a, b) => (a < 0) === (b < 0) ? "Gleiche Vorzeichen ergeben plus." : "Verschiedene Vorzeichen ergeben minus.";
const ruleRu = (a, b) => (a < 0) === (b < 0) ? "Одинаковые знаки дают плюс." : "Разные знаки дают минус.";
const ruleFa = (a, b) => (a < 0) === (b < 0) ? "علامت‌های یکسان، مثبت می‌شوند." : "علامت‌های مختلف، منفی می‌شوند.";
AK_DATA[6] = {
  sub: "Plus und Minus: Ich kann rationale Zahlen (ℚ) multiplizieren und dividieren.",
  merke: ["Rechne zuerst ohne Vorzeichen, dann bestimme das Vorzeichen.",
          "Gleiche Vorzeichen ergeben plus: (+)·(+) = + und (−)·(−) = +",
          "Verschiedene Vorzeichen ergeben minus: (+)·(−) = − und (−)·(+) = −",
          "Beim Dividieren gilt genau dieselbe Regel.",
          "Bei mehreren Faktoren: gerade Anzahl Minuszeichen → plus, ungerade Anzahl → minus."],
  merkeFa: ["اول بدون علامت حساب کن، بعد علامت را تعیین کن.",
            "علامت‌های یکسان، مثبت می‌شوند: " + m("(+)·(+) = +") + " و " + m("(−)·(−) = +"),
            "علامت‌های مختلف، منفی می‌شوند: " + m("(+)·(−) = −") + " و " + m("(−)·(+) = −"),
            "برای تقسیم هم دقیقاً همین قانون است.",
            "با چند عدد: تعداد زوجِ علامت منفی یعنی مثبت، تعداد فردِ علامت منفی یعنی منفی."],
  merkeRu: ["Сначала считай без знаков, потом определи знак.",
            "Одинаковые знаки дают плюс: (+)·(+) = + и (−)·(−) = +",
            "Разные знаки дают минус: (+)·(−) = − и (−)·(+) = −",
            "При делении действует точно такое же правило.",
            "Если множителей несколько: чётное число минусов → плюс, нечётное → минус."],
  levels: [
  { title: "Multiplizieren", titleFa: "ضرب", titleRu: "Умножение", info: "Ganze Zahlen mal nehmen.",
    tip: "1. Rechne erst ohne Vorzeichen, z. B. 4 · 3 = 12.<br>2. Dann das Vorzeichen: gleiche Vorzeichen → +, verschiedene Vorzeichen → −.",
    tipFa: "1. اول بدون علامت حساب کن، مثلاً " + m("4 · 3 = 12") + ".<br>2. بعد علامت: علامت‌های یکسان: +، علامت‌های مختلف: −.",
    tipRu: "1. Сначала считай без знаков, например 4 · 3 = 12.<br>2. Потом знак: одинаковые знаки → +, разные знаки → −.",
    gen() { let a, b; do { a = nn(-12, 12); b = nn(-12, 12); } while (a > 0 && b > 0 && Math.random() < .7);
      return { q: sb(a) + " · " + sb(b) + " =", ans: a * b,
        expl: Math.abs(a) + " · " + Math.abs(b) + " = " + Math.abs(a * b) + ". " + ruleMul(a, b) + " Ergebnis: " + f(a * b) + ".",
        fa: m(Math.abs(a) + " · " + Math.abs(b) + " = " + Math.abs(a * b)) + ". " + ruleFa(a, b) + " جواب: " + m(f(a * b)) + ".",
        ru: Math.abs(a) + " · " + Math.abs(b) + " = " + Math.abs(a * b) + ". " + ruleRu(a, b) + " Ответ: " + f(a * b) + "." }; } },
  { title: "Dividieren", titleFa: "تقسیم", titleRu: "Деление", info: "Ganze Zahlen teilen.",
    tip: "1. Rechne erst ohne Vorzeichen, z. B. 24 : 6 = 4.<br>2. Dann das Vorzeichen: gleiche Vorzeichen → +, verschiedene Vorzeichen → −.",
    tipFa: "1. اول بدون علامت حساب کن، مثلاً " + m("24 : 6 = 4") + ".<br>2. بعد علامت: علامت‌های یکسان: +، علامت‌های مختلف: −.",
    tipRu: "1. Сначала считай без знаков, например 24 : 6 = 4.<br>2. Потом знак: одинаковые знаки → +, разные знаки → −.",
    gen() { let a, b, q; do { b = nn(-12, 12); q = nn(-12, 12); a = b * q; } while (a > 0 && b > 0 && Math.random() < .7);
      return { q: sb(a) + " : " + sb(b) + " =", ans: q,
        expl: Math.abs(a) + " : " + Math.abs(b) + " = " + Math.abs(q) + ". " + ruleMul(a, b) + " Ergebnis: " + f(q) + ".",
        fa: m(Math.abs(a) + " : " + Math.abs(b) + " = " + Math.abs(q)) + ". " + ruleFa(a, b) + " جواب: " + m(f(q)) + ".",
        ru: Math.abs(a) + " : " + Math.abs(b) + " = " + Math.abs(q) + ". " + ruleRu(a, b) + " Ответ: " + f(q) + "." }; } },
  { title: "Vorzeichen bestimmen", titleFa: "تعیین علامت", titleRu: "Определяем знак", info: "Ist das Ergebnis positiv oder negativ? Du musst nicht ausrechnen.",
    tip: "Zähle nur die Minuszeichen in den Klammern.<br>Gerade Anzahl (0, 2, 4) → positiv.<br>Ungerade Anzahl (1, 3, 5) → negativ.",
    tipFa: "فقط علامت‌های منفیِ داخل پرانتزها را بشمار.<br>تعداد زوج (0، 2، 4): مثبت.<br>تعداد فرد (1، 3، 5): منفی.",
    tipRu: "Посчитай только минусы в скобках.<br>Чётное количество (0, 2, 4) → положительное.<br>Нечётное количество (1, 3, 5) → отрицательное.",
    gen() { const n = R(2, 5), fs = Array.from({ length: n }, () => nn(-9, 9)), div = n === 2 && Math.random() < .5;
      const neg = fs.filter(x => x < 0).length, res = neg % 2 ? "negativ (−)" : "positiv (+)";
      return { q: "Ist das Ergebnis positiv oder negativ?<br><span class='big'>" + fs.map(sb).join(div ? " : " : " · ") + "</span>", qfa: "جواب مثبت است یا منفی؟ لازم نیست حساب کنی. (positiv = مثبت، negativ = منفی)", qru: "Ответ положительный или отрицательный? Считать не нужно. (positiv = положительный, negativ = отрицательный)",
        type: "choice", opts: ["positiv (+)", "negativ (−)"], ans: res,
        expl: "Zähle die Minuszeichen: " + neg + ". " + (neg % 2 ? "Ungerade Anzahl → negativ." : "Gerade Anzahl → positiv."),
        fa: "علامت‌های منفی را بشمار: " + m(neg) + ". " + (neg % 2 ? "تعداد فرد است، پس منفی." : "تعداد زوج است، پس مثبت."),
        ru: "Посчитай минусы: " + neg + ". " + (neg % 2 ? "Нечётное количество → отрицательное." : "Чётное количество → положительное.") }; } },
  { title: "Lücken füllen", titleFa: "جای خالی را پر کن", titleRu: "Заполни пропуск", info: "Welche Zahl fehlt?",
    tip: "Rechne rückwärts: Mal wird zu geteilt, geteilt wird zu mal.<br>Beispiel: (−3) · ☐ = 12 → 12 : (−3) = −4.<br>Mach am Ende die Probe.",
    tipFa: "برعکس حساب کن: ضرب تبدیل به تقسیم می‌شود و تقسیم تبدیل به ضرب.<br>مثال: " + m("(−3) · ☐ = 12 → 12 : (−3) = −4") + ".<br>در آخر امتحان کن که درست باشد.",
    tipRu: "Считай в обратную сторону: умножение превращается в деление, деление – в умножение.<br>Пример: (−3) · ☐ = 12 → 12 : (−3) = −4.<br>В конце сделай проверку.",
    gen() { const a = nn(-10, 10), x = nn(-10, 10), p = a * x;
      if (Math.random() < .5) return { q: sb(a) + " · ☐ = " + f(p), qfa: "کدام عدد در جای خالی (☐) قرار می‌گیرد؟", qru: "Какое число стоит в пропуске (☐)?", ans: x,
        expl: "Rechne rückwärts: " + f(p) + " : " + sb(a) + " = " + f(x) + ". Probe: " + sb(a) + " · " + sb(x) + " = " + f(p) + ".",
        fa: "برعکس حساب کن: " + m(f(p) + " : " + sb(a) + " = " + f(x)) + ". امتحان: " + m(sb(a) + " · " + sb(x) + " = " + f(p)) + ".",
        ru: "Считай обратно: " + f(p) + " : " + sb(a) + " = " + f(x) + ". Проверка: " + sb(a) + " · " + sb(x) + " = " + f(p) + "." };
      return { q: "☐ : " + sb(a) + " = " + f(x), qfa: "کدام عدد در جای خالی (☐) قرار می‌گیرد؟", qru: "Какое число стоит в пропуске (☐)?", ans: p,
        expl: "Rechne rückwärts: " + sb(x) + " · " + sb(a) + " = " + f(p) + ". Probe: " + sb(p) + " : " + sb(a) + " = " + f(x) + ".",
        fa: "برعکس حساب کن: " + m(sb(x) + " · " + sb(a) + " = " + f(p)) + ". امتحان: " + m(sb(p) + " : " + sb(a) + " = " + f(x)) + ".",
        ru: "Считай обратно: " + sb(x) + " · " + sb(a) + " = " + f(p) + ". Проверка: " + sb(p) + " : " + sb(a) + " = " + f(x) + "." }; } },
  { title: "Dezimalzahlen und mehrere Faktoren", titleFa: "اعداد اعشاری و چند عدد", titleRu: "Десятичные дроби и несколько множителей", info: "Kommazahlen und Ketten.",
    tip: "Rechne erst ohne Vorzeichen, z. B. 0,5 · 6 = 3.<br>Dann zähle die Minuszeichen: gerade Anzahl → +, ungerade Anzahl → −.",
    tipFa: "اول بدون علامت حساب کن، مثلاً " + m("0,5 · 6 = 3") + ".<br>بعد علامت‌های منفی را بشمار: تعداد زوج: +، تعداد فرد: −.",
    tipRu: "Сначала считай без знаков, например 0,5 · 6 = 3.<br>Потом посчитай минусы: чётное количество → +, нечётное → −.",
    gen() { const t = R(0, 2);
      if (t === 0) { const a = r1(nn(-15, 15) / 10) || .5, b = nn(-9, 9), p = r2(a * b);
        return { q: sb(a) + " · " + sb(b) + " =", ans: p,
          expl: f(Math.abs(a)) + " · " + Math.abs(b) + " = " + f(Math.abs(p)) + ". " + ruleMul(a, b) + " Ergebnis: " + f(p) + ".",
          fa: m(f(Math.abs(a)) + " · " + Math.abs(b) + " = " + f(Math.abs(p))) + ". " + ruleFa(a, b) + " جواب: " + m(f(p)) + ".",
          ru: f(Math.abs(a)) + " · " + Math.abs(b) + " = " + f(Math.abs(p)) + ". " + ruleRu(a, b) + " Ответ: " + f(p) + "." }; }
      if (t === 1) { const b = nn(-9, 9), q = r1(nn(-15, 15) / 10) || .5, a = r2(b * q);
        return { q: sb(a) + " : " + sb(b) + " =", ans: q,
          expl: f(Math.abs(a)) + " : " + Math.abs(b) + " = " + f(Math.abs(q)) + ". " + ruleMul(a, b) + " Ergebnis: " + f(q) + ".",
          fa: m(f(Math.abs(a)) + " : " + Math.abs(b) + " = " + f(Math.abs(q))) + ". " + ruleFa(a, b) + " جواب: " + m(f(q)) + ".",
          ru: f(Math.abs(a)) + " : " + Math.abs(b) + " = " + f(Math.abs(q)) + ". " + ruleRu(a, b) + " Ответ: " + f(q) + "." }; }
      const fs = [nn(-6, 6), nn(-5, 5), nn(-4, 4)], p = fs[0] * fs[1] * fs[2], neg = fs.filter(x => x < 0).length;
      return { q: fs.map(sb).join(" · ") + " =", ans: p,
        expl: "Ohne Vorzeichen: " + fs.map(Math.abs).join(" · ") + " = " + Math.abs(p) + ". " + neg + " Minuszeichen → " + (neg % 2 ? "negativ" : "positiv") + ". Ergebnis: " + f(p) + ".",
        fa: "بدون علامت: " + m(fs.map(Math.abs).join(" · ") + " = " + Math.abs(p)) + ". " + m(neg) + " علامت منفی، پس " + (neg % 2 ? "منفی" : "مثبت") + ". جواب: " + m(f(p)) + ".",
        ru: "Без знаков: " + fs.map(Math.abs).join(" · ") + " = " + Math.abs(p) + ". Минусов: " + neg + " → " + (neg % 2 ? "отрицательное" : "положительное") + ". Ответ: " + f(p) + "." }; } }
  ],
  test: [0, 0, 1, 1, 2, 3, 3, 4, 4, 4]
};
})();
