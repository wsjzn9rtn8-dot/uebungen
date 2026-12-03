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
function expl2fa(a, op, b, res) {
  const eff = op === "+" ? b : -b; let s = "";
  if (op === "−" && b < 0) s += m(f(a) + " − (" + f(b) + ") = " + f(a) + " + " + f(-b)) + ". منفیِ یک عدد منفی، مثبت می‌شود. ";
  else if (op === "+" && b < 0) s += m(f(a) + " + (" + f(b) + ") = " + f(a) + " − " + f(-b)) + ". جمع با یک عدد منفی یعنی کم کردن. ";
  s += "از " + m(f(a)) + " شروع کن، بعد " + m(f(Math.abs(eff))) + (eff >= 0 ? " قدم به راست" : " قدم به چپ") + " برو. جواب: " + m(f(res)) + ".";
  return s;
}
function expl2ru(a, op, b, res) {
  const eff = op === "+" ? b : -b; let s = "";
  if (op === "−" && b < 0) s += f(a) + " − (" + f(b) + ") = " + f(a) + " + " + f(-b) + ". Минус отрицательное число становится плюсом. ";
  else if (op === "+" && b < 0) s += f(a) + " + (" + f(b) + ") = " + f(a) + " − " + f(-b) + ". Прибавить отрицательное число – значит вычесть его модуль. ";
  s += "Начни с " + f(a) + ", потом " + f(Math.abs(eff)) + (eff >= 0 ? " вправо" : " влево") + ". Ответ: " + f(res) + ".";
  return s;
}
function binTask(a, op, b, br) {
  const res = r1(op === "+" ? a + b : a - b), key = a + (op === "+" ? "+" : "-") + b;
  const q = f(a) + " " + op + " " + (br === "always" ? sb(b) : br ? fb(b) : f(b));
  return { q: q + " =", ans: res, expl: expl2(a, op, b, res), fa: expl2fa(a, op, b, res), ru: expl2ru(a, op, b, res), line: [a, op === "+" ? b : -b], key };
}
AK_DATA[5] = {
  sub: "Plus und Minus: Ich kann ganze Zahlen (ℤ) anschaulich addieren und subtrahieren. Ich kann rationale Zahlen (ℚ) addieren und subtrahieren.",
  merke: ["Eine Zahl subtrahieren heißt ihre Gegenzahl addieren: a − (−b) = a + b",
          "Eine negative Zahl addieren heißt ihren Betrag subtrahieren: a + (−b) = a − b",
          "Auf der Zahlengerade: positive Zahl addieren → nach rechts, negative Zahl addieren → nach links."],
  merkeFa: ["کم کردن یک عدد یعنی جمع کردن با قرینه‌اش: " + m("a − (−b) = a + b"),
            "جمع با یک عدد منفی یعنی کم کردن: " + m("a + (−b) = a − b"),
            "روی محور اعداد: جمع با عدد مثبت یعنی به راست رفتن، جمع با عدد منفی یعنی به چپ رفتن."],
  merkeRu: ["Вычесть число – значит прибавить противоположное ему число: a − (−b) = a + b",
            "Прибавить отрицательное число – значит вычесть его модуль: a + (−b) = a − b",
            "На числовой прямой: прибавляем положительное число → вправо, прибавляем отрицательное число → влево."],
  levels: [
  { title: "Aufzug und Thermometer", titleFa: "آسانسور و دماسنج", titleRu: "Лифт и термометр", info: "Ganze Zahlen anschaulich: Rechne mit Etagen und Temperaturen.",
    tip: "Nach oben oder wärmer → plus rechnen. Nach unten oder kälter → minus rechnen.<br>Etagen unter dem Erdgeschoss und Minusgrade sind negative Zahlen.<br>Bei „Wie viele Etagen“ oder „Um wie viel wärmer“: Ziel minus Start.",
    tipFa: "بالا رفتن یا گرم‌تر شدن: جمع کن. پایین رفتن یا سردتر شدن: کم کن.<br>طبقه‌های زیر همکف و دمای زیر صفر، عدد منفی‌اند.<br>برای «چند طبقه» یا «چقدر گرم‌تر»: مقصد منهای شروع.",
    tipRu: "Вверх или теплее → прибавляй. Вниз или холоднее → вычитай.<br>Этажи ниже первого этажа (0) и минусовая температура – отрицательные числа.<br>Для «на сколько этажей» или «на сколько теплее»: цель минус начало.",
    gen() {
      const t = R(0, 3);
      if (t === 0) { const a = R(-6, 17); let d; do { d = nz(-15, 15); } while (a + d < -6 || a + d > 17);
        return { q: "Du steigst in Etage " + f(a) + " in den Aufzug und fährst " + f(Math.abs(d)) + " Etagen " + (d > 0 ? "nach oben" : "nach unten") + ". In welcher Etage steigst du aus?",
          qfa: "در طبقه‌ی " + m(f(a)) + " سوار آسانسور می‌شوی و " + m(f(Math.abs(d))) + " طبقه " + (d > 0 ? "بالا" : "پایین") + " می‌روی. در کدام طبقه پیاده می‌شوی؟", qru: "Ты садишься в лифт на этаже " + f(a) + " и едешь на " + ruPl(Math.abs(d), "этаж", "этажа", "этажей") + " " + (d > 0 ? "вверх" : "вниз") + ". На каком этаже ты выходишь?", ans: a + d,
          expl: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". Etagen unter der Erde sind negativ, das Erdgeschoss ist 0.", line: [a, d],
          fa: m(f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d)) + ". طبقه‌های زیرزمین منفی‌اند و همکف 0 است.",
          ru: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". Подземные этажи отрицательные, первый этаж – 0." }; }
      if (t === 1) { const a = R(-6, 17); let e; do { e = R(-6, 17); } while (e === a);
        return { q: "Der Aufzug fährt von Etage " + f(a) + " nach Etage " + f(e) + ". Wie viele Etagen fährt er? Schreibe + für aufwärts und − für abwärts.",
          qfa: "آسانسور از طبقه‌ی " + m(f(a)) + " به طبقه‌ی " + m(f(e)) + " می‌رود. چند طبقه جابه‌جا می‌شود؟ برای بالا رفتن + و برای پایین رفتن − بنویس.", qru: "Лифт едет с этажа " + f(a) + " на этаж " + f(e) + ". На сколько этажей он перемещается? Пиши + для движения вверх и − для движения вниз.", ans: e - a,
          expl: "Fahrt = Ausstieg − Einstieg = " + f(e) + " − " + sb(a) + " = " + f(e - a) + ". " + (e > a ? "Er fährt aufwärts, also positiv." : "Er fährt abwärts, also negativ."), line: [a, e - a],
          fa: "جابه‌جایی = مقصد − شروع = " + m(f(e) + " − " + sb(a) + " = " + f(e - a)) + ". " + (e > a ? "بالا می‌رود، پس مثبت." : "پایین می‌رود، پس منفی."),
          ru: "Перемещение = выход − вход = " + f(e) + " − " + sb(a) + " = " + f(e - a) + ". " + (e > a ? "Он едет вверх, значит положительное." : "Он едет вниз, значит отрицательное.") }; }
      if (t === 2) { const a = R(-12, 10), d = nz(-9, 9);
        return { q: "Morgens sind es " + f(a) + " °C. Bis mittags " + (d > 0 ? "steigt" : "fällt") + " die Temperatur um " + f(Math.abs(d)) + " Grad. Wie warm ist es mittags (in °C)?",
          qfa: "صبح دما " + m(f(a) + " °C") + " است. تا ظهر دما " + m(f(Math.abs(d))) + " درجه " + (d > 0 ? "بالا می‌رود" : "پایین می‌آید") + ". ظهر دما چند درجه است؟", qru: "Утром " + f(a) + " °C. К обеду температура " + (d > 0 ? "поднимается" : "опускается") + " на " + ruPl(Math.abs(d), "градус", "градуса", "градусов") + ". Какая температура в обед (в °C)?", ans: a + d,
          expl: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". " + (d > 0 ? "Steigen heißt: auf dem Thermometer nach oben." : "Fallen heißt: auf dem Thermometer nach unten."), line: [a, d],
          fa: m(f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d)) + ". " + (d > 0 ? "بالا رفتن یعنی روی دماسنج به سمت بالا." : "پایین آمدن یعنی روی دماسنج به سمت پایین."),
          ru: f(a) + (d > 0 ? " + " : " − ") + f(Math.abs(d)) + " = " + f(a + d) + ". " + (d > 0 ? "Подниматься – значит на термометре вверх." : "Опускаться – значит на термометре вниз.") }; }
      const a = R(-15, 5); let b; do { b = R(-10, 12); } while (b <= a);
      return { q: "Nachts sind es " + f(a) + " °C, tagsüber " + f(b) + " °C. Um wie viel Grad ist es tagsüber wärmer?",
        qfa: "شب دما " + m(f(a) + " °C") + " و روز " + m(f(b) + " °C") + " است. روز چند درجه گرم‌تر است؟", qru: "Ночью " + f(a) + " °C, днём " + f(b) + " °C. На сколько градусов днём теплее?", ans: b - a,
        expl: f(b) + " − " + sb(a) + " = " + f(b - a) + ". Zähle die Schritte auf dem Thermometer von " + f(a) + " bis " + f(b) + ".", line: [a, b - a],
        fa: m(f(b) + " − " + sb(a) + " = " + f(b - a)) + ". قدم‌ها را روی دماسنج از " + m(f(a)) + " تا " + m(f(b)) + " بشمار.",
        ru: f(b) + " − " + sb(a) + " = " + f(b - a) + ". Посчитай шаги на термометре от " + f(a) + " до " + f(b) + "." };
    } },
  { title: "Ganze Zahlen im Kopf", titleFa: "جمع و تفریق ذهنی اعداد صحیح", titleRu: "Целые числа в уме", info: "Aufgaben wie −7 + 4 oder 3 − 9, ohne Klammern.",
    tip: "Stell dich auf die erste Zahl auf der Zahlengerade.<br>+ heißt nach rechts gehen, − heißt nach links gehen.<br>Beispiel: −3 + 5: von −3 aus 5 nach rechts → 2.",
    tipFa: "روی محور اعداد، روی عدد اول بایست.<br>+ یعنی به راست برو، − یعنی به چپ برو.<br>مثال: " + m("−3 + 5") + ": از " + m("−3") + " پنج قدم به راست، می‌رسی به " + m("2") + ".",
    tipRu: "Встань на первое число на числовой прямой.<br>+ значит идти вправо, − значит идти влево.<br>Пример: −3 + 5: от −3 на 5 вправо → 2.",
    gen() { let t; do { const a = nz(-20, 20), b = R(1, 20), op = pick(["+", "−"]); t = binTask(a, op, b, false); } while (PAPER.has(t.key) || t.ans === 0 && Math.random() < .7); return t; } },
  { title: "Ganze Zahlen mit Klammern", titleFa: "اعداد صحیح با پرانتز", titleRu: "Целые числа со скобками", info: "Plus und Minus mit negativen Zahlen in Klammern, z. B. 4 − (−6).",
    tip: "Erst die Klammer auflösen:<br>Beispiel mit der Zahl 4:<br>+ (−4) wird zu − 4.<br>− (−4) wird zu + 4 (minus minus wird plus).<br>+ (+4) und − (+4) bleiben + 4 und − 4.<br>Dann wie gewohnt auf der Zahlengerade rechnen.",
    tipFa: "اول پرانتز را باز کن:<br>مثال با عدد 4:<br>" + m("+ (−4)") + " می‌شود " + m("− 4") + ".<br>" + m("− (−4)") + " می‌شود " + m("+ 4") + " (منفی در منفی، مثبت می‌شود).<br>" + m("+ (+4)") + " و " + m("− (+4)") + " همان " + m("+ 4") + " و " + m("− 4") + " می‌مانند.<br>بعد مثل همیشه روی محور اعداد حساب کن.",
    tipRu: "Сначала раскрой скобку:<br>Пример с числом 4:<br>+ (−4) становится − 4.<br>− (−4) становится + 4 (минус на минус даёт плюс).<br>+ (+4) и − (+4) остаются + 4 и − 4.<br>Потом считай как обычно на числовой прямой.",
    gen() { let t; do { const a = nz(-20, 20); let b = nz(-20, 20); if (Math.random() < .7) b = -Math.abs(b); t = binTask(a, pick(["+", "−"]), b, "always"); } while (PAPER.has(t.key)); return t; } },
  { title: "Dezimalzahlen", titleFa: "اعداد اعشاری", titleRu: "Десятичные дроби", info: "Rationale Zahlen mit einer Stelle nach dem Komma, z. B. −3,1 + 1,2.",
    tip: "Erst die Klammer auflösen (− (−…) wird +, + (−…) wird −).<br>Dann mit den Kommazahlen rechnen wie mit Geld: −3,10 € + 1,20 €.<br>Wenn die Zahl mit Minus größer ist, wird das Ergebnis negativ.",
    tipFa: "اول پرانتز را باز کن (" + m("− (−…)") + " می‌شود +، " + m("+ (−…)") + " می‌شود −).<br>بعد با عددهای اعشاری مثل پول حساب کن: " + m("−3,10 € + 1,20 €") + ".<br>اگر عددِ منفی بزرگ‌تر باشد، جواب منفی می‌شود.",
    tipRu: "Сначала раскрой скобку (− (−…) становится +, + (−…) становится −).<br>Потом считай с десятичными дробями как с деньгами: −3,10 € + 1,20 €.<br>Если число с минусом больше, ответ будет отрицательным.",
    gen() { let t, a, b; do { a = r1(nz(-99, 99) / 10); b = r1(nz(-99, 99) / 10); t = binTask(a, pick(["+", "−"]), b, b < 0 || Math.random() < .3 ? "always" : false); } while (PAPER.has(t.key) || Number.isInteger(a) && Number.isInteger(b)); return t; } },
  { title: "Gemischt und Knobeln", titleFa: "تمرین‌های ترکیبی و معما", titleRu: "Смешанные задания и головоломки", info: "Drei Zahlen hintereinander und Aufgaben mit Lücke.",
    tip: "Bei drei Zahlen: immer von links nach rechts, Schritt für Schritt.<br>Bei der Lücke: Probiere eine Zahl aus und rechne nach, ob es passt. Oder rechne rückwärts.",
    tipFa: "با سه عدد: همیشه از چپ به راست، قدم به قدم حساب کن.<br>برای جای خالی (☐): یک عدد امتحان کن و ببین درست است یا نه. یا برعکس حساب کن.",
    tipRu: "С тремя числами: всегда слева направо, шаг за шагом.<br>Для пропуска (☐): попробуй число и проверь, подходит ли. Или считай в обратную сторону.",
    gen() {
      if (Math.random() < .5) {
        let a, b, c, o1, o2, x, y, key;
        do { const dec = Math.random() < .35, g = () => dec ? r1(nz(-60, 60) / 10) : nz(-15, 15);
          a = g(); b = g(); c = g(); o1 = pick(["+", "−"]); o2 = pick(["+", "−"]);
          x = r1(o1 === "+" ? a + b : a - b); y = r1(o2 === "+" ? x + c : x - c); key = [a, o1, b, o2, c].join("");
        } while (key === "4−-3+-10");
        return { q: f(a) + " " + o1 + " " + sb(b) + " " + o2 + " " + sb(c) + " =", ans: y,
          expl: "Schritt für Schritt von links: " + f(a) + " " + o1 + " " + sb(b) + " = " + f(x) + ", dann " + f(x) + " " + o2 + " " + sb(c) + " = " + f(y) + ".",
          fa: "قدم به قدم از چپ: " + m(f(a) + " " + o1 + " " + sb(b) + " = " + f(x)) + "، بعد " + m(f(x) + " " + o2 + " " + sb(c) + " = " + f(y)) + ".",
          ru: "Шаг за шагом слева: " + f(a) + " " + o1 + " " + sb(b) + " = " + f(x) + ", потом " + f(x) + " " + o2 + " " + sb(c) + " = " + f(y) + "." };
      }
      const a = nz(-15, 15), x = nz(-15, 15), op = pick(["+", "−"]), res = op === "+" ? a + x : a - x;
      return { q: f(a) + " " + op + " ☐ = " + f(res) + ". Welche Zahl gehört in die Lücke?", qfa: "کدام عدد در جای خالی (☐) قرار می‌گیرد؟", qru: "Какое число стоит в пропуске (☐)?", ans: x,
        expl: op === "+" ? "Gesucht ist, was man zu " + f(a) + " addieren muss: " + f(res) + " − " + sb(a) + " = " + f(x) + ". Probe: " + f(a) + " + " + sb(x) + " = " + f(res) + "."
                         : "Gesucht ist, was man von " + f(a) + " abziehen muss: " + f(a) + " − " + sb(res) + " = " + f(x) + ". Probe: " + f(a) + " − " + sb(x) + " = " + f(res) + ".",
        fa: op === "+" ? "باید پیدا کنیم چه عددی به " + m(f(a)) + " اضافه شود: " + m(f(res) + " − " + sb(a) + " = " + f(x)) + ". امتحان: " + m(f(a) + " + " + sb(x) + " = " + f(res)) + "."
                       : "باید پیدا کنیم چه عددی از " + m(f(a)) + " کم شود: " + m(f(a) + " − " + sb(res) + " = " + f(x)) + ". امتحان: " + m(f(a) + " − " + sb(x) + " = " + f(res)) + ".",
        ru: op === "+" ? "Ищем, что нужно прибавить к " + f(a) + ": " + f(res) + " − " + sb(a) + " = " + f(x) + ". Проверка: " + f(a) + " + " + sb(x) + " = " + f(res) + "."
                       : "Ищем, что нужно вычесть из " + f(a) + ": " + f(a) + " − " + sb(res) + " = " + f(x) + ". Проверка: " + f(a) + " − " + sb(x) + " = " + f(res) + "." };
    } }
  ],
  test: [0, 1, 1, 2, 2, 3, 3, 4, 4, 4]
};
})();
