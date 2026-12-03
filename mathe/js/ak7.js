// AK 7: Das erweiterte Koordinatensystem
(() => {
const P = () => [R(-6, 6), R(-6, 6)];
const pp = (x, y) => "(" + f(x) + " | " + f(y) + ")";
const quad = (x, y) => x === 0 || y === 0 ? "auf einer Achse" : x > 0 ? (y > 0 ? "I" : "IV") : (y > 0 ? "II" : "III");
const L = () => pick(["A", "B", "C", "P", "Q", "R", "S"]);
const walk = (x, y) => "Laufe vom Ursprung " + Math.abs(x) + (x >= 0 ? " nach rechts" : " nach links") + " und dann " + Math.abs(y) + (y >= 0 ? " nach oben" : " nach unten") + ".";
const walkFa = (x, y) => "از مبدأ " + m(Math.abs(x)) + " خانه " + (x >= 0 ? "به راست" : "به چپ") + " برو و بعد " + m(Math.abs(y)) + " خانه " + (y >= 0 ? "به بالا" : "به پایین") + ".";
const walkRu = (x, y) => "Иди от начала координат на " + Math.abs(x) + (x >= 0 ? " вправо" : " влево") + ", а потом на " + Math.abs(y) + (y >= 0 ? " вверх" : " вниз") + ".";
AK_DATA[7] = {
  sub: "Plus und Minus: Ich kann mich im erweiterten Koordinatensystem orientieren.",
  merke: ["Ein Punkt wird so geschrieben: P(x | y). Zuerst x (nach rechts oder links), dann y (nach oben oder unten).",
          "Merksatz: Erst laufen, dann springen. Vom Ursprung (0 | 0) zuerst auf der x-Achse laufen, dann nach oben oder unten.",
          "Negative x-Werte: nach links. Negative y-Werte: nach unten.",
          "Die vier Quadranten: I oben rechts, II oben links, III unten links, IV unten rechts."],
  merkeFa: ["یک نقطه را این‌طور می‌نویسیم: " + m("P(x | y)") + ". اول x (به راست یا چپ)، بعد y (به بالا یا پایین).",
            "اول راه برو، بعد بپر: از مبدأ " + m("(0 | 0)") + " اول روی محور x حرکت کن، بعد بالا یا پایین برو.",
            "x منفی: به چپ. y منفی: به پایین.",
            "چهار ناحیه (Quadrant): I بالا راست، II بالا چپ، III پایین چپ، IV پایین راست."],
  merkeRu: ["Точку записывают так: P(x | y). Сначала x (вправо или влево), потом y (вверх или вниз).",
            "Правило: сначала идём, потом прыгаем. От начала координат (0 | 0) сначала идём по оси x, потом вверх или вниз.",
            "Отрицательные x: влево. Отрицательные y: вниз.",
            "Четыре четверти (Quadranten): I справа вверху, II слева вверху, III слева внизу, IV справа внизу."],
  levels: [
  { title: "Punkte ablesen", titleFa: "خواندن مختصات نقطه", titleRu: "Считываем координаты точки", info: "Lies die Koordinaten des Punktes ab.",
    tip: "Erst laufen, dann springen:<br>1. Vom Punkt senkrecht hoch oder runter zur x-Achse schauen → das ist x.<br>2. Vom Punkt waagerecht zur y-Achse schauen → das ist y.<br>Links von der y-Achse ist x negativ, unter der x-Achse ist y negativ.",
    tipFa: "اول راه برو، بعد بپر:<br>1. از نقطه مستقیم بالا یا پایین به محور x نگاه کن: این x است.<br>2. از نقطه افقی به محور y نگاه کن: این y است.<br>سمت چپ محور y، x منفی است. زیر محور x، y منفی است.",
    tipRu: "Сначала идём, потом прыгаем:<br>1. От точки посмотри прямо вверх или вниз на ось x → это x.<br>2. От точки посмотри по горизонтали на ось y → это y.<br>Левее оси y x отрицательный, ниже оси x y отрицательный.",
    gen() { let x, y; do { [x, y] = P(); } while (x === 0 && y === 0 || (x >= 0 && y >= 0 && Math.random() < .6)); const n = L();
      return { q: "Gib die Koordinaten von " + n + " an.", qfa: "مختصات نقطه‌ی " + m(n) + " را بنویس (x و y).", qru: "Запиши координаты точки " + n + " (x и y).", pic: grid([{ x, y, t: n }]), type: "pair", ans: [x, y], key: "a" + x + "," + y,
        expl: walk(x, y) + " Also " + n + pp(x, y) + ".", fa: walkFa(x, y) + " پس " + m(n + pp(x, y)) + ".", ru: walkRu(x, y) + " Значит " + n + pp(x, y) + "." }; } },
  { title: "Quadranten", titleFa: "ناحیه‌ها", titleRu: "Четверти", info: "In welchem Quadranten liegt der Punkt?",
    tip: "Schau auf die Vorzeichen:<br>x +, y + → I (oben rechts)<br>x −, y + → II (oben links)<br>x −, y − → III (unten links)<br>x +, y − → IV (unten rechts)<br>Ist eine Zahl 0, liegt der Punkt auf einer Achse.",
    tipFa: "به علامت‌ها نگاه کن:<br>" + m("x +, y +") + ": ناحیه‌ی I (بالا راست)<br>" + m("x −, y +") + ": ناحیه‌ی II (بالا چپ)<br>" + m("x −, y −") + ": ناحیه‌ی III (پایین چپ)<br>" + m("x +, y −") + ": ناحیه‌ی IV (پایین راست)<br>اگر یکی از عددها 0 باشد، نقطه روی یک محور است («auf einer Achse»).",
    tipRu: "Посмотри на знаки:<br>x +, y + → I (справа вверху)<br>x −, y + → II (слева вверху)<br>x −, y − → III (слева внизу)<br>x +, y − → IV (справа внизу)<br>Если одно из чисел 0, точка лежит на оси («auf einer Achse»).",
    gen() { let x, y; do { [x, y] = P(); } while ((x === 0 || y === 0) && Math.random() < .75); const n = L(), a = quad(x, y);
      const sx = x > 0 ? "positiv (rechts)" : x < 0 ? "negativ (links)" : "0", sy = y > 0 ? "positiv (oben)" : y < 0 ? "negativ (unten)" : "0";
      const rx = x > 0 ? "положительный (вправо)" : x < 0 ? "отрицательный (влево)" : "0", ry = y > 0 ? "положительный (вверх)" : y < 0 ? "отрицательный (вниз)" : "0";
      const fx = x > 0 ? "مثبت (راست)" : x < 0 ? "منفی (چپ)" : "0", fy = y > 0 ? "مثبت (بالا)" : y < 0 ? "منفی (پایین)" : "0";
      return { q: "In welchem Quadranten liegt " + n + pp(x, y) + "?", qfa: "نقطه‌ی " + m(n + pp(x, y)) + " در کدام ناحیه است؟ («auf einer Achse» یعنی روی محور)", qru: "В какой четверти лежит точка " + n + pp(x, y) + "? («auf einer Achse» значит на оси)",
        type: "choice", opts: ["I", "II", "III", "IV", "auf einer Achse"], ans: a, solPic: grid([{ x, y, t: n }], { quadrants: true }),
        expl: "x ist " + sx + ", y ist " + sy + ". " + (a === "auf einer Achse" ? "Ist eine Koordinate 0, liegt der Punkt auf einer Achse." : "Das ist Quadrant " + a + "."),
        fa: "x " + fx + " است و y " + fy + " است. " + (a === "auf einer Achse" ? "وقتی یکی از مختصات 0 باشد، نقطه روی یک محور است." : "این ناحیه‌ی " + a + " است."),
        ru: "x " + rx + ", y " + ry + ". " + (a === "auf einer Achse" ? "Если одна координата равна 0, точка лежит на оси." : "Это четверть " + a + ".") }; } },
  { title: "Punkte eintragen", titleFa: "رسم نقطه", titleRu: "Отмечаем точку", info: "Tippe auf die richtige Stelle im Koordinatensystem.",
    tip: "Starte in der Mitte bei (0 | 0).<br>1. Erste Zahl (x): so viele Kästchen nach rechts (+) oder links (−).<br>2. Zweite Zahl (y): so viele Kästchen nach oben (+) oder unten (−).<br>Dann dort antippen.",
    tipFa: "از وسط، یعنی " + m("(0 | 0)") + " شروع کن.<br>1. عدد اول (x): همین تعداد خانه به راست (+) یا به چپ (−).<br>2. عدد دوم (y): همین تعداد خانه به بالا (+) یا به پایین (−).<br>بعد همان‌جا را لمس کن.",
    tipRu: "Начни в середине, в точке (0 | 0).<br>1. Первое число (x): столько клеток вправо (+) или влево (−).<br>2. Второе число (y): столько клеток вверх (+) или вниз (−).<br>Потом нажми туда.",
    gen() { let x, y; do { [x, y] = P(); } while (x === 0 && y === 0); const n = L();
      return { q: "Trage den Punkt " + n + pp(x, y) + " ein.", qfa: "نقطه‌ی " + m(n + pp(x, y)) + " را در دستگاه مختصات لمس کن.", qru: "Отметь точку " + n + pp(x, y) + " в системе координат.", type: "tap", ans: [x, y], label: n, key: "t" + x + "," + y,
        solPic: grid([{ x, y, t: n, col: "#16a34a" }]), hint: "Noch nicht. Denk an: erst x (links/rechts), dann y (oben/unten).",
        expl: "Vom Ursprung " + Math.abs(x) + (x >= 0 ? " nach rechts" : " nach links") + ", dann " + Math.abs(y) + (y >= 0 ? " nach oben" : " nach unten") + ".", fa: walkFa(x, y), ru: walkRu(x, y) }; } },
  { title: "Punkte verschieben und spiegeln", titleFa: "انتقال و قرینه کردن نقطه", titleRu: "Сдвигаем и отражаем точку", info: "Wo landet der Punkt?",
    tip: "Verschieben: rechts → x größer, links → x kleiner, oben → y größer, unten → y kleiner.<br>Spiegeln an der x-Achse: y bekommt das andere Vorzeichen.<br>Spiegeln an der y-Achse: x bekommt das andere Vorzeichen.",
    tipFa: "انتقال: راست یعنی x بزرگ‌تر، چپ یعنی x کوچک‌تر، بالا یعنی y بزرگ‌تر، پایین یعنی y کوچک‌تر.<br>قرینه نسبت به محور x: علامت y عوض می‌شود.<br>قرینه نسبت به محور y: علامت x عوض می‌شود.",
    tipRu: "Сдвиг: вправо → x больше, влево → x меньше, вверх → y больше, вниз → y меньше.<br>Отражение относительно оси x: у y меняется знак.<br>Отражение относительно оси y: у x меняется знак.",
    gen() { const n = L();
      if (Math.random() < .6) { let x, y, dx, dy; do { [x, y] = P(); dx = R(-5, 5); dy = R(-5, 5); } while ((dx === 0 && dy === 0) || Math.abs(x + dx) > 6 || Math.abs(y + dy) > 6);
        const parts = [], pf = [], pr = []; if (dx) pr.push("на " + Math.abs(dx) + (dx > 0 ? " вправо" : " влево")); if (dy) pr.push("на " + Math.abs(dy) + (dy > 0 ? " вверх" : " вниз")); if (dx) { parts.push(Math.abs(dx) + (dx > 0 ? " nach rechts" : " nach links")); pf.push(m(Math.abs(dx)) + " خانه " + (dx > 0 ? "به راست" : "به چپ")); }
        if (dy) { parts.push(Math.abs(dy) + (dy > 0 ? " nach oben" : " nach unten")); pf.push(m(Math.abs(dy)) + " خانه " + (dy > 0 ? "به بالا" : "به پایین")); }
        return { q: "Der Punkt " + n + pp(x, y) + " wird " + parts.join(" und ") + " verschoben. Gib die neuen Koordinaten an.",
          qfa: "نقطه‌ی " + m(n + pp(x, y)) + " را " + pf.join(" و ") + " منتقل می‌کنیم. مختصات جدید را بنویس.", qru: "Точку " + n + pp(x, y) + " сдвигают " + pr.join(" и ") + ". Запиши новые координаты.", pic: grid([{ x, y, t: n }]), type: "pair", ans: [x + dx, y + dy],
          solPic: grid([{ x, y, t: n }, { x: x + dx, y: y + dy, t: n + "'", col: "#16a34a" }]),
          expl: "Rechts/links ändert x: " + f(x) + " " + (dx >= 0 ? "+ " : "− ") + Math.abs(dx) + " = " + f(x + dx) + ". Oben/unten ändert y: " + f(y) + " " + (dy >= 0 ? "+ " : "− ") + Math.abs(dy) + " = " + f(y + dy) + ".",
          fa: "راست/چپ، x را تغییر می‌دهد: " + m(f(x) + " " + (dx >= 0 ? "+ " : "− ") + Math.abs(dx) + " = " + f(x + dx)) + ". بالا/پایین، y را تغییر می‌دهد: " + m(f(y) + " " + (dy >= 0 ? "+ " : "− ") + Math.abs(dy) + " = " + f(y + dy)) + ".",
          ru: "Вправо/влево меняет x: " + f(x) + " " + (dx >= 0 ? "+ " : "− ") + Math.abs(dx) + " = " + f(x + dx) + ". Вверх/вниз меняет y: " + f(y) + " " + (dy >= 0 ? "+ " : "− ") + Math.abs(dy) + " = " + f(y + dy) + "." }; }
      let x, y; do { [x, y] = P(); } while (x === 0 || y === 0); const ax = Math.random() < .5 ? "x" : "y", nx = ax === "y" ? -x : x, ny = ax === "x" ? -y : y;
      return { q: "Spiegle " + n + pp(x, y) + " an der " + ax + "-Achse. Gib die Koordinaten des Bildpunktes an.",
        qfa: "قرینه‌ی نقطه‌ی " + m(n + pp(x, y)) + " را نسبت به محور " + ax + " پیدا کن. مختصات نقطه‌ی جدید را بنویس.", qru: "Отрази точку " + n + pp(x, y) + " относительно оси " + ax + ". Запиши координаты новой точки.", pic: grid([{ x, y, t: n }]), type: "pair", ans: [nx, ny],
        solPic: grid([{ x, y, t: n }, { x: nx, y: ny, t: n + "'", col: "#16a34a" }]),
        expl: ax === "x" ? "Beim Spiegeln an der x-Achse bleibt x gleich, y bekommt das andere Vorzeichen." : "Beim Spiegeln an der y-Achse bleibt y gleich, x bekommt das andere Vorzeichen.",
        fa: (ax === "x" ? "در قرینه نسبت به محور x، مقدار x همان می‌ماند و علامت y عوض می‌شود." : "در قرینه نسبت به محور y، مقدار y همان می‌ماند و علامت x عوض می‌شود.") + " پس " + m(n + "'" + pp(nx, ny)) + ".",
        ru: (ax === "x" ? "При отражении относительно оси x x остаётся прежним, а у y меняется знак." : "При отражении относительно оси y y остаётся прежним, а у x меняется знак.") + " Значит " + n + "'" + pp(nx, ny) + "." }; } },
  { title: "Rechtecke vervollständigen", titleFa: "کامل کردن مستطیل", titleRu: "Достраиваем прямоугольник", info: "Finde die fehlende Ecke.",
    tip: "Die fehlende Ecke liegt genau über oder unter einem Punkt und genau neben einem anderen.<br>Nimm den x-Wert vom Punkt darüber oder darunter und den y-Wert vom Punkt daneben.",
    tipFa: "گوشه‌ی گم‌شده دقیقاً بالا یا پایین یک نقطه است و دقیقاً کنار یک نقطه‌ی دیگر.<br>مقدار x را از نقطه‌ی بالا یا پایین بگیر و مقدار y را از نقطه‌ی کناری.",
    tipRu: "Недостающая вершина лежит точно над или под одной точкой и точно рядом с другой.<br>Возьми x у точки сверху или снизу, а y у точки рядом.",
    gen() { let x1, x2, y1, y2; do { x1 = R(-6, 5); x2 = R(x1 + 2, 6); y1 = R(-6, 5); y2 = R(y1 + 2, 6); } while (!(x1 < 0 || y1 < 0) || x2 - x1 > 9);
      const C = [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], k0 = R(0, 3), names = ["A", "B", "C", "D"], miss = C[k0];
      const shown = C.map((c, k) => ({ x: c[0], y: c[1], t: names[k] })).filter((_, k) => k !== k0);
      return { q: "Die Punkte " + shown.map(p => p.t + pp(p.x, p.y)).join(", ") + " sind Ecken eines Rechtecks ABCD. Gib die Koordinaten von " + names[k0] + " an.",
        qfa: "نقطه‌های " + shown.map(p => m(p.t + pp(p.x, p.y))).join("، ") + " گوشه‌های مستطیل ABCD هستند. مختصات " + m(names[k0]) + " را بنویس.",
        qru: "Точки " + shown.map(p => p.t + pp(p.x, p.y)).join(", ") + " – вершины прямоугольника ABCD. Запиши координаты точки " + names[k0] + ".",
        pic: grid(shown), type: "pair", ans: miss, solPic: grid([...shown, { x: miss[0], y: miss[1], t: names[k0], col: "#16a34a" }]),
        expl: "Im Rechteck haben gegenüberliegende Ecken entweder den gleichen x-Wert oder den gleichen y-Wert. Also " + names[k0] + pp(miss[0], miss[1]) + ".",
        fa: "در مستطیل، گوشه‌های کنار هم یا x یکسان دارند یا y یکسان. پس " + m(names[k0] + pp(miss[0], miss[1])) + ".",
        ru: "У прямоугольника соседние вершины имеют одинаковый x или одинаковый y. Значит " + names[k0] + pp(miss[0], miss[1]) + "." }; } }
  ],
  test: [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]
};
})();
