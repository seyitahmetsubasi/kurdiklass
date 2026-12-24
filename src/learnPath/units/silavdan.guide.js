// Rêbera yekîneya "Silavdan": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./alfabe.guide.js. Mînaka { word } silava yekîneyê bi wate û nota
// wê nîşan dide (ji silavdan.text.js); { ku } tenê Kurmancî ye.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'bas',
    examples: [
      { ku: 'Beyanî + baş → Beyanîbaş' },
      { ku: 'Roj + baş → Rojbaş' },
      { ku: 'Êvar + baş → Êvarbaş' },
      { ku: 'Şev + baş → Şevbaş' }
    ]
  },
  {
    id: 'when',
    examples: [{ word: 'morning' }, { word: 'day' }, { word: 'evening' }, { word: 'night' }]
  },
  {
    id: 'reply',
    examples: [{ ku: 'Beyanîbaş! — Beyanîbaş!' }, { ku: 'Şevbaş! — Şevbaş!' }]
  },
  {
    id: 'silav',
    examples: [{ ku: 'Silav! — Silav!' }, { ku: 'Bi xatirê te! — Oxir be!' }]
  }
];

const text = {
  KU: {
    'bas.title': 'Dem + baş',
    'bas.body':
      'Her çar silav bi heman awayî çêdibin: pêşî dema rojê, paşê [baş].\nCarinan wek du peyvan jî tên nivîsîn: [Êvar baş].\n[Roj] di unîteya Alfabeyê de wêneya tavê bû; li vir wateya wê dem e: roj.',
    'when.title': 'Kîjan silav kengê?',
    'when.body':
      'Silavê li gorî dema rojê hilbijêre. [Rojbaş] di piraniya rojê de wek “merheba” jî tê gotin. [Şevbaş] bi şev, dema mirov diçe an radikeve tê gotin.',
    'reply.title': 'Bi heman silavê bersiv bide',
    'reply.body':
      'Ger yek ji te re bêje [Beyanîbaş!], tu jî dibêjî [Beyanîbaş!]. Barîn û Çiyager di axaftinên vê unîteyê de her tim wisa dikin.',
    'silav.title': "Silav û Bi xatirê te",
    'silav.body': "[Silav!] di her demê rojê de tê gotin, wek “merheba”. Bersiv jî [Silav!] e.\nYê ku diçe dibêje [Bi xatirê te!]. Yê ku dimîne bersiv dide: [Oxir be!]"
  },
  ZZA: {
    'bas.title': 'Wext + baş',
    'bas.body':
      'Her çar silamî eynî hewa virazîyenê: verê wextê roje, dima [baş] (rind).\n[beyanî] yanî siba, [roj] roje, [êvar] şan, [şev] şewe. Tayê rey cîya zî nusîyeno: [Êvar baş].\n[Roj] yewîya Alfabe de resimê tîje bî; tîya de roje yo.',
    'when.title': 'Kam silam key?',
    'when.body':
      'Silamî gorê wextê roje weçîne. [Rojbaş] roje de sey “merheba” zî vajîyeno. [Şevbaş] şewe de, wexto ke merdim şono ya zî rakewno vajîyeno.',
    'reply.title': 'Bi eynî silamî cewab bide',
    'reply.body':
      'Eke yew to ra vajo [Beyanîbaş!], ti zî vanî [Beyanîbaş!]. Barîn û Çiyager qiseykerdişanê na yewîye de her tim wina kenê.'
  },
  CKB: {
    'bas.title': 'کاتی ڕۆژ + baş',
    'bas.body':
      'هەر چوار سڵاوەکە بە یەک شێوە دروست دەبن: سەرەتا کاتی ڕۆژ، پاشان [baş] (باش).\n[beyanî] واتە بەیانی، [roj] ڕۆژ، [êvar] ئێوارە، [şev] شەو. جاری وایە جیا دەنووسرێت: [Êvar baş].\n[Roj] لە یەکەی ئەلفوبێ لەبیرە؟ هەم واتای «خۆر»ە، هەم «ڕۆژ».',
    'when.title': 'کام سڵاو، کەی؟',
    'when.body':
      'سڵاو بەپێی کاتی ڕۆژ هەڵبژێرە. [Rojbaş] زۆربەی ڕۆژ وەک «سڵاو»یش دەوترێت. [Şevbaş] شەوان لە کاتی ڕۆیشتن یان پێش خەوتن دەوترێت.',
    'reply.title': 'بە هەمان سڵاو وەڵام بدەرەوە',
    'reply.body':
      'ئەگەر کەسێک پێت بڵێت [Beyanîbaş!]، تۆش دەڵێیت [Beyanîbaş!]. بارین و چیاگەر لە هەموو گفتوگۆکانی ئەم یەکەیەدا وا دەکەن.'
  },
  TR: {
    'bas.title': 'Zaman + baş',
    'bas.body':
      'Dört selam da aynı şekilde kurulur: önce günün zamanı, sonra [baş] (iyi).\n[beyanî] sabah, [roj] gün, [êvar] akşam, [şev] gece demek. Türkçede “iyi akşamlar” deriz; Kürtçede “iyi” sona gelir: [Êvarbaş]. Ayrı da yazılabilir: [Êvar baş].\n[Roj] kelimesini Alfabe ünitesinden hatırla: hem “güneş” hem “gün” demek.',
    'when.title': 'Hangi saatte hangisi?',
    'when.body':
      'Selamı günün saatine göre seç. [Rojbaş] günün büyük bölümünde “merhaba” gibi de kullanılır. [Şevbaş] gece ayrılırken ya da yatmadan önce söylenir.',
    'reply.title': 'Selama aynı selamla karşılık ver',
    'reply.body':
      'Biri sana [Beyanîbaş!] derse sen de [Beyanîbaş!] dersin. Ünitedeki konuşmalarda Barîn ve Çiyager hep böyle yapar.',
    'silav.title': "Silav ve Bi xatirê te",
    'silav.body': "[Silav!] günün her saatinde “merhaba” demektir. Cevabı da [Silav!].\nGiden kişi [Bi xatirê te!] (Hoşça kal) der. Kalan kişi [Oxir be!] (Güle güle) diye cevap verir."
  },
  EN: {
    'bas.title': 'Time of day + baş',
    'bas.body':
      'All four greetings are built the same way: first the time of day, then [baş] (good).\n[beyanî] means morning, [roj] day, [êvar] evening and [şev] night. “Good” comes last: [Êvarbaş] is literally “evening good”. You may also see it as two words: [Êvar baş].\nRemember [Roj] from the Alphabet unit? It means both “sun” and “day”.',
    'when.title': 'Which one when?',
    'when.body':
      'Pick the greeting by the time of day. [Rojbaş] is also used through most of the day, like “hello”. [Şevbaş] is said at night when you leave or go to bed.',
    'reply.title': 'Answer with the same greeting',
    'reply.body':
      'If someone says [Beyanîbaş!] to you, you say [Beyanîbaş!] back. Barîn and Çiyager do this in every conversation in this unit.',
    'silav.title': "Silav and Bi xatirê te",
    'silav.body': "[Silav!] means “hello” at any time of day. The reply is [Silav!] too.\nThe person who leaves says [Bi xatirê te!] (goodbye). The person who stays replies [Oxir be!] (have a good journey)."
  },
  DE: {
    'bas.title': 'Tageszeit + baş',
    'bas.body':
      'Alle vier Grüße sind gleich gebaut: zuerst die Tageszeit, dann [baş] (gut).\n[beyanî] heißt Morgen, [roj] Tag, [êvar] Abend und [şev] Nacht. „Gut“ steht am Ende: [Êvarbaş] heißt wörtlich „Abend gut“. Man sieht es auch getrennt geschrieben: [Êvar baş].\nErinnerst du dich an [Roj] aus der Einheit Alphabet? Es heißt „Sonne“ und auch „Tag“.',
    'when.title': 'Welcher Gruß wann?',
    'when.body':
      'Wähle den Gruß nach der Tageszeit. [Rojbaş] sagt man fast den ganzen Tag, auch wie „Hallo“. [Şevbaş] sagt man nachts beim Abschied oder vor dem Schlafengehen.',
    'reply.title': 'Mit demselben Gruß antworten',
    'reply.body':
      'Sagt jemand [Beyanîbaş!] zu dir, antwortest du mit [Beyanîbaş!]. So machen es Barîn und Çiyager in allen Gesprächen dieser Einheit.'
  },
  FR: {
    'bas.title': 'Moment de la journée + baş',
    'bas.body':
      'Les quatre salutations se forment de la même façon : d’abord le moment de la journée, puis [baş] (bon).\n[beyanî] veut dire matin, [roj] jour, [êvar] soir et [şev] nuit. « Bon » vient à la fin : [Êvarbaş], mot à mot « soir bon ». On l’écrit aussi en deux mots : [Êvar baş].\nTu te souviens de [Roj] dans l’unité Alphabet ? Il veut dire « soleil » et aussi « jour ».',
    'when.title': 'Quelle salutation, quand ?',
    'when.body':
      'Choisis la salutation selon l’heure. [Rojbaş] s’emploie aussi presque toute la journée, comme « bonjour ». [Şevbaş] se dit la nuit, quand on part ou avant d’aller dormir.',
    'reply.title': 'Répondre avec la même salutation',
    'reply.body':
      'Si quelqu’un te dit [Beyanîbaş!], tu réponds [Beyanîbaş!]. Barîn et Çiyager font ainsi dans toutes les conversations de l’unité.'
  },
  IT: {
    'bas.title': 'Momento del giorno + baş',
    'bas.body':
      'I quattro saluti si formano allo stesso modo: prima il momento del giorno, poi [baş] (buono).\n[beyanî] significa mattina, [roj] giorno, [êvar] sera e [şev] notte. « Buono » va in fondo: [Êvarbaş], parola per parola « sera buona ». Si trova anche scritto in due parole: [Êvar baş].\nTi ricordi [Roj] dall’unità Alfabeto? Significa « sole » e anche « giorno ».',
    'when.title': 'Quale saluto e quando?',
    'when.body':
      'Scegli il saluto in base all’ora. [Rojbaş] si usa anche per quasi tutto il giorno, come « ciao ». [Şevbaş] si dice di notte, quando si va via o prima di dormire.',
    'reply.title': 'Rispondi con lo stesso saluto',
    'reply.body':
      'Se qualcuno ti dice [Beyanîbaş!], rispondi [Beyanîbaş!]. Barîn e Çiyager fanno così in tutti i dialoghi dell’unità.'
  },
  AR: {
    'bas.title': 'وقت اليوم + baş',
    'bas.body':
      'تتكوّن التحيات الأربع بالطريقة نفسها: أولاً وقت اليوم، ثم [baş] (جيد).\n[beyanî] تعني الصباح، و[roj] النهار، و[êvar] المساء، و[şev] الليل. كلمة «جيد» تأتي في الآخر، وقد تُكتب منفصلة: [Êvar baş].\nهل تتذكر [Roj] من وحدة الأبجدية؟ تعني «الشمس» وتعني أيضاً «النهار».',
    'when.title': 'أي تحية ومتى؟',
    'when.body':
      'اختر التحية حسب وقت اليوم. [Rojbaş] تُقال أيضاً معظم النهار مثل «مرحباً». و[Şevbaş] تُقال ليلاً عند المغادرة أو قبل النوم.',
    'reply.title': 'ردّ بالتحية نفسها',
    'reply.body':
      'إذا قال لك أحد [Beyanîbaş!] فردّ عليه [Beyanîbaş!]. هكذا يفعل بارين وچياگر في كل حوارات هذه الوحدة.'
  },
  FA: {
    'bas.title': 'زمان روز + baş',
    'bas.body':
      'هر چهار سلام به یک شکل ساخته می‌شوند: اول زمان روز، بعد [baş] (خوب).\n[beyanî] یعنی صبح، [roj] روز، [êvar] عصر و [şev] شب. «خوب» در آخر می‌آید و گاهی جدا نوشته می‌شود: [Êvar baş].\n[Roj] را از واحد الفبا یادت هست؟ هم «خورشید» است و هم «روز».',
    'when.title': 'کدام سلام، کی؟',
    'when.body':
      'سلام را بر اساس زمان روز انتخاب کن. [Rojbaş] بیشترِ روز مثل «سلام» هم گفته می‌شود. [Şevbaş] شب هنگام رفتن یا پیش از خواب گفته می‌شود.',
    'reply.title': 'با همان سلام جواب بده',
    'reply.body':
      'اگر کسی به تو گفت [Beyanîbaş!]، تو هم بگو [Beyanîbaş!]. بارین و چیاگر در همه‌ی گفت‌وگوهای این واحد همین کار را می‌کنند.'
  }
};

export default { tips, text };
