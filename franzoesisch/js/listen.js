// Vokabellisten für den Französisch-Trainer (gleicher Trainer wie Englisch).
// Felder: en (= französisches Wort), de (deutsch), ipa (Aussprache), e (Emoji),
// s (Beispielsatz, ___ = Lücke), gap (Wort in der Lücke, falls anders als en),
// alt (weitere richtige Schreibweisen), note (Hinweis)
const LISTEN = {
  "module-a": {
    titel: "Module A · p. 116",
    info: "Alphabet und buchstabieren",
    woerter: [
      { en: "l'alphabet", de: "das Alphabet", ipa: "[lalfabɛ]", e: "🔤", s: "A, B et C sont dans ___.", note: "m. (männlich)" },
      { en: "puis", de: "dann", ipa: "[pɥi]", e: "👉", s: "D'abord le A, ___ le B." },
      { en: "Pardon !", de: "Verzeihung!, Entschuldigung!", ipa: "[paʀdɔ̃]", e: "🙏", s: "___ Monsieur, vous êtes Monsieur Martin ?", alt: ["pardon"] },
      { en: "Tu peux épeler, s'il te plaît ?", de: "Kannst du bitte buchstabieren?", ipa: "[typøepəlesiltəplɛ]", e: "🔡", s: "– Je m'appelle Yannick. – ___", alt: ["tu peux epeler sil te plait"] },
      { en: "deux", de: "zwei", ipa: "[dø]", e: "2️⃣", s: "Léa et Rose sont ___ filles." },
      { en: "il y a un", de: "es gibt ein (+ Buchstabe)", ipa: "[iljaɛ̃]", e: "🅰️", s: "Dans « Paris », ___ A ? – Oui !" }
    ]
  },
  "u3-approches": {
    titel: "Unité 3 · Approches",
    info: "Im Viertel: Supermarkt, Kino, Bäckerei … (p. 116–117)",
    woerter: [
      { en: "un", de: "ein (unbestimmter Artikel, männlich)", ipa: "[ɛ̃]", e: "👦", s: "Nicolas, c'est ___ garçon." },
      { en: "le quartier", de: "das Viertel", ipa: "[ləkaʀtje]", e: "🏘️", s: "C'est le ___ de Nicolas.", gap: "quartier" },
      { en: "Qu'est-ce qu'il y a ?", de: "Was gibt es?", ipa: "[kɛskilja]", e: "❓", s: "___ dans le quartier ?", gap: "Qu'est-ce qu'il y a", alt: ["quest-ce quil y a"] },
      { en: "il y a", de: "es gibt", ipa: "[ilja]", e: "👀", s: "Dans le quartier, ___ un collège." },
      { en: "le supermarché", de: "der Supermarkt", ipa: "[ləsypɛʀmaʀʃe]", e: "🛒", s: "Dans le quartier, il y a un ___.", gap: "supermarché" },
      { en: "le cinéma", de: "das Kino", ipa: "[ləsinema]", e: "🎬", s: "À Levallois, il y a un ___. On regarde des films.", gap: "cinéma", note: "englisch: cinema" },
      { en: "l'hôtel", de: "das Hotel", ipa: "[lotɛl]", e: "🏨", s: "Il y a un ___ : c'est l'hôtel des Arts.", gap: "hôtel", note: "m. (männlich)" },
      { en: "aussi", de: "auch", ipa: "[osi]", e: "➕", s: "Il y a un cinéma. Il y a ___ un supermarché." },
      { en: "une", de: "eine (unbestimmter Artikel, weiblich)", ipa: "[yn]", e: "👧", s: "Océane, c'est ___ fille." },
      { en: "la librairie", de: "die Buchhandlung", ipa: "[lalibʀeʀi]", e: "📚", s: "Dans la ___, il y a des livres.", gap: "librairie" },
      { en: "le cybercafé", de: "das Internetcafé", ipa: "[ləsibɛʀkafe]", e: "💻", s: "Dans le quartier, il y a un ___ avec des ordinateurs.", gap: "cybercafé" },
      { en: "des", de: "unbestimmter Artikel im Plural (im Deutschen kein Artikel)", ipa: "[de]", e: "👥", s: "À Levallois, il y a ___ librairies." },
      { en: "la boulangerie", de: "die Bäckerei", ipa: "[labulɑ̃ʒʀi]", e: "🥖", s: "Maxime est dans la ___. Il y a des croissants.", gap: "boulangerie" },
      { en: "le croissant", de: "das Croissant", ipa: "[ləkʀwasɑ̃]", e: "🥐", s: "Dans une boulangerie, il y a des ___.", gap: "croissants" },
      { en: "miam", de: "mmh, lecker (Ausruf)", ipa: "[mjam]", e: "😋", s: "___, un croissant !", gap: "Miam" },
      { en: "C'est bon !", de: "Das ist lecker!, Die sind lecker!", ipa: "[sɛbɔ̃]", e: "👍", s: "___, les croissants !", gap: "C'est bon", alt: ["cest bon"] },
      { en: "le parc", de: "der Park", ipa: "[ləpaʀk]", e: "🌳", s: "À Levallois, il y a des ___.", gap: "parcs" },
      { en: "le mur", de: "die Wand, die Mauer", ipa: "[ləmyʀ]", e: "🧱", s: "Voilà le ___ de Berlin.", gap: "mur" },
      { en: "le mur peint", de: "die bemalte Wand", ipa: "[ləmyʀpɛ̃]", e: "🎨", s: "Dans le parc, il y a des ___.", gap: "murs peints" },
      { en: "le métro", de: "die U-Bahn", ipa: "[ləmetʀo]", e: "🚇", s: "À Levallois, il y a le ___.", gap: "métro" },
      { en: "la Seine", de: "die Seine (Fluss in Frankreich)", ipa: "[lasɛn]", e: "🌊", s: "À Paris, il y a la ___.", gap: "Seine" },
      { en: "près de", de: "in der Nähe von", ipa: "[pʀɛdə]", e: "📍", s: "Levallois est ___ Paris." }
    ]
  },
  "u3-dialogue": {
    titel: "Unité 3 · Dialogue modèle",
    info: "Wo wohnst du? (p. 117–118)",
    woerter: [
      { en: "on", de: "man, wir", ipa: "[ɔ̃]", e: "👥", s: "___ est près de Paris.", gap: "On", note: "Im gesprochenen Französisch steht oft on statt nous." },
      { en: "on rentre", de: "wir gehen nach Hause", ipa: "[ɔ̃ʀɑ̃tʀ]", e: "🏠", s: "Salut, Anissa ! ___ ?", gap: "On rentre" },
      { en: "il rentre / elle rentre", de: "er/sie geht nach Hause", ipa: "[ilʀɑ̃tʀ/ɛlʀɑ̃tʀ]", e: "🚶", s: "Voilà Thomas. ___.", gap: "Il rentre", alt: ["il rentre", "elle rentre", "il rentre elle rentre"] },
      { en: "ensemble", de: "zusammen", ipa: "[ɑ̃sɑ̃bl]", e: "🤝", s: "Les amis sont ___." },
      { en: "tu habites", de: "du wohnst", ipa: "[tyabit]", e: "🏡", s: "___ près de Paris ?", gap: "Tu habites" },
      { en: "où", de: "wo (Fragewort)", ipa: "[u]", e: "❔", s: "Levallois, c'est ___ ?" },
      { en: "Tu habites où ?", de: "Wo wohnst du?", ipa: "[tyabitu]", e: "🗺️", s: "Et toi ? ___" },
      { en: "j'habite", de: "ich wohne", ipa: "[ʒabit]", e: "🙋", s: "Moi, ___ près de Berlin." },
      { en: "neuf", de: "neun", ipa: "[nœf]", e: "9️⃣", s: "Nous sommes ___ élèves." },
      { en: "l'avenue", de: "die Allee, große Straße", ipa: "[lavny]", e: "🛣️", s: "C'est une grande ___.", gap: "avenue", note: "f. (weiblich), englisch: avenue" },
      { en: "l'avenue de l'Europe", de: "die Europaallee", ipa: "[lavnydəløʀɔp]", e: "🇪🇺", s: "Il habite 9, ___.", gap: "avenue de l'Europe", note: "f. (weiblich)" },
      { en: "C'est où ?", de: "Wo ist das?", ipa: "[sɛu]", e: "📍", s: "L'avenue de l'Europe, ___", alt: ["cest ou"] },
      { en: "entre", de: "zwischen", ipa: "[ɑ̃tʀ]", e: "↔️", s: "Le parc est ___ la librairie et le cinéma." },
      { en: "le roller parc", de: "der Skatepark", ipa: "[ləʀɔlœʀpaʀk]", e: "🛼", s: "À Levallois, il y a un ___. On fait du roller.", gap: "roller parc" },
      { en: "ah oui", de: "ah ja!", ipa: "[awi]", e: "💡", s: "– J'habite à Paris. – ___ !", gap: "Ah oui" },
      { en: "la rue", de: "die Straße", ipa: "[laʀy]", e: "🛤️", s: "Tu habites aussi ___ Eiffel ?", gap: "rue" },
      { en: "la rue du Parc", de: "die Parkstraße", ipa: "[laʀydypaʀk]", e: "🌲", s: "Il habite 5, ___.", gap: "rue du Parc" },
      { en: "à côté", de: "nebenan", ipa: "[akote]", e: "↪️", s: "Le collège Jean Jaurès ? C'est ___." },
      { en: "alors", de: "also", ipa: "[alɔʀ]", e: "🤔", s: "___, on rentre ?", gap: "Alors" },
      { en: "d'accord", de: "einverstanden", ipa: "[dakɔʀ]", e: "👌", s: "– On rentre ? – Oui, ___.", alt: ["daccord"] }
    ]
  },
  "u3-texte": {
    titel: "Unité 3 · Texte",
    info: "habiter und rentrer, woher kommst du? (p. 118)",
    woerter: [
      { en: "ils habitent / elles habitent", de: "sie wohnen", ipa: "[ilzabit/ɛlzabit]", e: "🏘️", s: "Max et Léa ? ___ près de Paris.", gap: "Ils habitent", alt: ["ils habitent", "elles habitent"], note: "Verb auf -er" },
      { en: "nous habitons", de: "wir wohnen", ipa: "[nuzabitɔ̃]", e: "🏠", s: "Léa et moi, ___ à Levallois.", gap: "nous habitons" },
      { en: "vous habitez", de: "ihr wohnt / Sie wohnen", ipa: "[vuzabite]", e: "🏢", s: "Et vous ? ___ où ?", gap: "Vous habitez" },
      { en: "être de", de: "aus … sein (+ Ortsname)", ipa: "[ɛtʀdə]", e: "🌍", s: "Patricia ___ Paris.", gap: "est de" },
      { en: "Tu es d'où ?", de: "Woher kommst du?", ipa: "[tyɛdu]", e: "🧭", s: "Et toi ? ___", alt: ["tu es dou"] },
      { en: "il est nouveau", de: "er ist neu", ipa: "[ilɛnuvo]", e: "🆕", s: "Voilà Valentin. ___ à Levallois.", gap: "Il est nouveau" },
      { en: "elle est nouvelle", de: "sie ist neu", ipa: "[ɛlɛnuvɛl]", e: "✨", s: "C'est Lena. ___ à Levallois.", gap: "Elle est nouvelle" },
      { en: "après", de: "danach, nach (zeitlich)", ipa: "[apʀɛ]", e: "⏭️", s: "___ le collège, on rentre.", gap: "Après" },
      { en: "ils rentrent / elles rentrent", de: "sie gehen nach Hause", ipa: "[ilʀɑ̃tʀ/ɛlʀɑ̃tʀ]", e: "🚌", s: "Lola et Sarah ? ___ ensemble.", gap: "Elles rentrent", alt: ["ils rentrent", "elles rentrent"] },
      { en: "je rentre", de: "ich gehe nach Hause", ipa: "[ʒəʀɑ̃tʀ]", e: "👋", s: "Salut, ___ !" },
      { en: "tu rentres", de: "du gehst nach Hause", ipa: "[tyʀɑ̃tʀ]", e: "🚲", s: "___ avec Léa ?", gap: "Tu rentres" },
      { en: "nous rentrons", de: "wir gehen nach Hause", ipa: "[nuʀɑ̃tʀɔ̃]", e: "🧑‍🤝‍🧑", s: "Après le collège, ___ ensemble." },
      { en: "vous rentrez", de: "ihr geht nach Hause / Sie gehen nach Hause", ipa: "[vuʀɑ̃tʀe]", e: "🏃", s: "___ après le collège ?", gap: "Vous rentrez" }
    ]
  },
  "zahlen-1-10": {
    titel: "Die Zahlen von 1–10",
    info: "un, deux, trois … (p. 117)",
    woerter: [
      { en: "un", de: "eins", ipa: "[ɛ̃]", e: "1️⃣", s: "Dans le quartier, il y a ___ cinéma." },
      { en: "deux", de: "zwei", ipa: "[dø]", e: "2️⃣", s: "Léa et Rose sont ___ filles." },
      { en: "trois", de: "drei", ipa: "[tʀwa]", e: "3️⃣", s: "À Levallois, il y a ___ parcs." },
      { en: "quatre", de: "vier", ipa: "[katʀ]", e: "4️⃣", s: "Dans la boulangerie, il y a ___ croissants." },
      { en: "cinq", de: "fünf", ipa: "[sɛ̃k]", e: "5️⃣", s: "Il habite ___, rue du Parc." },
      { en: "six", de: "sechs", ipa: "[sis]", e: "6️⃣", s: "Dans le parc, il y a ___ murs peints." },
      { en: "sept", de: "sieben", ipa: "[sɛt]", e: "7️⃣", s: "Dans le quartier, il y a ___ librairies." },
      { en: "huit", de: "acht", ipa: "[ɥit]", e: "8️⃣", s: "Nous sommes ___ amis." },
      { en: "neuf", de: "neun", ipa: "[nœf]", e: "9️⃣", s: "Il habite ___, avenue de l'Europe." },
      { en: "dix", de: "zehn", ipa: "[dis]", e: "🔟", s: "Il y a ___ élèves dans le cybercafé." }
    ]
  }
};
