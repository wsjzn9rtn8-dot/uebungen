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
function whyFa(a, b) {
  const c = cmp(a, b); if (c === "=") return "هر دو عدد برابرند.";
  const lo = Math.min(a, b);
  let s = m(f(lo)) + " روی محور اعداد سمت چپ‌تر است، پس " + m(f(lo)) + " کوچک‌تر است. ";
  if (a < 0 && b < 0) s += "بین دو عدد منفی، عددی که از 0 دورتر است (قدر مطلق بزرگ‌تر) کوچک‌تر است.";
  else if (a < 0 || b < 0) s += "هر عدد منفی از هر عدد مثبت کوچک‌تر است.";
  return s;
}
function whyRu(a, b) {
  const c = cmp(a, b); if (c === "=") return "Оба числа равны.";
  const lo = Math.min(a, b);
  let s = f(lo) + " лежит на числовой прямой левее, значит " + f(lo) + " меньше. ";
  if (a < 0 && b < 0) s += "Из двух отрицательных чисел меньше то, у которого модуль больше.";
  else if (a < 0 || b < 0) s += "Любое отрицательное число меньше любого положительного.";
  return s;
}
const SIGNRU = "(&lt; значит меньше, &gt; значит больше, = значит равно)";
const SIGNFA = "(&lt; یعنی کوچک‌تر، &gt; یعنی بزرگ‌تر، = یعنی مساوی)";
function distinct(n, g) { const s = new Set(); let guard = 0; while (s.size < n && guard++ < 200) s.add(g()); return [...s]; }
const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const DAYSFA = ["دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه", "شنبه", "یکشنبه"];
const ordQ = desc => "Ordne die Zahlen. " + (desc ? "Beginne mit der größten Zahl." : "Beginne mit der kleinsten Zahl.");
const DAYSRU = ["понедельник", "вторник", "среда", "четверг", "пятница", "суббота", "воскресенье"];
const ordQR = desc => "Расставь числа по порядку. " + (desc ? "Начни с самого большого." : "Начни с самого маленького.") + " Нажимай на числа по очереди.";
const ordQF = desc => "عددها را مرتب کن. " + (desc ? "از بزرگ‌ترین عدد شروع کن." : "از کوچک‌ترین عدد شروع کن.") + " روی عددها به ترتیب بزن.";
AK_DATA[4] = {
  sub: "Plus und Minus: Ich kann rationale Zahlen (ℚ) ordnen und vergleichen.",
  merke: ["Auf der Zahlengerade ist die Zahl weiter links immer die kleinere: −5 < −2 < 0 < 3.",
          "Jede negative Zahl ist kleiner als jede positive Zahl.",
          "Bei zwei negativen Zahlen ist die mit dem größeren Betrag kleiner: −8 < −3, denn −8 ist weiter weg von der 0.",
          "< heißt „kleiner als“, > heißt „größer als“. Die Spitze zeigt immer zur kleineren Zahl."],
  merkeFa: ["روی محور اعداد، عددی که سمت چپ‌تر است همیشه کوچک‌تر است: " + m("−5 &lt; −2 &lt; 0 &lt; 3") + ".",
            "هر عدد منفی از هر عدد مثبت کوچک‌تر است.",
            "بین دو عدد منفی، آن که از 0 دورتر است کوچک‌تر است: " + m("−8 &lt; −3") + ".",
            m("&lt;") + " یعنی «کوچک‌تر از» و " + m("&gt;") + " یعنی «بزرگ‌تر از». نوک علامت همیشه به طرف عدد کوچک‌تر است."],
  merkeRu: ["На числовой прямой число левее всегда меньше: −5 &lt; −2 &lt; 0 &lt; 3.",
            "Любое отрицательное число меньше любого положительного.",
            "Из двух отрицательных чисел меньше то, у которого модуль больше: −8 &lt; −3, потому что −8 дальше от 0.",
            "&lt; значит «меньше», &gt; значит «больше». Острие знака всегда показывает на меньшее число."],
  levels: [
  { title: "Ganze Zahlen vergleichen", titleFa: "مقایسه‌ی اعداد صحیح", titleRu: "Сравниваем целые числа", info: "Setze <, > oder = ein.",
    tip: "Stell dir die Zahlengerade vor: Was weiter links liegt, ist kleiner.<br>Jede negative Zahl ist kleiner als jede positive.<br>Bei zwei negativen Zahlen: Die mit dem größeren Betrag ist kleiner (−9 < −2).<br>Die Spitze von < oder > zeigt zur kleineren Zahl.",
    tipFa: "محور اعداد را تصور کن: هر چه سمت چپ‌تر باشد، کوچک‌تر است.<br>هر عدد منفی از هر عدد مثبت کوچک‌تر است.<br>بین دو عدد منفی، آن که از 0 دورتر است کوچک‌تر است (" + m("−9 &lt; −2") + ").<br>نوک " + m("&lt;") + " یا " + m("&gt;") + " به طرف عدد کوچک‌تر است.",
    tipRu: "Представь числовую прямую: что левее, то меньше.<br>Любое отрицательное число меньше любого положительного.<br>Из двух отрицательных меньше то, у которого модуль больше (−9 &lt; −2).<br>Острие &lt; или &gt; показывает на меньшее число.",
    gen() { let a = nz(-30, 30), b = Math.random() < .1 ? a : nz(-30, 30); if (Math.random() < .5 && a !== b) { a = -Math.abs(a); b = -Math.abs(b); }
      return { q: f(a) + " ☐ " + f(b), qfa: "علامت درست را انتخاب کن " + SIGNFA, qru: "Выбери правильный знак " + SIGNRU, type: "choice", opts: ["<", ">", "="], ans: cmp(a, b),
        expl: why(a, b) + " Also: " + f(a) + " " + cmp(a, b) + " " + f(b) + ".", fa: whyFa(a, b) + " پس: " + m(f(a) + " " + esc(cmp(a, b)) + " " + f(b)) + ".", ru: whyRu(a, b) + " Значит: " + f(a) + " " + esc(cmp(a, b)) + " " + f(b) + "." }; } },
  { title: "Rationale Zahlen vergleichen", titleFa: "مقایسه‌ی اعداد اعشاری", titleRu: "Сравниваем десятичные дроби", info: "Dezimalzahlen: Setze <, > oder = ein.",
    tip: "Vergleiche zuerst die Zahl vor dem Komma, dann die Stellen nach dem Komma.<br>Bei negativen Zahlen dreht es sich um: −2,5 ist kleiner als −2,4, weil −2,5 weiter links liegt.<br>Die Spitze von < oder > zeigt zur kleineren Zahl.",
    tipFa: "اول عدد قبل از کاما را مقایسه کن، بعد رقم‌های بعد از کاما را.<br>در عددهای منفی برعکس است: " + m("−2,5") + " کوچک‌تر از " + m("−2,4") + " است، چون سمت چپ‌تر است.<br>نوک " + m("&lt;") + " یا " + m("&gt;") + " به طرف عدد کوچک‌تر است.",
    tipRu: "Сначала сравни число до запятой, потом цифры после запятой.<br>У отрицательных чисел наоборот: −2,5 меньше, чем −2,4, потому что −2,5 левее.<br>Острие &lt; или &gt; показывает на меньшее число.",
    gen() { let a = r1(nz(-80, 80) / 10), b; const t = R(0, 2);
      if (t === 0) b = r2(a + pick([-1, 1]) * R(1, 9) / 100); else if (t === 1) b = -a; else b = r1(nz(-80, 80) / 10);
      if (Math.random() < .08) b = a;
      return { q: f(a) + " ☐ " + f(b), qfa: "علامت درست را انتخاب کن " + SIGNFA, qru: "Выбери правильный знак " + SIGNRU, type: "choice", opts: ["<", ">", "="], ans: cmp(a, b),
        expl: why(a, b) + " Also: " + f(a) + " " + cmp(a, b) + " " + f(b) + ".", fa: whyFa(a, b) + " پس: " + m(f(a) + " " + esc(cmp(a, b)) + " " + f(b)) + ".", ru: whyRu(a, b) + " Значит: " + f(a) + " " + esc(cmp(a, b)) + " " + f(b) + "." }; } },
  { title: "Kleinste und größte Zahl", titleFa: "کوچک‌ترین و بزرگ‌ترین عدد", titleRu: "Самое маленькое и самое большое число", info: "Finde die kleinste oder die größte Zahl.",
    tip: "Suche zuerst die negativen Zahlen. Die kleinste Zahl ist die negative mit dem größten Betrag.<br>Die größte Zahl ist die positive Zahl mit dem größten Betrag.",
    tipFa: "اول عددهای منفی را پیدا کن. کوچک‌ترین عدد، عدد منفی‌ای است که از 0 دورتر است.<br>بزرگ‌ترین عدد، عدد مثبتی است که از 0 دورتر است.",
    tipRu: "Сначала найди отрицательные числа. Самое маленькое – это отрицательное число с самым большим модулем.<br>Самое большое – это положительное число с самым большим модулем.",
    gen() { const dec = Math.random() < .5, nums = distinct(5, () => dec ? r1(nz(-60, 60) / 10) : nz(-25, 25)), small = Math.random() < .5;
      const ans = small ? Math.min(...nums) : Math.max(...nums);
      return { q: "Welche Zahl ist die " + (small ? "kleinste" : "größte") + "?", qfa: "کدام عدد " + (small ? "کوچک‌ترین" : "بزرگ‌ترین") + " است؟", qru: "Какое число " + (small ? "самое маленькое" : "самое большое") + "?", type: "choice", opts: nums.map(f), ans: f(ans),
        expl: "Stell dir die Zahlen auf der Zahlengerade vor. " + (small ? "Die kleinste liegt ganz links: " : "Die größte liegt ganz rechts: ") + f(ans) + ".",
        fa: "عددها را روی محور اعداد تصور کن. " + (small ? "کوچک‌ترین عدد از همه سمت چپ‌تر است: " : "بزرگ‌ترین عدد از همه سمت راست‌تر است: ") + m(f(ans)) + ".",
        ru: "Представь числа на числовой прямой. " + (small ? "Самое маленькое лежит левее всех: " : "Самое большое лежит правее всех: ") + f(ans) + "." }; } },
  { title: "Ganze Zahlen ordnen", titleFa: "مرتب کردن اعداد صحیح", titleRu: "Упорядочиваем целые числа", info: "Bringe die Zahlen in die richtige Reihenfolge.",
    tip: "Fang mit den negativen Zahlen an: Die mit dem größten Betrag kommt zuerst.<br>Dann kommen die positiven Zahlen, von klein nach groß.<br>Vertippt? Drück auf „Neu anfangen“.",
    tipFa: "با عددهای منفی شروع کن: آن که از 0 دورتر است اول می‌آید.<br>بعد عددهای مثبت، از کوچک به بزرگ.<br>اشتباه زدی؟ روی «Neu anfangen» بزن.",
    tipRu: "Начни с отрицательных чисел: первым идёт то, у которого модуль больше.<br>Потом положительные числа, от маленького к большому.<br>Ошибся? Нажми «Neu anfangen» (начать заново).",
    gen() { const nums = distinct(5, () => nz(-30, 30)), desc = Math.random() < .25, s = nums.slice().sort((a, b) => desc ? b - a : a - b);
      return { q: ordQ(desc), qfa: ordQF(desc), qru: ordQR(desc), type: "order", ans: nums, desc,
        expl: "Richtige Reihenfolge: " + s.map(f).join(desc ? " > " : " < ") + ". Negative Zahlen mit großem Betrag liegen ganz links.",
        fa: "ترتیب درست: " + m(s.map(f).join(desc ? " &gt; " : " &lt; ")) + ". عددهای منفی‌ای که از 0 دورترند، از همه سمت چپ‌ترند.",
        ru: "Правильный порядок: " + s.map(f).join(desc ? " &gt; " : " &lt; ") + ". Отрицательные числа с большим модулем лежат левее всех." }; } },
  { title: "Rationale Zahlen ordnen", titleFa: "مرتب کردن اعداد اعشاری", titleRu: "Упорядочиваем десятичные дроби", info: "Dezimalzahlen in die richtige Reihenfolge bringen.",
    tip: "Sortiere erst nach der Zahl vor dem Komma, dann nach den Stellen danach.<br>Bei negativen Zahlen ist die mit dem größeren Betrag kleiner: −3,32 < −2,23.<br>Vertippt? Drück auf „Neu anfangen“.",
    tipFa: "اول بر اساس عدد قبل از کاما مرتب کن، بعد بر اساس رقم‌های بعد از کاما.<br>بین عددهای منفی، آن که از 0 دورتر است کوچک‌تر است: " + m("−3,32 &lt; −2,23") + ".<br>اشتباه زدی؟ روی «Neu anfangen» بزن.",
    tipRu: "Сначала упорядочи по числу до запятой, потом по цифрам после запятой.<br>Из отрицательных чисел меньше то, у которого модуль больше: −3,32 &lt; −2,23.<br>Ошибся? Нажми «Neu anfangen» (начать заново).",
    gen() { const base = R(-5, 3), nums = distinct(5, () => r2(base + R(-15, 15) / 10 + (Math.random() < .3 ? R(1, 9) / 100 : 0))).filter(x => x !== 0);
      while (nums.length < 4) nums.push(r1(base - nums.length)); const desc = Math.random() < .25, s = nums.slice().sort((a, b) => desc ? b - a : a - b);
      return { q: ordQ(desc), qfa: ordQF(desc), qru: ordQR(desc), type: "order", ans: nums, desc,
        expl: "Richtige Reihenfolge: " + s.map(f).join(desc ? " > " : " < ") + ". Tipp: Vergleiche erst die ganzen Zahlen, dann die Stellen nach dem Komma. Bei negativen Zahlen gilt: größerer Betrag → kleinere Zahl.",
        fa: "ترتیب درست: " + m(s.map(f).join(desc ? " &gt; " : " &lt; ")) + ". اول عدد قبل از کاما را مقایسه کن، بعد رقم‌های بعد از کاما. در عددهای منفی: دورتر از 0 یعنی کوچک‌تر.",
        ru: "Правильный порядок: " + s.map(f).join(desc ? " &gt; " : " &lt; ") + ". Сначала сравни целые части, потом цифры после запятой. У отрицательных чисел: больше модуль → меньше число." }; } },
  { title: "Temperaturen in einer Woche", titleFa: "دماهای یک هفته", titleRu: "Температура за неделю", info: "Lies die Tabelle und vergleiche.",
    tip: "Am kältesten = kleinste Zahl, am wärmsten = größte Zahl.<br>Bei Minusgraden: −3,5° ist kälter als −1,2°.",
    tipFa: "سردترین = کوچک‌ترین عدد، گرم‌ترین = بزرگ‌ترین عدد.<br>در دمای زیر صفر: " + m("−3,5°") + " سردتر از " + m("−1,2°") + " است.",
    tipRu: "Холоднее всего = самое маленькое число, теплее всего = самое большое число.<br>При минусовой температуре: −3,5° холоднее, чем −1,2°.",
    gen() { const temps = distinct(7, () => r1(R(-40, 30) / 10)); const cold = Math.random() < .5, v = cold ? Math.min(...temps) : Math.max(...temps), i = temps.indexOf(v), day = DAYS[i];
      const tbl = `<table class="tt"><tr>${DAYS.map(d => `<th>${d.slice(0, 2)}</th>`).join("")}</tr><tr>${temps.map(t => `<td>${f(t)}°</td>`).join("")}</tr></table>`;
      return { q: "Luca hat eine Woche lang im Dezember die Temperatur gemessen. An welchem Tag war es am " + (cold ? "kältesten" : "wärmsten") + "?",
        qfa: "لوکا یک هفته در ماه دسامبر دما را اندازه گرفته است. کدام روز " + (cold ? "سردترین" : "گرم‌ترین") + " بود؟ (Montag = دوشنبه، Dienstag = سه‌شنبه، Mittwoch = چهارشنبه، Donnerstag = پنج‌شنبه، Freitag = جمعه، Samstag = شنبه، Sonntag = یکشنبه)",
        qru: "Лука неделю в декабре измерял температуру. В какой день было " + (cold ? "холоднее" : "теплее") + " всего? (Montag = понедельник, Dienstag = вторник, Mittwoch = среда, Donnerstag = четверг, Freitag = пятница, Samstag = суббота, Sonntag = воскресенье)",
        pic: tbl, type: "choice", opts: DAYS, ans: day,
        expl: (cold ? "Die kleinste Temperatur ist " : "Die größte Temperatur ist ") + f(v) + " °C, gemessen am " + day + ".",
        fa: (cold ? "کمترین دما " : "بیشترین دما ") + m(f(v) + " °C") + " است، در روز " + DAYSFA[i] + " (" + day + ").",
        ru: (cold ? "Самая низкая температура – " : "Самая высокая температура – ") + f(v) + " °C, день: " + DAYSRU[i] + " (" + day + ")." }; } }
  ],
  test: [0, 0, 1, 1, 2, 3, 4, 5, 1, 2]
};
})();
