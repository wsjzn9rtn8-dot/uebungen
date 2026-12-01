// AK 6: Rationale Zahlen multiplizieren und dividieren
(() => {
const nn = (a, b) => { let x; do { x = nz(a, b); } while (Math.abs(x) === 1); return x; };
const ruleMul = (a, b) => (a < 0) === (b < 0) ? "Gleiche Vorzeichen ergeben plus." : "Verschiedene Vorzeichen ergeben minus.";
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
  levels: [
  { title: "Multiplizieren", titleFa: "ضرب", info: "Ganze Zahlen mal nehmen.",
    tip: "1. Rechne erst ohne Vorzeichen, z. B. 4 · 3 = 12.<br>2. Dann das Vorzeichen: gleiche Vorzeichen → +, verschiedene Vorzeichen → −.",
    tipFa: "1. اول بدون علامت حساب کن، مثلاً " + m("4 · 3 = 12") + ".<br>2. بعد علامت: علامت‌های یکسان: +، علامت‌های مختلف: −.",
    gen() { let a, b; do { a = nn(-12, 12); b = nn(-12, 12); } while (a > 0 && b > 0 && Math.random() < .7);
      return { q: sb(a) + " · " + sb(b) + " =", ans: a * b,
        expl: Math.abs(a) + " · " + Math.abs(b) + " = " + Math.abs(a * b) + ". " + ruleMul(a, b) + " Ergebnis: " + f(a * b) + ".",
        fa: m(Math.abs(a) + " · " + Math.abs(b) + " = " + Math.abs(a * b)) + ". " + ruleFa(a, b) + " جواب: " + m(f(a * b)) + "." }; } },
  { title: "Dividieren", titleFa: "تقسیم", info: "Ganze Zahlen teilen.",
    tip: "1. Rechne erst ohne Vorzeichen, z. B. 24 : 6 = 4.<br>2. Dann das Vorzeichen: gleiche Vorzeichen → +, verschiedene Vorzeichen → −.",
    tipFa: "1. اول بدون علامت حساب کن، مثلاً " + m("24 : 6 = 4") + ".<br>2. بعد علامت: علامت‌های یکسان: +، علامت‌های مختلف: −.",
    gen() { let a, b, q; do { b = nn(-12, 12); q = nn(-12, 12); a = b * q; } while (a > 0 && b > 0 && Math.random() < .7);
      return { q: sb(a) + " : " + sb(b) + " =", ans: q,
        expl: Math.abs(a) + " : " + Math.abs(b) + " = " + Math.abs(q) + ". " + ruleMul(a, b) + " Ergebnis: " + f(q) + ".",
        fa: m(Math.abs(a) + " : " + Math.abs(b) + " = " + Math.abs(q)) + ". " + ruleFa(a, b) + " جواب: " + m(f(q)) + "." }; } },
  { title: "Vorzeichen bestimmen", titleFa: "تعیین علامت", info: "Ist das Ergebnis positiv oder negativ? Du musst nicht ausrechnen.",
    tip: "Zähle nur die Minuszeichen in den Klammern.<br>Gerade Anzahl (0, 2, 4) → positiv.<br>Ungerade Anzahl (1, 3, 5) → negativ.",
    tipFa: "فقط علامت‌های منفیِ داخل پرانتزها را بشمار.<br>تعداد زوج (0، 2، 4): مثبت.<br>تعداد فرد (1، 3، 5): منفی.",
    gen() { const n = R(2, 5), fs = Array.from({ length: n }, () => nn(-9, 9)), div = n === 2 && Math.random() < .5;
      const neg = fs.filter(x => x < 0).length, res = neg % 2 ? "negativ (−)" : "positiv (+)";
      return { q: "Ist das Ergebnis positiv oder negativ?<br><span class='big'>" + fs.map(sb).join(div ? " : " : " · ") + "</span>", qfa: "جواب مثبت است یا منفی؟ لازم نیست حساب کنی. (positiv = مثبت، negativ = منفی)",
        type: "choice", opts: ["positiv (+)", "negativ (−)"], ans: res,
        expl: "Zähle die Minuszeichen: " + neg + ". " + (neg % 2 ? "Ungerade Anzahl → negativ." : "Gerade Anzahl → positiv."),
        fa: "علامت‌های منفی را بشمار: " + m(neg) + ". " + (neg % 2 ? "تعداد فرد است، پس منفی." : "تعداد زوج است، پس مثبت.") }; } },
  { title: "Lücken füllen", titleFa: "جای خالی را پر کن", info: "Welche Zahl fehlt?",
    tip: "Rechne rückwärts: Mal wird zu geteilt, geteilt wird zu mal.<br>Beispiel: (−3) · ☐ = 12 → 12 : (−3) = −4.<br>Mach am Ende die Probe.",
    tipFa: "برعکس حساب کن: ضرب تبدیل به تقسیم می‌شود و تقسیم تبدیل به ضرب.<br>مثال: " + m("(−3) · ☐ = 12 → 12 : (−3) = −4") + ".<br>در آخر امتحان کن که درست باشد.",
    gen() { const a = nn(-10, 10), x = nn(-10, 10), p = a * x;
      if (Math.random() < .5) return { q: sb(a) + " · ☐ = " + f(p), qfa: "کدام عدد در جای خالی (☐) قرار می‌گیرد؟", ans: x,
        expl: "Rechne rückwärts: " + f(p) + " : " + sb(a) + " = " + f(x) + ". Probe: " + sb(a) + " · " + sb(x) + " = " + f(p) + ".",
        fa: "برعکس حساب کن: " + m(f(p) + " : " + sb(a) + " = " + f(x)) + ". امتحان: " + m(sb(a) + " · " + sb(x) + " = " + f(p)) + "." };
      return { q: "☐ : " + sb(a) + " = " + f(x), qfa: "کدام عدد در جای خالی (☐) قرار می‌گیرد؟", ans: p,
        expl: "Rechne rückwärts: " + sb(x) + " · " + sb(a) + " = " + f(p) + ". Probe: " + sb(p) + " : " + sb(a) + " = " + f(x) + ".",
        fa: "برعکس حساب کن: " + m(sb(x) + " · " + sb(a) + " = " + f(p)) + ". امتحان: " + m(sb(p) + " : " + sb(a) + " = " + f(x)) + "." }; } },
  { title: "Dezimalzahlen und mehrere Faktoren", titleFa: "اعداد اعشاری و چند عدد", info: "Kommazahlen und Ketten.",
    tip: "Rechne erst ohne Vorzeichen, z. B. 0,5 · 6 = 3.<br>Dann zähle die Minuszeichen: gerade Anzahl → +, ungerade Anzahl → −.",
    tipFa: "اول بدون علامت حساب کن، مثلاً " + m("0,5 · 6 = 3") + ".<br>بعد علامت‌های منفی را بشمار: تعداد زوج: +، تعداد فرد: −.",
    gen() { const t = R(0, 2);
      if (t === 0) { const a = r1(nn(-15, 15) / 10) || .5, b = nn(-9, 9), p = r2(a * b);
        return { q: sb(a) + " · " + sb(b) + " =", ans: p,
          expl: f(Math.abs(a)) + " · " + Math.abs(b) + " = " + f(Math.abs(p)) + ". " + ruleMul(a, b) + " Ergebnis: " + f(p) + ".",
          fa: m(f(Math.abs(a)) + " · " + Math.abs(b) + " = " + f(Math.abs(p))) + ". " + ruleFa(a, b) + " جواب: " + m(f(p)) + "." }; }
      if (t === 1) { const b = nn(-9, 9), q = r1(nn(-15, 15) / 10) || .5, a = r2(b * q);
        return { q: sb(a) + " : " + sb(b) + " =", ans: q,
          expl: f(Math.abs(a)) + " : " + Math.abs(b) + " = " + f(Math.abs(q)) + ". " + ruleMul(a, b) + " Ergebnis: " + f(q) + ".",
          fa: m(f(Math.abs(a)) + " : " + Math.abs(b) + " = " + f(Math.abs(q))) + ". " + ruleFa(a, b) + " جواب: " + m(f(q)) + "." }; }
      const fs = [nn(-6, 6), nn(-5, 5), nn(-4, 4)], p = fs[0] * fs[1] * fs[2], neg = fs.filter(x => x < 0).length;
      return { q: fs.map(sb).join(" · ") + " =", ans: p,
        expl: "Ohne Vorzeichen: " + fs.map(Math.abs).join(" · ") + " = " + Math.abs(p) + ". " + neg + " Minuszeichen → " + (neg % 2 ? "negativ" : "positiv") + ". Ergebnis: " + f(p) + ".",
        fa: "بدون علامت: " + m(fs.map(Math.abs).join(" · ") + " = " + Math.abs(p)) + ". " + m(neg) + " علامت منفی، پس " + (neg % 2 ? "منفی" : "مثبت") + ". جواب: " + m(f(p)) + "." }; } }
  ],
  test: [0, 0, 1, 1, 2, 3, 3, 4, 4, 4]
};
})();
