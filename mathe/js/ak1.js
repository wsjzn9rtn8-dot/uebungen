// AK 1: Negative Zahlen im Alltag
(() => {
// [Frage, Lösung, Erklärung, Frage persisch, Erklärung persisch]
const SIT = [
  n => ["Ein Taucher ist " + n + " m unter dem Meeresspiegel. Gib seine Höhe als Zahl an (in m).", -n, "„Unter dem Meeresspiegel“ ist negativ.",
        "یک غواص " + n + " متر زیر سطح دریا است. ارتفاع او را به صورت عدد بنویس (به متر).", "«زیر سطح دریا» منفی است."],
  n => ["Eine Bergspitze liegt " + n * 10 + " m über dem Meeresspiegel. Gib die Höhe als Zahl an (in m).", n * 10, "„Über dem Meeresspiegel“ ist positiv.",
        "قله‌ی یک کوه " + n * 10 + " متر بالاتر از سطح دریا است. ارتفاع را به صورت عدد بنویس (به متر).", "«بالای سطح دریا» مثبت است."],
  n => ["Auf Tims Konto sind " + n + " € Schulden. Gib den Kontostand als Zahl an (in €).", -n, "Schulden sind negativ.",
        "تیم در حساب بانکی‌اش " + n + " یورو بدهی دارد. موجودی حساب را به صورت عدد بنویس (به یورو).", "بدهی منفی است."],
  n => ["Auf Mias Konto sind " + n + " € Guthaben. Gib den Kontostand als Zahl an (in €).", n, "Guthaben ist positiv.",
        "میا در حساب بانکی‌اش " + n + " یورو پول دارد. موجودی حساب را به صورت عدد بنویس (به یورو).", "پولی که در حساب هست مثبت است."],
  n => ["Ein Auto parkt im " + Math.min(n, 6) + ". Untergeschoss der Tiefgarage. Gib die Etage als Zahl an.", -Math.min(n, 6), "Untergeschosse liegen unter dem Erdgeschoss (0), sie sind negativ.",
        "یک ماشین در طبقه‌ی " + Math.min(n, 6) + " زیرزمین پارکینگ پارک شده است. شماره‌ی طبقه را به صورت عدد بنویس.", "طبقه‌های زیرزمین پایین‌تر از همکف (0) هستند، پس منفی‌اند."],
  n => ["Eine Praxis ist im " + Math.min(n, 17) + ". Obergeschoss. Gib die Etage als Zahl an.", Math.min(n, 17), "Obergeschosse liegen über dem Erdgeschoss (0), sie sind positiv.",
        "یک مطب پزشکی در طبقه‌ی " + Math.min(n, 17) + " بالای همکف است. شماره‌ی طبقه را به صورت عدد بنویس.", "طبقه‌های بالای همکف (0) مثبت‌اند."],
  n => ["Heute Nacht hatte es " + Math.min(n, 30) + " Grad unter null. Gib die Temperatur als Zahl an (in °C).", -Math.min(n, 30), "„Unter null“ ist negativ.",
        "دیشب دما " + Math.min(n, 30) + " درجه زیر صفر بود. دما را به صورت عدد بنویس (به درجه‌ی سانتی‌گراد).", "«زیر صفر» منفی است."],
  n => ["Am Nachmittag waren es " + Math.min(n, 35) + " Grad über null. Gib die Temperatur als Zahl an (in °C).", Math.min(n, 35), "„Über null“ ist positiv.",
        "بعدازظهر دما " + Math.min(n, 35) + " درجه بالای صفر بود. دما را به صورت عدد بنویس (به درجه‌ی سانتی‌گراد).", "«بالای صفر» مثبت است."],
  n => ["Ein Verein macht beim Sommerfest " + n * 10 + " € Verlust. Gib das Ergebnis als Zahl an (in €).", -n * 10, "Verlust ist negativ.",
        "یک باشگاه در جشن تابستانی " + n * 10 + " یورو ضرر می‌کند. نتیجه را به صورت عدد بنویس (به یورو).", "ضرر منفی است."],
  n => ["Der Kiosk macht an einem Tag " + n * 10 + " € Gewinn. Gib das Ergebnis als Zahl an (in €).", n * 10, "Gewinn ist positiv.",
        "یک دکه در یک روز " + n * 10 + " یورو سود می‌کند. نتیجه را به صورت عدد بنویس (به یورو).", "سود مثبت است."],
  n => ["Ein U-Boot taucht auf " + n * 10 + " m Tiefe. Gib die Höhe als Zahl an (in m).", -n * 10, "Tiefe unter dem Meeresspiegel ist negativ.",
        "یک زیردریایی تا عمق " + n * 10 + " متری پایین می‌رود. ارتفاع را به صورت عدد بنویس (به متر).", "عمق زیر سطح دریا منفی است."],
  n => ["Ein Flugzeug fliegt in " + n * 100 + " m Höhe. Gib die Höhe als Zahl an (in m).", n * 100, "Höhe über dem Meeresspiegel ist positiv.",
        "یک هواپیما در ارتفاع " + n * 100 + " متری پرواز می‌کند. ارتفاع را به صورت عدد بنویس (به متر).", "ارتفاع بالای سطح دریا مثبت است."]
];
// [Begriff, Lösung, Begriff persisch]
const WORDS = [["Guthaben", "positiv", "پولی که در حساب داری"], ["Schulden", "negativ", "بدهی"], ["Gewinn", "positiv", "سود"], ["Verlust", "negativ", "ضرر"],
  ["über dem Meeresspiegel", "positiv", "بالای سطح دریا"], ["unter dem Meeresspiegel", "negativ", "زیر سطح دریا"],
  ["Plusgrade", "positiv", "دمای بالای صفر"], ["Minusgrade", "negativ", "دمای زیر صفر"], ["Einnahmen", "positiv", "درآمد"], ["Ausgaben", "negativ", "خرج و هزینه"],
  ["Obergeschoss", "positiv", "طبقه‌ی بالای همکف"], ["Kellergeschoss", "negativ", "زیرزمین"], ["die Temperatur steigt", "positiv", "دما بالا می‌رود"], ["die Temperatur fällt", "negativ", "دما پایین می‌آید"],
  ["Geld einzahlen", "positiv", "واریز پول به حساب"], ["Geld abheben", "negativ", "برداشت پول از حساب"], ["Vorsprung", "positiv", "جلو بودن (مثلاً در بازی)"], ["Rückstand", "negativ", "عقب بودن (مثلاً در بازی)"],
  ["Tiefgarage", "negativ", "پارکینگ زیرزمینی"], ["Dachterrasse", "positiv", "تراس پشت‌بام"], ["Zunahme", "positiv", "افزایش"], ["Abnahme", "negativ", "کاهش"],
  ["Tauchtiefe", "negativ", "عمق غواصی"], ["Flughöhe", "positiv", "ارتفاع پرواز"]];
const TEMPS = [["im Gefrierfach", -18, "در فریزر"], ["im Kühlschrank", 6, "در یخچال"], ["in einem Klassenzimmer", 21, "در یک کلاس درس"], ["im Körper eines gesunden Menschen", 37, "در بدن یک انسان سالم"],
  ["in kochendem Wasser", 100, "در آب جوش"], ["an einem Wintertag mit Schnee", -4, "در یک روز برفی زمستان"], ["am Nordpol im Winter", -40, "در قطب شمال در زمستان"], ["in Eiswasser, das gerade gefriert", 0, "در آبی که در حال یخ زدن است"]];
const deg = v => m(f(v) + " °C");
AK_DATA[1] = {
  sub: "Plus und Minus: Ich kenne negative Zahlen und kann ihre Bedeutung in Alltagssituationen erklären.",
  merke: ["Negative Zahlen erkennt man am „−“ vor der Zahl, z. B. −10.",
          "Negative Zahlen stehen für Werte unter null: Minusgrade, Schulden, Tiefe unter dem Meeresspiegel, Etagen unter dem Erdgeschoss.",
          "Positive Zahlen kann man mit „+“ schreiben oder ohne Zeichen: +5 = 5."],
  merkeFa: ["اعداد منفی را از علامت «−» قبل از عدد می‌شناسیم، مثلاً " + m("−10") + ".",
            "اعداد منفی برای مقدارهای زیر صفر هستند: دمای زیر صفر، بدهی، عمق زیر سطح دریا، طبقه‌های زیر همکف.",
            "اعداد مثبت را می‌توان با «+» یا بدون علامت نوشت: " + m("+5 = 5") + "."],
  levels: [
  { title: "Thermometer ablesen", titleFa: "خواندن دماسنج", info: "Lies die Temperatur auf dem Thermometer ab.",
    tip: "1. Suche die 0 auf dem Thermometer.<br>2. Jeder kleine Strich ist 1 Grad, die langen Striche sind beschriftet (in 5er-Schritten).<br>3. Schau, wo die rote Säule aufhört. Liegt das unter der 0, ist die Temperatur negativ (mit −).",
    tipFa: "1. عدد 0 را روی دماسنج پیدا کن.<br>2. هر خط کوچک 1 درجه است. خط‌های بلند شماره دارند (5 تا 5 تا).<br>3. ببین ستون قرمز کجا تمام می‌شود. اگر زیر 0 باشد، دما منفی است (با علامت −).",
    gen() { const lo = pick([-20, -15, -10]), hi = lo + 30; let t; do { t = R(lo + 1, hi - 1); } while (t === 0 && Math.random() < .6);
      return { q: "Welche Temperatur zeigt das Thermometer an (in °C)?", qfa: "دماسنج چه دمایی را نشان می‌دهد (به درجه‌ی سانتی‌گراد)؟", pic: thermo(t, lo, hi), ans: t, key: "t" + t + lo,
        expl: "Suche die 0 und zähle von dort die kleinen Striche. Jeder kleine Strich ist 1 Grad. " + (t < 0 ? "Die Säule endet unter der 0, also ist die Temperatur negativ: " : "Die Säule endet bei ") + f(t) + " °C.",
        fa: "عدد 0 را پیدا کن و از آنجا خط‌های کوچک را بشمار. هر خط کوچک 1 درجه است. " + (t < 0 ? "ستون قرمز زیر 0 تمام می‌شود، پس دما منفی است: " : "ستون قرمز اینجا تمام می‌شود: ") + deg(t) + "." }; } },
  { title: "Alltag in Zahlen", titleFa: "زندگی روزمره با عدد", info: "Schreibe die Situation als Zahl mit dem richtigen Vorzeichen.",
    tip: "Frag dich: Ist es über oder unter null, mehr oder weniger, oben oder unten?<br>Unter null, Schulden, Verlust, Tiefe, Keller → Zahl mit <strong>−</strong>.<br>Über null, Guthaben, Gewinn, Höhe, Obergeschoss → Zahl ohne Minus.",
    tipFa: "از خودت بپرس: بالای صفر است یا زیر صفر؟ بیشتر یا کمتر؟ بالا یا پایین؟<br>زیر صفر، بدهی، ضرر، عمق، زیرزمین: عدد با <strong>−</strong>.<br>بالای صفر، پول در حساب، سود، ارتفاع، طبقه‌ی بالا: عدد بدون منفی.",
    gen() { const s = pick(SIT)(R(2, 40)); return { q: s[0], qfa: s[3], ans: s[1], expl: s[2] + " Also: " + f(s[1]) + ".", fa: s[4] + " پس: " + m(f(s[1])) + "." }; } },
  { title: "Positiv oder negativ?", titleFa: "مثبت یا منفی؟", info: "Entscheide, ob der Begriff zu positiven oder negativen Zahlen passt.",
    tip: "Negativ passt zu: unter null, weniger werden, nach unten, etwas fehlt oder man schuldet es.<br>Positiv passt zu: über null, mehr werden, nach oben, etwas ist da.",
    tipFa: "منفی (negativ) یعنی: زیر صفر، کمتر شدن، رو به پایین، چیزی کم است یا بدهکاری.<br>مثبت (positiv) یعنی: بالای صفر، بیشتر شدن، رو به بالا، چیزی هست.",
    gen() { const [w, a, wf] = pick(WORDS), af = a === "negativ" ? "منفی" : "مثبت";
      return { q: "Passt „" + w + "“ zu positiven oder zu negativen Zahlen?", qfa: "آیا «" + wf + "» به اعداد مثبت مربوط است یا منفی؟ (positiv = مثبت، negativ = منفی)", type: "choice", opts: ["positiv", "negativ"], ans: a,
        expl: "„" + w + "“ ist " + a + (a === "negativ" ? ": Es geht um etwas unter null, weniger oder nach unten." : ": Es geht um etwas über null, mehr oder nach oben."),
        fa: "«" + wf + "» " + af + " است" + (a === "negativ" ? "، چون درباره‌ی چیزی زیر صفر، کمتر یا رو به پایین است." : "، چون درباره‌ی چیزی بالای صفر، بیشتر یا رو به بالا است.") }; } },
  { title: "Temperaturen zuordnen", titleFa: "دماها را پیدا کن", info: "Wähle die passende Temperatur oder die kältere Temperatur.",
    tip: "Denke an echte Erfahrungen: Wo friert es (unter 0 °C)? Wo ist es angenehm warm (um 20 °C)? Was ist heiß?<br>Beim Vergleichen: Je weiter unten auf dem Thermometer, desto kälter. −10 °C ist kälter als −2 °C.",
    tipFa: "به تجربه‌های واقعی فکر کن: کجا یخ می‌زند (زیر " + m("0 °C") + ")؟ کجا هوا خوب و گرم است (حدود " + m("20 °C") + ")؟ چه چیزی داغ است؟<br>برای مقایسه: هر چه روی دماسنج پایین‌تر باشد، سردتر است. " + m("−10 °C") + " سردتر از " + m("−2 °C") + " است.",
    gen() {
      if (Math.random() < .5) { const [s, t, sf] = pick(TEMPS); const opts = shuffle([t, ...shuffle(TEMPS.filter(x => x[1] !== t)).slice(0, 3).map(x => x[1])]).map(v => f(v) + " °C");
        return { q: "Welche Temperatur ist " + s + " ungefähr?", qfa: "دما " + sf + " تقریباً چقدر است؟", type: "choice", opts, ans: f(t) + " °C",
          expl: s.charAt(0).toUpperCase() + s.slice(1) + " sind es ungefähr " + f(t) + " °C.", fa: "دما " + sf + " تقریباً " + deg(t) + " است." }; }
      let a, b; do { a = R(-25, 25); b = R(-25, 25); } while (a === b || (a > 0 && b > 0 && Math.random() < .6));
      const lo = Math.min(a, b);
      return { q: "Welche Temperatur ist kälter?", qfa: "کدام دما سردتر است؟", type: "choice", opts: [f(a) + " °C", f(b) + " °C"], ans: f(lo) + " °C",
        expl: "Auf dem Thermometer liegt " + f(lo) + " °C weiter unten. " + (lo < 0 ? "Je größer der Betrag einer negativen Zahl, desto kälter." : ""),
        fa: deg(lo) + " روی دماسنج پایین‌تر است. " + (lo < 0 ? "هر چه یک عدد منفی از صفر دورتر باشد، سردتر است." : "") }; } }
  ],
  test: [0, 0, 1, 1, 1, 2, 2, 3, 3, 3]
};
})();
