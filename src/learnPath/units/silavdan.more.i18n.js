// Wergerên hevokên zêde (./silavdan.more.js) bi 7 zimanên din (2026-12-24).
// Bi makîneyê hatine nivîsîn; AR, FA, CKB, ZZA hêj ji aliyê axêveran ve nehatine kontrolkirin
// (forma neyînî ya ZZA gelek caran texmîn e).

const MORE_I18N = {
 "DE": {
  "morning": [
   "Hallo, Çiyager! Gehst du zur Uni?",
   "Hallo, Barîn! Nein, heute gehe ich nicht zur Uni."
  ],
  "day": [
   "Hast du Hunger?",
   "Nein, ich habe keinen Hunger, danke."
  ],
  "evening": [
   "Gehst du jetzt nach Hause?",
   "Nein, ich gehe nicht nach Hause, ich gehe zum Kurs. Auf Wiedersehen!"
  ],
  "night": [
   "Oma, bist du müde?",
   "Nein, ich bin nicht müde, aber es ist spät."
  ]
 },
 "FR": {
  "morning": [
   "Salut, Çiyager ! Tu vas à l’université ?",
   "Salut, Barîn ! Non, je ne vais pas à l’université aujourd’hui."
  ],
  "day": [
   "Tu as faim ?",
   "Non, je n’ai pas faim, merci."
  ],
  "evening": [
   "Tu rentres à la maison maintenant ?",
   "Non, je ne rentre pas à la maison, je vais au cours. Au revoir !"
  ],
  "night": [
   "Mamie, tu es fatiguée ?",
   "Non, je ne suis pas fatiguée, mais il est tard."
  ]
 },
 "IT": {
  "morning": [
   "Ciao, Çiyager! Vai all’università?",
   "Ciao, Barîn! No, oggi non vado all’università."
  ],
  "day": [
   "Hai fame?",
   "No, non ho fame, grazie."
  ],
  "evening": [
   "Vai a casa adesso?",
   "No, non vado a casa, vado al corso. Arrivederci!"
  ],
  "night": [
   "Nonna, sei stanca?",
   "No, non sono stanca, ma è tardi."
  ]
 },
 "AR": {
  "morning": [
   "مرحبًا يا چياگر! هل تذهب إلى الجامعة؟",
   "مرحبًا يا بارين! لا، لن أذهب إلى الجامعة اليوم."
  ],
  "day": [
   "هل أنتِ جائعة؟",
   "لا، لست جائعة، شكرًا."
  ],
  "evening": [
   "هل تذهب إلى البيت الآن؟",
   "لا، لا أذهب إلى البيت، أذهب إلى الدورة. مع السلامة!"
  ],
  "night": [
   "جدتي، هل أنتِ متعبة؟",
   "لا، لست متعبة، لكن الوقت متأخر."
  ]
 },
 "FA": {
  "morning": [
   "سلام چیاگر! به دانشگاه می‌روی؟",
   "سلام بارین! نه، امروز به دانشگاه نمی‌روم."
  ],
  "day": [
   "گرسنه‌ای؟",
   "نه، گرسنه نیستم، ممنون."
  ],
  "evening": [
   "الان به خانه می‌روی؟",
   "نه، به خانه نمی‌روم، به کلاس می‌روم. خداحافظ!"
  ],
  "night": [
   "مادربزرگ، خسته‌ای؟",
   "نه، خسته نیستم، اما دیر است."
  ]
 },
 "CKB": {
  "morning": [
   "سڵاو، چیاگەر! دەچیتە زانکۆ؟",
   "سڵاو، بارین! نا، من ئەمڕۆ ناچمە زانکۆ."
  ],
  "day": [
   "برسیتە؟",
   "نا، برسیم نییە، سوپاس."
  ],
  "evening": [
   "ئێستا دەچیتەوە ماڵەوە؟",
   "نا، ناچمەوە ماڵەوە، دەچمە خولەکە. خوات لەگەڵ!"
  ],
  "night": [
   "داپیرە، ماندوویت؟",
   "نا، ماندوو نیم، بەڵام درەنگە."
  ]
 },
 "ZZA": {
  "morning": [
   "Silam, Çiyager! Ti şina zanîngeh?",
   "Silam, Barîn! Nê, ez ewro nêşina zanîngeh."
  ],
  "day": [
   "Ti veyşan a?",
   "Nê, ez veyşan nîya, sipas."
  ],
  "evening": [
   "Ti nika şina keye?",
   "Nê, ez nêşina keye, ez şina kurs. Xatirê to!"
  ],
  "night": [
   "Dapîre, ti betilîyaya?",
   "Nê, ez nêbetilîyaya, la dereng o."
  ]
 }
};

