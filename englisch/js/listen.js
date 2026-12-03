// Vokabellisten für den Englisch-Trainer.
// Felder: en (englisch), de (deutsch), ipa (Aussprache), e (Emoji),
// s (Beispielsatz, ___ = Lücke), alt (weitere richtige Schreibweisen), note (Hinweis)
const LISTEN = {
  "a7-p206": {
    titel: "A7 p206",
    info: "Shopping, Schnäppchen und Entscheidungen",
    woerter: [
      { en: "trip", de: "Reise, Fahrt", ipa: "/trɪp/", e: "🚌", s: "We went on a school ___ to London." },
      { en: "stall", de: "Stand", ipa: "/stɔːl/", e: "🎪", s: "She bought a scarf at a market ___." },
      { en: "earring", de: "Ohrring", ipa: "/ˈɪərɪŋ/", e: "💎", s: "I lost one ___, so now I only have one." },
      { en: "have a closer look", de: "sich etwas genauer ansehen", ipa: "/hæv‿ə ˌkləʊsə ˈlʊk/", e: "🔍", s: "Can I ___ at that jacket, please?" },
      { en: "myself", de: "mir / mich / ich (selbst)", ipa: "/maɪˈself/", e: "🙋", s: "I made this birthday cake ___." },
      { en: "all right", de: "in Ordnung", ipa: "/ˌɔːl ˈraɪt/", e: "👌", s: "Are you ___? – Yes, I'm fine, thanks.", alt: ["alright"] },
      { en: "kind", de: "freundlich", ipa: "/kaɪnd/", e: "🤗", s: "Thank you for your help. That's very ___ of you." },
      { en: "a real bargain", de: "ein echtes Schnäppchen", ipa: "/ə ˌrɪəl ˈbɑːɡɪn/", e: "🏷️", s: "Only two pounds for this T-shirt? That's ___!", note: "informal (Umgangssprache)" },
      { en: "the green ones", de: "die grünen", ipa: "/ðə ˈɡriːn wʌnz/", e: "🟢", s: "I don't like the red shoes. I prefer ___." },
      { en: "have a chat", de: "sich unterhalten", ipa: "/ˌhæv‿ə ˈtʃæt/", e: "💬", s: "Let's sit down and ___ about the holidays." },
      { en: "they've been worn", de: "sie sind getragen worden", ipa: "/ˌðeɪv biːn ˈwɔːn/", e: "👖", s: "These jeans are cheap because ___ before.", alt: ["they have been worn"] },
      { en: "hang on", de: "warten", ipa: "/ˌhæŋ‿ˈɒn/", e: "⏳", s: "___ a minute, I'm coming!" },
      { en: "this one", de: "diese(r/s) hier", ipa: "/ˈðɪs wʌn/", e: "👉", s: "Which cap do you want? – ___ here, please." },
      { en: "the red one", de: "der / die / das rote", ipa: "/ðə ˈred wʌn/", e: "🔴", s: "Do you want the blue bag or ___?" },
      { en: "bump into somebody", de: "jemandem über den Weg laufen", ipa: "/ˌbʌmp‿ˈɪntʊ ˌsʌmbədi/", e: "💥", s: "At a busy market it's easy to ___ you know.", gap: "bump into somebody" },
      { en: "bargain", de: "Schnäppchen", ipa: "/ˈbɑːɡɪn/", e: "💰", s: "This bike was a great ___: only twenty pounds!", note: "informal (Umgangssprache)" },
      { en: "that", de: "der, die, das (Relativpronomen)", ipa: "/ðæt/", e: "🔗", s: "The girl ___ lives next door is my best friend." },
      { en: "afford", de: "sich leisten", ipa: "/əˈfɔːd/", e: "💸", s: "I can't ___ these expensive trainers." },
      { en: "earn", de: "verdienen", ipa: "/ɜːn/", e: "🧽", s: "I ___ money by washing my neighbour's car." },
      { en: "extra", de: "zusätzlich", ipa: "/ˈekstrə/", e: "➕", s: "I need some ___ money for the school trip." },
      { en: "be interested in", de: "interessiert sein an", ipa: "/ˌbi‿ˈɪntrəstɪd‿ɪn/", e: "🤔", s: "You have to ___ a topic to learn a lot about it." },
      { en: "decision", de: "Entscheidung", ipa: "/dɪˈsɪʒn/", e: "⚖️", s: "It was a hard ___, but I bought the red jacket." }
    ]
  },
  "b9-p213": {
    titel: "B9 p213",
    info: "Wertsachen, Warnungen und Tierheim",
    woerter: [
      { en: "smile", de: "Lächeln", ipa: "/smaɪl/", e: "😊", s: "She has a really friendly ___." },
      { en: "valuables", de: "Wertsachen", ipa: "/ˈvæljʊblz/", e: "💰", s: "Please keep your ___ in a safe place.", note: "(pl) nur Mehrzahl" },
      { en: "beware of", de: "sich in Acht nehmen vor", ipa: "/bɪˈweər‿əv/", e: "⚠️", s: "In big cities you should ___ pickpockets." },
      { en: "handbag", de: "Handtasche", ipa: "/ˈhænˌbæɡ/", e: "👜", s: "My mum keeps her keys in her ___." },
      { en: "camera", de: "Kamera, Fotoapparat", ipa: "/ˈkæmrə/", e: "📷", s: "I took lots of photos with my new ___." },
      { en: "credit card", de: "Kreditkarte", ipa: "/ˈkredɪt kɑːd/", e: "💳", s: "Can I pay with my ___, please?" },
      { en: "jewellery", de: "Schmuck", ipa: "/ˈdʒuːəlri/", e: "💍", s: "Rings and earrings are ___.", alt: ["jewelry"], note: "(no pl) keine Mehrzahl" },
      { en: "watch", de: "Uhr", ipa: "/wɒtʃ/", e: "⌚", s: "I don't know the time. I forgot my ___ at home." },
      { en: "business", de: "Geschäft, Handel", ipa: "/ˈbɪznəs/", e: "🏪", s: "My uncle has a small ___. He sells bikes." },
      { en: "What is their business?", de: "Was ist ihr Geschäft?", ipa: "/ˌwɒt‿ɪz ðeə ˈbɪznəs/", e: "❓", s: "They sell something at the market. ___", alt: ["what's their business"] },
      { en: "crowd", de: "Menschenmenge", ipa: "/kraʊd/", e: "👥", s: "There was a big ___ in front of the stage." },
      { en: "sign", de: "Zeichen, Schild", ipa: "/saɪn/", e: "🪧", s: "The ___ on the door said 'Closed'." },
      { en: "the sign says", de: "auf dem Schild steht", ipa: "/ðə ˈsaɪn ˌsez/", e: "📋", s: "Look, ___ 'No dogs in the shop'." },
      { en: "profit", de: "Gewinn", ipa: "/ˈprɒfɪt/", e: "📈", s: "We sold cakes and made a ___ of 50 pounds." },
      { en: "animal shelter", de: "Tierheim", ipa: "/ˈænɪml ˌʃeltə/", e: "🐶", s: "We got our cat from the ___." },
      { en: "nearby", de: "in der Nähe (gelegen)", ipa: "/ˌnɪəˈbaɪ/", e: "📍", s: "Is there a bus stop ___?" },
      { en: "notice", de: "Plakat", ipa: "/ˈnəʊtɪs/", e: "📰", s: "There is a ___ about the school party on the wall." },
      { en: "warn", de: "warnen", ipa: "/wɔːn/", e: "📢", s: "I want to ___ you: the ice is very thin." },
      { en: "yet", de: "bis jetzt", ipa: "/jet/", e: "⏱️", s: "I haven't finished my homework ___." },
      { en: "watch out", de: "aufpassen; sich in Acht nehmen", ipa: "/ˌwɒtʃ‿ˈaʊt/", e: "👀", s: "You must ___ when you cross the road." },
      { en: "believe in", de: "glauben (an)", ipa: "/bɪˈliːv‿ɪn/", e: "🙏", s: "Do you ___ ghosts?", alt: ["believe"] },
      { en: "No way!", de: "Auf keinen Fall!", ipa: "/ˌnəʊ ˈweɪ/", e: "🙅", s: "Can I have your new phone? – ___" }
    ]
  },
  "b10-p214": {
    titel: "B10 p214",
    info: "Ein Unfall, der fast passiert wäre",
    woerter: [
      { en: "narrow", de: "eng, knapp", ipa: "/ˈnærəʊ/", e: "↔️", s: "The street is very ___. Two cars can't pass." },
      { en: "escape", de: "Flucht, Entkommen", ipa: "/ɪˈskeɪp/", e: "🏃", s: "The thief's ___ was very fast." },
      { en: "pull", de: "ziehen", ipa: "/pʊl/", e: "🪢", s: "Don't push the door. You have to ___ it." },
      { en: "steal", de: "stehlen", ipa: "/stiːl/", e: "🦹", s: "Someone wanted to ___ my bike.", note: "(irr) unregelmäßig: stole, stolen" },
      { en: "wallet", de: "Brieftasche", ipa: "/ˈwɒlɪt/", e: "👛", s: "My money is in my ___." },
      { en: "knock", de: "stoßen", ipa: "/nɒk/", e: "💥", s: "Be careful, don't ___ the glass off the table." },
      { en: "marching band", de: "Marschkapelle", ipa: "/ˈmɑːtʃɪŋ bænd/", e: "🥁", s: "A ___ played music in the street." },
      { en: "drop", de: "fallen lassen", ipa: "/drɒp/", e: "⬇️", s: "Careful! Don't ___ the eggs!" },
      { en: "front", de: "vorderste(r, s)", ipa: "/frʌnt/", e: "🚲", s: "I always sit in the ___ row in class." },
      { en: "wheel", de: "Rad", ipa: "/wiːl/", e: "🛞", s: "One ___ of my bike is broken." },
      { en: "run over", de: "überfahren", ipa: "/ˌrʌn‿ˈəʊvə/", e: "🚗", s: "The car almost ___ the cat.", gap: "ran over" },
      { en: "shocked", de: "schockiert, entsetzt", ipa: "/ʃɒkt/", e: "😱", s: "We were ___ when we heard the news." },
      { en: "question", de: "befragen, verhören", ipa: "/ˈkwestʃn/", e: "👮", s: "The police want to ___ the man." },
      { en: "incident", de: "Vorfall, Ereignis", ipa: "/ˈɪnsɪdnt/", e: "📰", s: "The newspaper wrote about the ___ at the station." },
      { en: "phone", de: "anrufen", ipa: "/fəʊn/", e: "📞", s: "I'll ___ you later." }
    ]
  }
};
