// Rêbera unîteya "Kar û pîşe": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./hevnasin.guide.js. Mînak tenê ji peyv, hevok û diyaloga unîteyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'hejmar',
    examples: [{ ku: 'Li vir du pirtûk hene.' }, { ku: 'Li vir bîst û yek kursî hene.' }, { ku: 'Deh mamoste hene.' }]
  },
  {
    id: 'kar',
    examples: [{ ku: 'Ez bijîşk im.' }, { ku: 'Bavê min endazyar e.' }, { ku: 'Ez mamoste me.' }]
  },
  {
    id: 'li',
    examples: [{ ku: 'Ez li dibistanê dixebitim.' }, { ku: 'Ez li nexweşxaneyê dixebitim.' }]
  },
  {
    id: 'heye',
    examples: [{ ku: 'Li vir maseyek heye.' }, { ku: 'Li vir du pênûs hene.' }, { ku: 'Li vir av tune ye.' }]
  }
];

const text = {
  KU: {
    'hejmar.title': 'Yek, du, sê … sed',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nHejmarên din bi [û] tên: [bîst û yek] 21, [sî û pênc] 35.\nPiştî hejmarê navdêr wek xwe dimîne: [du pirtûk], [deh mamoste]. Ji bo pirsîna hejmarê [çend] tê bikaranîn: [Çend pirtûk hene?]',
    'kar.title': 'Tu çi karî dikî?',
    'kar.body':
      'Ji bo karê kesekî tê pirsîn: [Tu çi karî dikî?] Bersiv: [Ez bijîşk im], [Ez karker im]. Ji bo kesekî din: [Ew çi karî dike?] → [Ew karker e].\nPiştî dengdêrê tenê “m” tê: [Ez mamoste me].',
    'li.title': 'Li dibistanê',
    'li.body':
      'Ji bo cih [li] tê gotin û navdêr “-ê” digire: [dibistan] → [li dibistanê]. Piştî dengdêrê “-yê” tê: [nexweşxane] → [li nexweşxaneyê].\nPirs: [Tu li ku dixebitî?]',
    'heye.title': 'Heye, hene, tune ye',
    'heye.body':
      '[heye] ji bo tiştekî: [Li vir maseyek heye]. [hene] ji bo çend tiştan: [Li vir du pênûs hene]. Ji bo tiştê ku nîne: [tune ye] — [Li vir av tune ye].\nPirs: [Li vir av heye?]'
  },
  ZZA: {
    'hejmar.title': 'Yew, di, hîrê … se',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nHûmarê bînî bi [û] yenê: [bîst û yek] 21 (vîst û yew), [sî û pênc] 35.\nPeyê hûmare name nêvurîyeno: [du pirtûk] (di kitabî), [deh mamoste]. Qey persayîşê hûmare [çend] yeno şuxulnayîş: [Çend pirtûk hene?]',
    'kar.title': 'Ti çi kar kena?',
    'kar.body':
      'Karê yewî winî persîyeno: [Tu çi karî dikî?] Cewab: [Ez bijîşk im] (Ez doktor a), [Ez karker im]. Qey yewêna: [Ew çi karî dike?] → [Ew karker e].\nPeyê vengdêrî tenya “m” yeno: [Ez mamoste me].',
    'li.title': 'Li dibistanê: “mekteb de”',
    'li.body':
      'Qey cayî [li] vajîyeno û name “-ê” gêno: [dibistan] → [li dibistanê] (mekteb de). Peyê vengdêrî “-yê”: [nexweşxane] → [li nexweşxaneyê].\nPersayîş: [Tu li ku dixebitî?] (Ti kotî de xebitîyena?)',
    'heye.title': 'Heye, hene, tune ye',
    'heye.body':
      '[heye] qey yew çî (esto): [Li vir maseyek heye]. [hene] qey zaf çîyan (estê): [Li vir du pênûs hene]. Qey çîyê ke çin o: [tune ye] — [Li vir av tune ye].\nPersayîş: [Li vir av heye?]'
  },
  CKB: {
    'hejmar.title': 'یەک، دوو، سێ … سەد',
    'hejmar.body':
      '[yek] ١، [du] ٢، [sê] ٣، [çar] ٤، [pênc] ٥، [şeş] ٦، [heft] ٧، [heşt] ٨، [neh] ٩، [deh] ١٠.\n[yazdeh] ١١، [dozdeh] ١٢، [sêzdeh] ١٣، [çardeh] ١٤، [panzdeh] ١٥، [şanzdeh] ١٦، [hivdeh] ١٧، [hejdeh] ١٨، [nozdeh] ١٩.\n[bîst] ٢٠، [sî] ٣٠، [çil] ٤٠، [pêncî] ٥٠، [şêst] ٦٠، [heftê] ٧٠، [heştê] ٨٠، [nod] ٩٠، [sed] ١٠٠.\nژمارەکانی تر بە [û] (و) دروست دەبن: [bîst û yek] ٢١، [sî û pênc] ٣٥.\nدوای ژمارە ناو تاک دەمێنێتەوە: [du pirtûk] (دوو کتێب)، [deh mamoste]. بۆ پرسیاری ژمارە [çend] (چەند) بەکاردێت: [Çend pirtûk hene?]',
    'kar.title': 'چ کارێک دەکەیت؟',
    'kar.body':
      'بۆ پرسیاری کار: [Tu çi karî dikî?] وەڵام: [Ez bijîşk im] (پزیشکم)، [Ez karker im]. بۆ کەسێکی تر: [Ew çi karî dike?] ← [Ew karker e].\nدوای بزوێن تەنها «m» دێت: [Ez mamoste me].',
    'li.title': 'Li dibistanê: «لە قوتابخانە»',
    'li.body':
      'بۆ شوێن [li] دەگوترێت و ناوەکە «-ê» وەردەگرێت: [dibistan] ← [li dibistanê]. دوای بزوێن «-yê»: [nexweşxane] ← [li nexweşxaneyê].\nپرسیار: [Tu li ku dixebitî?] (لە کوێ کار دەکەیت؟)',
    'heye.title': 'Heye، hene، tune ye',
    'heye.body':
      '[heye] بۆ یەک شت (هەیە): [Li vir maseyek heye]. [hene] بۆ چەند شت (هەن): [Li vir du pênûs hene]. بۆ شتێک کە نییە: [tune ye] — [Li vir av tune ye].\nپرسیار: [Li vir av heye?]'
  },
  TR: {
    'hejmar.title': 'Yek, du, sê … sed',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nAradaki sayılar [û] (ve) ile kurulur: [bîst û yek] 21, [sî û pênc] 35.\nSayıdan sonra isim tekil kalır: [du pirtûk] (iki kitap), [deh mamoste] (on öğretmen). Sayı sormak için [çend] (kaç) kullanılır: [Çend pirtûk hene?] (Kaç kitap var?)',
    'kar.title': 'Tu çi karî dikî? “Ne iş yapıyorsun?”',
    'kar.body':
      'Meslek sormak için: [Tu çi karî dikî?] Cevap: [Ez bijîşk im] (Doktorum), [Ez karker im] (İşçiyim). Başkası için: [Ew çi karî dike?] → [Ew karker e] (O işçi).\nÜnlüden sonra yalnız “m” gelir: [Ez mamoste me] (Öğretmenim).',
    'li.title': 'Li dibistanê: “okulda”',
    'li.body':
      'Yer için [li] denir ve isim “-ê” alır: [dibistan] → [li dibistanê] (okulda). Ünlüden sonra “-yê” gelir: [nexweşxane] → [li nexweşxaneyê] (hastanede).\nSoru: [Tu li ku dixebitî?] (Nerede çalışıyorsun?)',
    'heye.title': 'Heye, hene, tune ye: var / yok',
    'heye.body':
      '[heye] tek bir şey için “var”: [Li vir maseyek heye] (Burada bir masa var). [hene] birden çok şey için: [Li vir du pênûs hene]. Olmayan şey için [tune ye] (yok): [Li vir av tune ye].\nSoru: [Li vir av heye?] (Burada su var mı?)'
  },
  EN: {
    'hejmar.title': 'Yek, du, sê … sed',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nOther numbers are joined with [û] (and): [bîst û yek] 21, [sî û pênc] 35.\nAfter a number the noun stays singular: [du pirtûk] (two books), [deh mamoste] (ten teachers). Ask “how many” with [çend]: [Çend pirtûk hene?] (How many books are there?)',
    'kar.title': 'Tu çi karî dikî? “What do you do?”',
    'kar.body':
      'To ask about someone’s job: [Tu çi karî dikî?] Answer: [Ez bijîşk im] (I’m a doctor), [Ez karker im] (I’m a worker). For someone else: [Ew çi karî dike?] → [Ew karker e] (He/She is a worker).\nAfter a vowel only “m” is added: [Ez mamoste me] (I’m a teacher).',
    'li.title': 'Li dibistanê: “at school”',
    'li.body':
      'For places say [li] and add “-ê” to the noun: [dibistan] → [li dibistanê] (at school). After a vowel add “-yê”: [nexweşxane] → [li nexweşxaneyê] (at the hospital).\nQuestion: [Tu li ku dixebitî?] (Where do you work?)',
    'heye.title': 'Heye, hene, tune ye: there is / there isn’t',
    'heye.body':
      '[heye] for one thing: [Li vir maseyek heye] (There is a table here). [hene] for several things: [Li vir du pênûs hene]. For something that isn’t there: [tune ye] — [Li vir av tune ye] (There is no water here).\nQuestion: [Li vir av heye?] (Is there water here?)'
  },
  DE: {
    'hejmar.title': 'Yek, du, sê … sed',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nAndere Zahlen werden mit [û] (und) gebildet: [bîst û yek] 21, [sî û pênc] 35.\nNach einer Zahl bleibt das Nomen im Singular: [du pirtûk] (zwei Bücher), [deh mamoste] (zehn Lehrer). „Wie viele“ fragt man mit [çend]: [Çend pirtûk hene?]',
    'kar.title': 'Tu çi karî dikî? „Was machst du beruflich?“',
    'kar.body':
      'Nach dem Beruf fragen: [Tu çi karî dikî?] Antwort: [Ez bijîşk im] (Ich bin Ärztin/Arzt), [Ez karker im]. Für eine andere Person: [Ew çi karî dike?] → [Ew karker e].\nNach einem Vokal kommt nur „m“: [Ez mamoste me] (Ich bin Lehrer).',
    'li.title': 'Li dibistanê: „in der Schule“',
    'li.body':
      'Für Orte sagt man [li], und das Nomen bekommt „-ê“: [dibistan] → [li dibistanê] (in der Schule). Nach einem Vokal „-yê“: [nexweşxane] → [li nexweşxaneyê].\nFrage: [Tu li ku dixebitî?] (Wo arbeitest du?)',
    'heye.title': 'Heye, hene, tune ye: es gibt / es gibt nicht',
    'heye.body':
      '[heye] für eine Sache: [Li vir maseyek heye] (Hier gibt es einen Tisch). [hene] für mehrere: [Li vir du pênûs hene]. Wenn etwas fehlt: [tune ye] — [Li vir av tune ye] (Hier gibt es kein Wasser).\nFrage: [Li vir av heye?]'
  },
  FR: {
    'hejmar.title': 'Yek, du, sê … sed',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nLes autres nombres se forment avec [û] (et) : [bîst û yek] 21, [sî û pênc] 35.\nAprès un nombre, le nom reste au singulier : [du pirtûk] (deux livres), [deh mamoste] (dix professeurs). Pour demander « combien », on dit [çend] : [Çend pirtûk hene?]',
    'kar.title': 'Tu çi karî dikî ? « Que fais-tu ? »',
    'kar.body':
      'Pour demander le métier : [Tu çi karî dikî?] Réponse : [Ez bijîşk im] (Je suis médecin), [Ez karker im]. Pour quelqu’un d’autre : [Ew çi karî dike?] → [Ew karker e].\nAprès une voyelle, on ajoute seulement « m » : [Ez mamoste me] (Je suis professeur).',
    'li.title': 'Li dibistanê : « à l’école »',
    'li.body':
      'Pour un lieu on dit [li] et le nom prend « -ê » : [dibistan] → [li dibistanê] (à l’école). Après une voyelle « -yê » : [nexweşxane] → [li nexweşxaneyê].\nQuestion : [Tu li ku dixebitî?] (Où travailles-tu ?)',
    'heye.title': 'Heye, hene, tune ye : il y a / il n’y a pas',
    'heye.body':
      '[heye] pour une chose : [Li vir maseyek heye] (Il y a une table ici). [hene] pour plusieurs : [Li vir du pênûs hene]. Pour ce qui manque : [tune ye] — [Li vir av tune ye] (Il n’y a pas d’eau ici).\nQuestion : [Li vir av heye?]'
  },
  IT: {
    'hejmar.title': 'Yek, du, sê … sed',
    'hejmar.body':
      '[yek] 1, [du] 2, [sê] 3, [çar] 4, [pênc] 5, [şeş] 6, [heft] 7, [heşt] 8, [neh] 9, [deh] 10.\n[yazdeh] 11, [dozdeh] 12, [sêzdeh] 13, [çardeh] 14, [panzdeh] 15, [şanzdeh] 16, [hivdeh] 17, [hejdeh] 18, [nozdeh] 19.\n[bîst] 20, [sî] 30, [çil] 40, [pêncî] 50, [şêst] 60, [heftê] 70, [heştê] 80, [nod] 90, [sed] 100.\nGli altri numeri si formano con [û] (e): [bîst û yek] 21, [sî û pênc] 35.\nDopo un numero il nome resta al singolare: [du pirtûk] (due libri), [deh mamoste] (dieci insegnanti). Per chiedere «quanti» si usa [çend]: [Çend pirtûk hene?]',
    'kar.title': 'Tu çi karî dikî? «Che lavoro fai?»',
    'kar.body':
      'Per chiedere il lavoro: [Tu çi karî dikî?] Risposta: [Ez bijîşk im] (Sono medico), [Ez karker im]. Per un’altra persona: [Ew çi karî dike?] → [Ew karker e].\nDopo una vocale si aggiunge solo «m»: [Ez mamoste me] (Sono insegnante).',
    'li.title': 'Li dibistanê: «a scuola»',
    'li.body':
      'Per i luoghi si dice [li] e il nome prende «-ê»: [dibistan] → [li dibistanê] (a scuola). Dopo una vocale «-yê»: [nexweşxane] → [li nexweşxaneyê].\nDomanda: [Tu li ku dixebitî?] (Dove lavori?)',
    'heye.title': 'Heye, hene, tune ye: c’è / non c’è',
    'heye.body':
      '[heye] per una cosa: [Li vir maseyek heye] (Qui c’è un tavolo). [hene] per più cose: [Li vir du pênûs hene]. Per ciò che manca: [tune ye] — [Li vir av tune ye] (Qui non c’è acqua).\nDomanda: [Li vir av heye?]'
  },
  AR: {
    'hejmar.title': 'Yek، du، sê … sed',
    'hejmar.body':
      '[yek] ١، [du] ٢، [sê] ٣، [çar] ٤، [pênc] ٥، [şeş] ٦، [heft] ٧، [heşt] ٨، [neh] ٩، [deh] ١٠.\n[yazdeh] ١١، [dozdeh] ١٢، [sêzdeh] ١٣، [çardeh] ١٤، [panzdeh] ١٥، [şanzdeh] ١٦، [hivdeh] ١٧، [hejdeh] ١٨، [nozdeh] ١٩.\n[bîst] ٢٠، [sî] ٣٠، [çil] ٤٠، [pêncî] ٥٠، [şêst] ٦٠، [heftê] ٧٠، [heştê] ٨٠، [nod] ٩٠، [sed] ١٠٠.\nتُكوَّن الأعداد الأخرى بـ [û] (و): [bîst û yek] ٢١، [sî û pênc] ٣٥.\nبعد العدد يبقى الاسم مفردًا: [du pirtûk] (كتابان)، [deh mamoste] (عشرة معلّمين). للسؤال عن العدد تُستخدم [çend] (كم): [Çend pirtûk hene?]',
    'kar.title': 'Tu çi karî dikî؟ «ما عملك؟»',
    'kar.body':
      'للسؤال عن المهنة: [Tu çi karî dikî?] الجواب: [Ez bijîşk im] (أنا طبيب)، [Ez karker im]. لشخص آخر: [Ew çi karî dike?] ← [Ew karker e].\nبعد حرف العلة يُضاف «m» فقط: [Ez mamoste me] (أنا معلّم).',
    'li.title': 'Li dibistanê: «في المدرسة»',
    'li.body':
      'للمكان تُقال [li] ويأخذ الاسم «-ê»: [dibistan] ← [li dibistanê] (في المدرسة). بعد حرف العلة «-yê»: [nexweşxane] ← [li nexweşxaneyê].\nسؤال: [Tu li ku dixebitî?] (أين تعمل؟)',
    'heye.title': 'Heye، hene، tune ye: يوجد / لا يوجد',
    'heye.body':
      '[heye] لشيء واحد: [Li vir maseyek heye] (توجد هنا طاولة). [hene] لعدة أشياء: [Li vir du pênûs hene]. لما هو غير موجود: [tune ye] — [Li vir av tune ye] (لا يوجد ماء هنا).\nسؤال: [Li vir av heye?]'
  },
  FA: {
    'hejmar.title': 'Yek، du، sê … sed',
    'hejmar.body':
      '[yek] ۱، [du] ۲، [sê] ۳، [çar] ۴، [pênc] ۵، [şeş] ۶، [heft] ۷، [heşt] ۸، [neh] ۹، [deh] ۱۰.\n[yazdeh] ۱۱، [dozdeh] ۱۲، [sêzdeh] ۱۳، [çardeh] ۱۴، [panzdeh] ۱۵، [şanzdeh] ۱۶، [hivdeh] ۱۷، [hejdeh] ۱۸، [nozdeh] ۱۹.\n[bîst] ۲۰، [sî] ۳۰، [çil] ۴۰، [pêncî] ۵۰، [şêst] ۶۰، [heftê] ۷۰، [heştê] ۸۰، [nod] ۹۰، [sed] ۱۰۰.\nعددهای دیگر با [û] (و) ساخته می‌شوند: [bîst û yek] ۲۱، [sî û pênc] ۳۵.\nبعد از عدد، اسم مفرد می‌ماند: [du pirtûk] (دو کتاب)، [deh mamoste] (ده معلم). برای پرسیدن تعداد از [çend] (چند) استفاده می‌شود: [Çend pirtûk hene?]',
    'kar.title': 'Tu çi karî dikî؟ «چه کار می‌کنی؟»',
    'kar.body':
      'برای پرسیدن شغل: [Tu çi karî dikî?] پاسخ: [Ez bijîşk im] (پزشکم)، [Ez karker im]. برای کس دیگر: [Ew çi karî dike?] ← [Ew karker e].\nبعد از مصوت فقط «m» می‌آید: [Ez mamoste me] (معلمم).',
    'li.title': 'Li dibistanê: «در مدرسه»',
    'li.body':
      'برای مکان [li] گفته می‌شود و اسم «-ê» می‌گیرد: [dibistan] ← [li dibistanê] (در مدرسه). بعد از مصوت «-yê»: [nexweşxane] ← [li nexweşxaneyê].\nپرسش: [Tu li ku dixebitî?] (کجا کار می‌کنی؟)',
    'heye.title': 'Heye، hene، tune ye: هست / نیست',
    'heye.body':
      '[heye] برای یک چیز: [Li vir maseyek heye] (اینجا یک میز هست). [hene] برای چند چیز: [Li vir du pênûs hene]. برای چیزی که نیست: [tune ye] — [Li vir av tune ye] (اینجا آب نیست).\nپرسش: [Li vir av heye?]'
  }
};

export default { tips, text };