export const EXTRA_I18N = {
 "DE": {
  "silav_silav": "Hallo, Barîn!",
  "bixatire_oxir": "Ich gehe. Auf Wiedersehen!",
  "oxir": "Gute Reise, Çiyager!",
  "sev_oxir": "Gute Nacht, Barîn! Auf Wiedersehen!"
 },
 "FR": {
  "silav_silav": "Salut, Barîn !",
  "bixatire_oxir": "Je m’en vais. Au revoir !",
  "oxir": "Bon voyage, Çiyager !",
  "sev_oxir": "Bonne nuit, Barîn ! Au revoir !"
 },
 "IT": {
  "silav_silav": "Ciao, Barîn!",
  "bixatire_oxir": "Io vado. Arrivederci!",
  "oxir": "Buon viaggio, Çiyager!",
  "sev_oxir": "Buonanotte, Barîn! Arrivederci!"
 },
 "AR": {
  "silav_silav": "مرحبًا يا بارين!",
  "bixatire_oxir": "سأذهب الآن. مع السلامة!",
  "oxir": "رافقتك السلامة يا چياگر!",
  "sev_oxir": "تصبحين على خير يا بارين! مع السلامة!"
 },
 "FA": {
  "silav_silav": "سلام بارین!",
  "bixatire_oxir": "من می‌روم. خداحافظ!",
  "oxir": "به سلامت، چیاگر!",
  "sev_oxir": "شب بخیر بارین! خداحافظ!"
 },
 "CKB": {
  "silav_silav": "سڵاو، بارین!",
  "bixatire_oxir": "من دەڕۆم. خوات لەگەڵ!",
  "oxir": "سەفەر بەخێر، چیاگەر!",
  "sev_oxir": "شەوت باش، بارین! خوات لەگەڵ!"
 },
 "ZZA": {
  "silav_silav": "Silam, Barîn!",
  "bixatire_oxir": "Ez şina. Xatirê to!",
  "oxir": "Oxir bo, Çiyager!",
  "sev_oxir": "Şewa to xeyr, Barîn! Xatirê to!"
 }
};

// Nota nû ya rêberê (sernav û nivîs).
export const GUIDE_I18N = {
 "DE": {
  "silav.title": "Silav und Bi xatirê te",
  "silav.body": "[Silav!] sagt man zu jeder Tageszeit, wie „Hallo“. Die Antwort ist auch [Silav!].\nWer geht, sagt [Bi xatirê te!] (Auf Wiedersehen). Wer bleibt, antwortet: [Oxir be!] (Gute Reise)."
 },
 "FR": {
  "silav.title": "Silav et Bi xatirê te",
  "silav.body": "[Silav!] veut dire « bonjour » à tout moment de la journée. La réponse est aussi [Silav!].\nLa personne qui part dit [Bi xatirê te!] (au revoir). La personne qui reste répond : [Oxir be!] (bon voyage)."
 },
 "IT": {
  "silav.title": "Silav e Bi xatirê te",
  "silav.body": "[Silav!] si dice in qualsiasi momento della giornata, come «ciao». Anche la risposta è [Silav!].\nChi parte dice [Bi xatirê te!] (arrivederci). Chi resta risponde: [Oxir be!] (buon viaggio)."
 },
 "AR": {
  "silav.title": "Silav و Bi xatirê te",
  "silav.body": "[Silav!] تعني «مرحبًا» في أي وقت من اليوم. والرد أيضًا [Silav!].\nمن يغادر يقول [Bi xatirê te!] (مع السلامة). ومن يبقى يردّ: [Oxir be!] (رافقتك السلامة)."
 },
 "FA": {
  "silav.title": "Silav و Bi xatirê te",
  "silav.body": "[Silav!] در هر وقتی از روز گفته می‌شود، مثل «سلام». جوابش هم [Silav!] است.\nکسی که می‌رود می‌گوید [Bi xatirê te!] (خداحافظ). کسی که می‌ماند جواب می‌دهد: [Oxir be!] (به سلامت)."
 },
 "CKB": {
  "silav.title": "Silav و Bi xatirê te",
  "silav.body": "[Silav!] لە هەموو کاتەکانی ڕۆژدا دەوترێت، وەک «سڵاو». وەڵامەکەشی هەر [Silav!] دەبێت.\nئەوەی دەڕوات دەڵێت [Bi xatirê te!] (خوات لەگەڵ). ئەوەی دەمێنێتەوە وەڵام دەداتەوە: [Oxir be!] (سەفەر بەخێر)."
 },
 "ZZA": {
  "silav.title": "Silav û Bi xatirê te",
  "silav.body": "[Silav!] her wextê roje de vajîyeno, sey “merheba”. Cewab zî [Silav!] o.\nKesê ke şono, vano [Bi xatirê te!] (xatirê to). Kesê ke maneno, cewab dano: [Oxir be!] (oxir bo)."
 }
};

export default MORE_I18N;
