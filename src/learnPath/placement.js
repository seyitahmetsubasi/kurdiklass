// Etîketên astê û ceribandina astê (seviye testi) ya Rêya Hînbûnê.
// Naverok ji belgeya "KurdiKlass seviye etiketleri ve seviye testi" (bikarhêner kontrol kir, 2026-12-27).
//
//   Berî A1 – ALFABE, SILAVDAN
//   A1.1    – UNÎTE 1–4 (hevnasin, karupise, malbat, jiyana)
//   A1.2    – UNÎTE 5–8 (hobi, hevi, pedivi, levegerin)
//
// Ceribandin: 15 pirs, 3 blok × 5. Di blokekê de 4/5 rast → bloka din.
// Encam: ji destpêka wê astê dest pê dike; unîteyên berê wek "qedandî"
// tên nîşankirin (placed: true) – Qad jî ji bo wan vedibe. Pêşveçûn tenê
// pêş ve diçe, tiştekî jê nabe. Peyvên dersên derbaskirî nakevin dubarekirinê.
//
// Zimanê kêm → EN. Di moda KU de wate bi ravekirinên Kurmancî ne (bikarhêner
// kontrol kir, 2026-12-27). AR/FA/CKB/ZZA bi makîneyê hatine nivîsîn.

export const LEVELS = [
  { id: 'pre', units: ['alfabe', 'silavdan'] },
  { id: 'a11', units: ['hevnasin', 'karupise', 'malbat', 'jiyana'] },
  { id: 'a12', units: ['hobi', 'hevi', 'pedivi', 'levegerin'] }
];

export const PASS_MIN = 4; // ji 5 pirsan

export function unitLevel(unitId) {
  const lv = LEVELS.find((l) => l.units.includes(unitId));
  return lv ? lv.id : null;
}

// Unîteya yekem a astekê (ji bo sernivîsa navberê li ser rêyê).
export function isLevelStart(unitId) {
  return LEVELS.some((l) => l.units[0] === unitId);
}

// Encam (0..3) → unîteya destpêkê.
//   0: Berî A1 → alfabe · 1: A1.1 → hevnasin · 2: A1.2 → hobi · 3: A1 temam → levegerin
export const RESULT_START = ['alfabe', 'hevnasin', 'hobi', 'levegerin'];

// answers: [{ block, correct }] → encam 0..3 (blokên derbaskirî yên li pey hev).
export function placementResult(answers) {
  let result = 0;
  for (let b = 0; b < 3; b += 1) {
    const right = answers.filter((a) => a.block === b && a.correct).length;
    if (right >= PASS_MIN) result = b + 1;
    else break;
  }
  return result;
}

// Bloka ku piştî pirsa i'yê dest pê dike an null (ceribandin diqede).
// Ceribandin piştî blokekê diqede, eger tê de kêmtirî 4 rast hebin.
export function shouldStop(answers, block) {
  const inBlock = answers.filter((a) => a.block === block);
  if (inBlock.length < 5) return false;
  return inBlock.filter((a) => a.correct).length < PASS_MIN;
}

// Encamê li pêşveçûnê bar dike: hemû dersên unîteyên berî unîteya destpêkê
// wek qedandî tên nîşankirin (yên ku berê qediyane wek xwe dimînin).
export function applyPlacement(progress, rawUnits, result, now = new Date()) {
  const startId = RESULT_START[result] || RESULT_START[0];
  const at = now.toISOString();
  const done = { ...(progress.done || {}) };
  for (const u of rawUnits) {
    if (u.id === startId) break;
    u.lessons.forEach((l) => {
      if (!done[l.id]) done[l.id] = { times: 0, best: 0, at, placed: true };
    });
  }
  const prevBest = progress.placement ? Number(progress.placement.result) || 0 : 0;
  return {
    ...progress,
    done,
    placement: { result: Math.max(prevBest, result), at }
  };
}

// ---------- Pirs ----------
// o: vebijark. Rêzik = heman nivîs di hemû zimanan de (Kurmancî an jimar);
// objekt = li gorî ziman. answer her tim vebijarka yekem e (li ser ekranê tê tevlihevkirin).
const P = {
  meaning: {
    KU: '“{w}” çi ye?', TR: '“{w}” ne demek?', EN: 'What does “{w}” mean?', DE: 'Was bedeutet „{w}“?',
    FR: 'Que veut dire « {w} » ?', IT: 'Che cosa significa «{w}»?', AR: 'ما معنى «{w}»؟', FA: '«{w}» یعنی چه؟',
    CKB: '«{w}» واتای چییە؟', ZZA: '“{w}” yanî çi?'
  },
  fill: {
    KU: 'Hevokê temam bike.', TR: 'Cümleyi tamamla.', EN: 'Complete the sentence.', DE: 'Ergänze den Satz.',
    FR: 'Complète la phrase.', IT: 'Completa la frase.', AR: 'أكمل الجملة.', FA: 'جمله را کامل کن.',
    CKB: 'ڕستەکە تەواو بکە.', ZZA: 'Cumle temam bike.'
  },
  letter: {
    KU: 'Kîjan tîp kêm e?', TR: 'Hangi harf eksik?', EN: 'Which letter is missing?', DE: 'Welcher Buchstabe fehlt?',
    FR: 'Quelle lettre manque ?', IT: 'Quale lettera manca?', AR: 'أي حرف ناقص؟', FA: 'کدام حرف کم است؟',
    CKB: 'کام پیت کەمە؟', ZZA: 'Kamcîn herf kêm a?'
  }
};

export const PLACEMENT_QUESTIONS = [
  // ----- Blok 1: Berî A1 -----
  {
    id: 'p1', block: 0, word: 'Beyanîbaş!', prompt: P.meaning,
    o: [
      { KU: 'Silava sibehê', TR: 'Günaydın', EN: 'Good morning', DE: 'Guten Morgen', FR: 'Bonjour (le matin)', IT: 'Buongiorno', AR: 'صباح الخير', FA: 'صبح بخیر', CKB: 'بەیانیت باش', ZZA: 'Sibayê şima xeyr' },
      { KU: 'Silava şevê', TR: 'İyi geceler', EN: 'Good night', DE: 'Gute Nacht', FR: 'Bonne nuit', IT: 'Buonanotte', AR: 'تصبح على خير', FA: 'شب بخیر', CKB: 'شەوت باش', ZZA: 'Şewa şima xeyr' },
      { KU: 'Gotina spasîyê', TR: 'Teşekkürler', EN: 'Thank you', DE: 'Danke', FR: 'Merci', IT: 'Grazie', AR: 'شكرًا', FA: 'ممنون', CKB: 'سوپاس', ZZA: 'Berxudar be' },
      { KU: 'Gotina xatirxwestinê', TR: 'Hoşça kal', EN: 'Goodbye', DE: 'Auf Wiedersehen', FR: 'Au revoir', IT: 'Arrivederci', AR: 'مع السلامة', FA: 'خداحافظ', CKB: 'خوات لەگەڵ', ZZA: 'Xatirê to' }
    ]
  },
  {
    id: 'p2', block: 0,
    prompt: {
      KU: 'Êvarê tu silavê didî kesekî. Tu çi dibêjî?', TR: 'Akşam birini selamlıyorsun. Ne dersin?',
      EN: 'You greet someone in the evening. What do you say?', DE: 'Du begrüßt jemanden am Abend. Was sagst du?',
      FR: 'Tu salues quelqu’un le soir. Que dis-tu ?', IT: 'Saluti qualcuno di sera. Che cosa dici?',
      AR: 'تحيّي شخصًا في المساء. ماذا تقول؟', FA: 'عصر به کسی سلام می‌کنی. چه می‌گویی؟',
      CKB: 'ئێوارە سڵاو لە کەسێک دەکەیت. چی دەڵێیت؟', ZZA: 'Şan de ti selam danê yewî. Ti se vanê?'
    },
    o: ['Êvarbaş!', 'Beyanîbaş!', 'Bi xatirê te!', 'Spas!']
  },
  {
    id: 'p3', block: 0, word: 'Bi xatirê te!',
    prompt: {
      KU: 'Kesek diçe û wiha dibêje. Tu çi bersivê didî?', TR: 'Biri gidiyor ve böyle diyor. Ne cevap verirsin?',
      EN: 'Someone is leaving and says this. What do you answer?', DE: 'Jemand geht und sagt das. Was antwortest du?',
      FR: 'Quelqu’un part et dit ceci. Que réponds-tu ?', IT: 'Qualcuno se ne va e dice così. Che cosa rispondi?',
      AR: 'شخص يغادر ويقول هذا. بماذا تجيب؟', FA: 'کسی می‌رود و این را می‌گوید. چه جواب می‌دهی؟',
      CKB: 'کەسێک دەڕوات و ئەمە دەڵێت. چی وەڵام دەدەیتەوە؟', ZZA: 'Yew şono û wina vano. Ti se cewab danê?'
    },
    o: ['Oxir be!', 'Silav!', 'Beyanîbaş!', 'Êvarbaş!']
  },
  {
    id: 'p4', block: 0, word: 'Masî', prompt: P.meaning,
    o: [
      { KU: 'Ajala ku di avê de dijî', TR: 'Balık', EN: 'fish', DE: 'Fisch', FR: 'poisson', IT: 'pesce', AR: 'سمكة', FA: 'ماهی', CKB: 'ماسی', ZZA: 'mase' },
      { KU: 'Ajala ku mişkan digire', TR: 'Kedi', EN: 'cat', DE: 'Katze', FR: 'chat', IT: 'gatto', AR: 'قطة', FA: 'گربه', CKB: 'پشیلە', ZZA: 'pısınge' },
      { KU: 'Xwarinek ku ji ardê tê çêkirin', TR: 'Ekmek', EN: 'bread', DE: 'Brot', FR: 'pain', IT: 'pane', AR: 'خبز', FA: 'نان', CKB: 'نان', ZZA: 'nan' },
      { KU: 'Ya ku bi şev li ezmên dibiriqe', TR: 'Ay', EN: 'moon', DE: 'Mond', FR: 'lune', IT: 'luna', AR: 'قمر', FA: 'ماه', CKB: 'مانگ', ZZA: 'aşme' }
    ]
  },
  { id: 'p5', block: 0, word: 'P_sîk', prompt: P.letter, o: ['i', 'î', 'ê', 'û'] },

  // ----- Blok 2: A1.1 -----
  { id: 'p6', block: 1, word: 'Navê min Barîn ___.', prompt: P.fill, o: ['e', 'im', 'in', 'ye'] },
  {
    id: 'p7', block: 1, word: 'Ev pênûs bîst û pênc panot e.',
    prompt: {
      KU: 'Ev pênûs çend panot e?', TR: 'Bu kalem kaç Panot?', EN: 'How many Panot is this pen?',
      DE: 'Wie viele Panot kostet dieser Stift?', FR: 'Combien de Panot coûte ce stylo ?', IT: 'Quanti Panot costa questa penna?',
      AR: 'كم بانوت ثمن هذا القلم؟', FA: 'این خودکار چند پانوت است؟', CKB: 'ئەم پێنووسە چەند پانۆتە؟', ZZA: 'Na qelem çend panot a?'
    },
    o: ['25', '15', '20', '52']
  },
  {
    id: 'p8', block: 1,
    prompt: {
      KU: 'Birayê dayika te bi kurmancî çi ye?', TR: 'Annenin erkek kardeşi Kurmancîde nedir?',
      EN: 'What is your mother’s brother called in Kurmanji?', DE: 'Wie heißt der Bruder deiner Mutter auf Kurmanci?',
      FR: 'Comment dit-on le frère de ta mère en kurmandji ?', IT: 'Come si dice il fratello di tua madre in curmanji?',
      AR: 'ما اسم أخي أمّك بالكرمانجية؟', FA: 'برادرِ مادرت به کرمانجی چه می‌شود؟',
      CKB: 'برای دایکت بە کورمانجی چییە؟', ZZA: 'Birayê maya to bi Kurmancî çi yo?'
    },
    o: ['xal', 'ap', 'met', 'xaltî']
  },
  {
    id: 'p9', block: 1, word: 'Ez qehweyê vedixwim.',
    prompt: {
      KU: 'Forma neyînî ya hevokê hilbijêre.', TR: 'Cümlenin olumsuz hâlini seç.', EN: 'Choose the negative form of the sentence.',
      DE: 'Wähle die verneinte Form des Satzes.', FR: 'Choisis la forme négative de la phrase.', IT: 'Scegli la forma negativa della frase.',
      AR: 'اختر صيغة النفي للجملة.', FA: 'شکل منفی جمله را انتخاب کن.', CKB: 'شێوەی نەرێی ڕستەکە هەڵبژێرە.', ZZA: 'Formê negatîfê cumle weçine.'
    },
    o: ['Ez qehweyê venaxwim.', 'Ez qehweyê naxwim.', 'Ez qehweyê ne vedixwim.', 'Ez qehweyê venexwim.']
  },
  { id: 'p10', block: 1, word: 'Duşem, sêşem, ___, pêncşem', prompt: P.fill, o: ['çarşem', 'yekşem', 'şemî', 'înî'] },

  // ----- Blok 3: A1.2 -----
  {
    id: 'p11', block: 2, word: 'Ez ji muzîkê hez dikim.',
    prompt: {
      KU: 'Kîjan hevok heman wateyê dide?', TR: 'Bu cümle ne demek?', EN: 'What does this sentence mean?', DE: 'Was bedeutet dieser Satz?',
      FR: 'Que veut dire cette phrase ?', IT: 'Che cosa significa questa frase?', AR: 'ما معنى هذه الجملة؟', FA: 'این جمله یعنی چه؟',
      CKB: 'واتای ئەم ڕستەیە چییە؟', ZZA: 'Na cumle yanî çi?'
    },
    o: [
      { KU: 'Muzîk ji min re xweş e.', TR: 'Müziği severim.', EN: 'I like music.', DE: 'Ich mag Musik.', FR: 'J’aime la musique.', IT: 'Mi piace la musica.', AR: 'أحبّ الموسيقى.', FA: 'موسیقی را دوست دارم.', CKB: 'حەزم لە مۆسیقایە.', ZZA: 'Ez muzîk ra hes kena.' },
      { KU: 'Ez niha guh didim muzîkê.', TR: 'Müzik dinliyorum.', EN: 'I am listening to music.', DE: 'Ich höre Musik.', FR: 'J’écoute de la musique.', IT: 'Ascolto la musica.', AR: 'أستمع إلى الموسيقى.', FA: 'به موسیقی گوش می‌دهم.', CKB: 'گوێ لە مۆسیقا دەگرم.', ZZA: 'Ez goşdarîya muzîkî kena.' },
      { KU: 'Muzîk ji min re ne xweş e.', TR: 'Müziği sevmiyorum.', EN: 'I don’t like music.', DE: 'Ich mag keine Musik.', FR: 'Je n’aime pas la musique.', IT: 'Non mi piace la musica.', AR: 'لا أحبّ الموسيقى.', FA: 'موسیقی را دوست ندارم.', CKB: 'حەزم لە مۆسیقا نییە.', ZZA: 'Ez muzîk ra hes nêkena.' },
      { KU: 'Ez dixwazim stranan çêkim.', TR: 'Müzik yapmak istiyorum.', EN: 'I want to make music.', DE: 'Ich möchte Musik machen.', FR: 'Je veux faire de la musique.', IT: 'Voglio fare musica.', AR: 'أريد أن أصنع الموسيقى.', FA: 'می‌خواهم موسیقی بسازم.', CKB: 'دەمەوێت مۆسیقا دروست بکەم.', ZZA: 'Ez wazena muzîk bikera.' }
    ]
  },
  { id: 'p12', block: 2, word: 'Na, ez jî naçim, ___ ez westiyayî me.', prompt: P.fill, o: ['ji ber ku', 'an', 'û', 'lê'] },
  {
    id: 'p13', block: 2, word: 'Rûnin!',
    prompt: {
      KU: 'Mamoste li polê wiha dibêje. Ev çi ye?', TR: 'Öğretmen sınıfta böyle diyor. Ne demek?',
      EN: 'The teacher says this in class. What does it mean?', DE: 'Die Lehrerin sagt das im Unterricht. Was bedeutet es?',
      FR: 'La professeure dit ceci en classe. Que veut dire cela ?', IT: 'L’insegnante dice così in classe. Che cosa significa?',
      AR: 'تقول المعلمة هذا في الصف. ما معناه؟', FA: 'معلم در کلاس این را می‌گوید. یعنی چه؟',
      CKB: 'مامۆستا لە پۆلدا ئەمە دەڵێت. واتای چییە؟', ZZA: 'Malim sinif de wina vana. Yanî çi?'
    },
    o: [
      { KU: 'Ferman: li ser kursîyan rûniştin (ji bo çend kesan)', TR: 'Oturun!', EN: 'Sit down! (to several people)', DE: 'Setzt euch!', FR: 'Asseyez-vous !', IT: 'Sedetevi!', AR: 'اجلسوا!', FA: 'بنشینید!', CKB: 'دانیشن!', ZZA: 'Ronişên!' },
      { KU: 'Ferman: ji cihê xwe rabûn (ji bo çend kesan)', TR: 'Kalkın!', EN: 'Stand up!', DE: 'Steht auf!', FR: 'Levez-vous !', IT: 'Alzatevi!', AR: 'قوموا!', FA: 'بلند شوید!', CKB: 'هەستن!', ZZA: 'Wirzên!' },
      { KU: 'Ferman: ber bi vir ve hatin (ji bo çend kesan)', TR: 'Gelin!', EN: 'Come here!', DE: 'Kommt her!', FR: 'Venez !', IT: 'Venite!', AR: 'تعالوا!', FA: 'بیایید!', CKB: 'وەرن!', ZZA: 'Bêrê!' },
      { KU: 'Ferman: deng nekirin (ji bo çend kesan)', TR: 'Susun!', EN: 'Be quiet!', DE: 'Seid still!', FR: 'Taisez-vous !', IT: 'Fate silenzio!', AR: 'اسكتوا!', FA: 'ساکت باشید!', CKB: 'بێدەنگ بن!', ZZA: 'Bêveng bên!' }
    ]
  },
  {
    id: 'p14', block: 2, word: 'Ez ___ alîkarîya te bikim.', prompt: P.fill,
    hint: {
      TR: 'Sana yardım edebilirim.', EN: 'I can help you.', DE: 'Ich kann dir helfen.', FR: 'Je peux t’aider.', IT: 'Posso aiutarti.',
      AR: 'أستطيع مساعدتك.', FA: 'می‌توانم کمکت کنم.', CKB: 'دەتوانم یارمەتیت بدەم.', ZZA: 'Ez şena ardimê to bikera.'
    },
    o: ['dikarim', 'dikarî', 'dikare', 'dikarin']
  },
  {
    id: 'p15', block: 2, word: 'Bajar ji gund ___ e.', prompt: P.fill,
    hint: {
      TR: 'Şehir köyden daha büyüktür.', EN: 'The city is bigger than the village.', DE: 'Die Stadt ist größer als das Dorf.',
      FR: 'La ville est plus grande que le village.', IT: 'La città è più grande del villaggio.', AR: 'المدينة أكبر من القرية.',
      FA: 'شهر از روستا بزرگ‌تر است.', CKB: 'شار لە گوند گەورەترە.', ZZA: 'Sûke dewe ra girdêr a.'
    },
    o: ['mezintir', 'mezin', 'herî mezin', 'biçûktir']
  }
];

const pick = (obj, lang) => {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] ?? obj.EN ?? obj.TR ?? '';
};

// Pirsên bi zimanê malperê. Di KU de alîkarîya wergerê (hint) nayê nîşandan.
export function placementQuestions(lang) {
  return PLACEMENT_QUESTIONS.map((q) => {
    const prompt = pick(q.prompt, lang).replace('{w}', q.word || '');
    return {
      id: q.id,
      block: q.block,
      prompt,
      // Peyva/hevoka mezin: ji bo pirsên wateyê jixwe di pirsê de ye.
      word: q.prompt === P.meaning ? '' : q.word || '',
      hint: lang === 'KU' ? '' : pick(q.hint, lang),
      options: q.o.map((o) => pick(o, lang)),
      answer: 0
    };
  });
}

// ---------- Nivîsên ekranê ----------
const T = {
  KU: {
    level_pre: 'Berî A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'Berî A1', head_a11: 'A1.1 · Asta 1', head_a12: 'A1.2 · Asta 2',
    can_pre: 'Tu tîpan dixwînî û silav didî.',
    can_a11: 'Tu xwe û malbata xwe didî nasîn, hejmar û saetê dibêjî, karên xwe yên rojane vedibêjî.',
    can_a12: 'Tu dibêjî ji çi hez dikî û çi dixwazî, daxwaz û ferman didî, kirînê dikî, tiştan didî ber hev û nivîsên kurt dixwînî.',
    card_title: 'Tu kurmancî dizanî? Asta xwe bibîne.',
    card_scratch: 'Ji destpêkê dest pê bike', card_test: 'Asta min bibîne',
    link: 'Asta min bibîne',
    intro_title: 'Asta xwe bibîne', intro_sub: '15 pirs, nêzîkî 3 deqîqe. Can kêm nabin, XP nayê dayîn.',
    intro_start: 'Dest pê bike',
    dont_know: 'Nizanim', next: 'Bidomîne',
    result_title: 'Asta te: {level}',
    result_line: [
      'Tu dikarî ji ALFABEyê dest pê bikî.',
      'Tu dikarî ji UNÎTE 1 Hevnasînê dest pê bikî.',
      'Tu dikarî ji UNÎTE 5 Hobîyê dest pê bikî.',
      'Te asta A1 temam kir. Tu dikarî ji UNÎTE 8 Dubarekirinê û ji Qadê dest pê bikî.'
    ],
    result_kept: 'Dersên ku te berê qedandine wek xwe dimînin.',
    result_btn: 'Ji vir dest pê bike',
    question_of: 'Pirs {i} / {n}'
  },
  TR: {
    level_pre: 'A1 öncesi', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'A1 öncesi', head_a11: 'A1.1 · Temel 1', head_a12: 'A1.2 · Temel 2',
    can_pre: 'Harfleri okur, günün saatine göre selamlaşırsın.',
    can_a11: 'Kendini ve aileni tanıtır, sayıları ve saati söyler, günlük işlerini anlatırsın.',
    can_a12: 'Neyi sevdiğini ve istediğini söyler, rica ve emir verir, alışveriş yapar, karşılaştırır, kısa metin okursun.',
    card_title: 'Kurmancî biliyor musun? Seviyeni bul.',
    card_scratch: 'Sıfırdan başla', card_test: 'Seviyemi bul',
    link: 'Seviyemi bul',
    intro_title: 'Seviyeni bul', intro_sub: '15 soru, yaklaşık 3 dakika. Canın gitmez, XP verilmez.',
    intro_start: 'Başla',
    dont_know: 'Bilmiyorum', next: 'Devam',
    result_title: 'Seviyen: {level}',
    result_line: [
      'ALFABE\'den başlayabilirsin.',
      'UNÎTE 1 Hevnasîn\'den başlayabilirsin.',
      'UNÎTE 5 Hobî\'den başlayabilirsin.',
      'A1 seviyesini tamamladın. UNÎTE 8 Dubarekirin\'den ve Qad\'dan devam edebilirsin.'
    ],
    result_kept: 'Daha önce bitirdiğin dersler olduğu gibi kalır.',
    result_btn: 'Buradan başla',
    question_of: 'Soru {i} / {n}'
  },
  EN: {
    level_pre: 'Pre-A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'Pre-A1', head_a11: 'A1.1 · Basic 1', head_a12: 'A1.2 · Basic 2',
    can_pre: 'You read the letters and greet people at any time of day.',
    can_a11: 'You introduce yourself and your family, say numbers and the time, and talk about your daily routine.',
    can_a12: 'You say what you like and want, make requests, shop, compare things and read short texts.',
    card_title: 'Already know some Kurmanji? Find your level.',
    card_scratch: 'Start from scratch', card_test: 'Find my level',
    link: 'Find my level',
    intro_title: 'Find your level', intro_sub: '15 questions, about 3 minutes. You won’t lose hearts and get no XP.',
    intro_start: 'Start',
    dont_know: 'I don’t know', next: 'Continue',
    result_title: 'Your level: {level}',
    result_line: [
      'You can start with ALFABE.',
      'You can start with UNÎTE 1 Hevnasîn.',
      'You can start with UNÎTE 5 Hobî.',
      'You have completed level A1. You can go on with UNÎTE 8 Dubarekirin and Qad.'
    ],
    result_kept: 'Lessons you have already finished stay as they are.',
    result_btn: 'Start here',
    question_of: 'Question {i} / {n}'
  },
  DE: {
    level_pre: 'Vor A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'Vor A1', head_a11: 'A1.1 · Grundstufe 1', head_a12: 'A1.2 · Grundstufe 2',
    can_pre: 'Du liest die Buchstaben und grüßt zu jeder Tageszeit.',
    can_a11: 'Du stellst dich und deine Familie vor, nennst Zahlen und Uhrzeit und erzählst von deinem Alltag.',
    can_a12: 'Du sagst, was du magst und willst, bittest um etwas, kaufst ein, vergleichst und liest kurze Texte.',
    card_title: 'Kannst du schon etwas Kurmanci? Finde dein Niveau.',
    card_scratch: 'Von vorne beginnen', card_test: 'Mein Niveau finden',
    link: 'Mein Niveau finden',
    intro_title: 'Finde dein Niveau', intro_sub: '15 Fragen, etwa 3 Minuten. Du verlierst keine Herzen und bekommst keine XP.',
    intro_start: 'Starten',
    dont_know: 'Weiß ich nicht', next: 'Weiter',
    result_title: 'Dein Niveau: {level}',
    result_line: [
      'Du kannst mit ALFABE beginnen.',
      'Du kannst mit UNÎTE 1 Hevnasîn beginnen.',
      'Du kannst mit UNÎTE 5 Hobî beginnen.',
      'Du hast Niveau A1 abgeschlossen. Mach mit UNÎTE 8 Dubarekirin und Qad weiter.'
    ],
    result_kept: 'Lektionen, die du schon abgeschlossen hast, bleiben, wie sie sind.',
    result_btn: 'Hier beginnen',
    question_of: 'Frage {i} / {n}'
  },
  FR: {
    level_pre: 'Pré-A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'Pré-A1', head_a11: 'A1.1 · Débutant 1', head_a12: 'A1.2 · Débutant 2',
    can_pre: 'Tu lis les lettres et tu salues à chaque moment de la journée.',
    can_a11: 'Tu te présentes, tu présentes ta famille, tu dis les nombres et l’heure, tu racontes ta journée.',
    can_a12: 'Tu dis ce que tu aimes et ce que tu veux, tu demandes quelque chose, tu fais des achats, tu compares et tu lis des textes courts.',
    card_title: 'Tu connais déjà un peu le kurmandji ? Trouve ton niveau.',
    card_scratch: 'Commencer à zéro', card_test: 'Trouver mon niveau',
    link: 'Trouver mon niveau',
    intro_title: 'Trouve ton niveau', intro_sub: '15 questions, environ 3 minutes. Tu ne perds pas de cœurs et tu ne gagnes pas d’XP.',
    intro_start: 'Commencer',
    dont_know: 'Je ne sais pas', next: 'Continuer',
    result_title: 'Ton niveau : {level}',
    result_line: [
      'Tu peux commencer par ALFABE.',
      'Tu peux commencer par UNÎTE 1 Hevnasîn.',
      'Tu peux commencer par UNÎTE 5 Hobî.',
      'Tu as terminé le niveau A1. Continue avec UNÎTE 8 Dubarekirin et Qad.'
    ],
    result_kept: 'Les leçons que tu as déjà terminées restent comme elles sont.',
    result_btn: 'Commencer ici',
    question_of: 'Question {i} / {n}'
  },
  IT: {
    level_pre: 'Pre-A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'Pre-A1', head_a11: 'A1.1 · Base 1', head_a12: 'A1.2 · Base 2',
    can_pre: 'Leggi le lettere e saluti in ogni momento della giornata.',
    can_a11: 'Presenti te stesso e la tua famiglia, dici i numeri e l’ora e racconti la tua giornata.',
    can_a12: 'Dici che cosa ti piace e che cosa vuoi, chiedi qualcosa, fai acquisti, confronti e leggi testi brevi.',
    card_title: 'Conosci già un po’ di curmanji? Trova il tuo livello.',
    card_scratch: 'Inizia da zero', card_test: 'Trova il mio livello',
    link: 'Trova il mio livello',
    intro_title: 'Trova il tuo livello', intro_sub: '15 domande, circa 3 minuti. Non perdi cuori e non ricevi XP.',
    intro_start: 'Inizia',
    dont_know: 'Non lo so', next: 'Continua',
    result_title: 'Il tuo livello: {level}',
    result_line: [
      'Puoi iniziare da ALFABE.',
      'Puoi iniziare da UNÎTE 1 Hevnasîn.',
      'Puoi iniziare da UNÎTE 5 Hobî.',
      'Hai completato il livello A1. Continua con UNÎTE 8 Dubarekirin e con Qad.'
    ],
    result_kept: 'Le lezioni che hai già finito restano come sono.',
    result_btn: 'Inizia da qui',
    question_of: 'Domanda {i} / {n}'
  },
  AR: {
    level_pre: 'ما قبل A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'ما قبل A1', head_a11: 'A1.1 · أساسي 1', head_a12: 'A1.2 · أساسي 2',
    can_pre: 'تقرأ الحروف وتلقي التحية في كل وقت من اليوم.',
    can_a11: 'تعرّف بنفسك وبعائلتك، وتقول الأرقام والوقت، وتتحدث عن يومك.',
    can_a12: 'تقول ما تحب وما تريد، وتطلب، وتتسوّق، وتقارن، وتقرأ نصوصًا قصيرة.',
    card_title: 'هل تعرف شيئًا من الكرمانجية؟ اعرف مستواك.',
    card_scratch: 'ابدأ من الصفر', card_test: 'اعرف مستواي',
    link: 'اعرف مستواي',
    intro_title: 'اعرف مستواك', intro_sub: '15 سؤالًا، نحو 3 دقائق. لا تخسر قلوبًا ولا تحصل على XP.',
    intro_start: 'ابدأ',
    dont_know: 'لا أعرف', next: 'متابعة',
    result_title: 'مستواك: {level}',
    result_line: [
      'يمكنك أن تبدأ من ALFABE.',
      'يمكنك أن تبدأ من UNÎTE 1 Hevnasîn.',
      'يمكنك أن تبدأ من UNÎTE 5 Hobî.',
      'أكملت المستوى A1. تابع مع UNÎTE 8 Dubarekirin ومع Qad.'
    ],
    result_kept: 'الدروس التي أنهيتها من قبل تبقى كما هي.',
    result_btn: 'ابدأ من هنا',
    question_of: 'السؤال {i} / {n}'
  },
  FA: {
    level_pre: 'پیش از A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'پیش از A1', head_a11: 'A1.1 · مقدماتی ۱', head_a12: 'A1.2 · مقدماتی ۲',
    can_pre: 'حروف را می‌خوانی و در هر وقت روز سلام می‌کنی.',
    can_a11: 'خودت و خانواده‌ات را معرفی می‌کنی، عددها و ساعت را می‌گویی و از کارهای روزانه‌ات حرف می‌زنی.',
    can_a12: 'می‌گویی چه چیزی را دوست داری و چه می‌خواهی، درخواست می‌کنی، خرید می‌کنی، مقایسه می‌کنی و متن‌های کوتاه می‌خوانی.',
    card_title: 'کمی کرمانجی می‌دانی؟ سطحت را پیدا کن.',
    card_scratch: 'از صفر شروع کن', card_test: 'سطحم را پیدا کن',
    link: 'سطحم را پیدا کن',
    intro_title: 'سطحت را پیدا کن', intro_sub: '۱۵ سؤال، حدود ۳ دقیقه. قلبی از دست نمی‌دهی و XP نمی‌گیری.',
    intro_start: 'شروع',
    dont_know: 'نمی‌دانم', next: 'ادامه',
    result_title: 'سطح تو: {level}',
    result_line: [
      'می‌توانی از ALFABE شروع کنی.',
      'می‌توانی از UNÎTE 1 Hevnasîn شروع کنی.',
      'می‌توانی از UNÎTE 5 Hobî شروع کنی.',
      'سطح A1 را تمام کردی. با UNÎTE 8 Dubarekirin و Qad ادامه بده.'
    ],
    result_kept: 'درس‌هایی که قبلاً تمام کرده‌ای همان‌طور می‌مانند.',
    result_btn: 'از اینجا شروع کن',
    question_of: 'سؤال {i} / {n}'
  },
  CKB: {
    level_pre: 'پێش A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'پێش A1', head_a11: 'A1.1 · سەرەتایی ١', head_a12: 'A1.2 · سەرەتایی ٢',
    can_pre: 'پیتەکان دەخوێنیتەوە و لە هەموو کاتێکی ڕۆژدا سڵاو دەکەیت.',
    can_a11: 'خۆت و خێزانەکەت دەناسێنیت، ژمارە و کات دەڵێیت و باسی کارە ڕۆژانەکانت دەکەیت.',
    can_a12: 'دەڵێیت حەزت لە چییە و چیت دەوێت، داوا دەکەیت، بازاڕ دەکەیت، بەراورد دەکەیت و دەقی کورت دەخوێنیتەوە.',
    card_title: 'هەندێک کورمانجی دەزانیت؟ ئاستی خۆت بدۆزەرەوە.',
    card_scratch: 'لە سەرەتاوە دەست پێبکە', card_test: 'ئاستەکەم بدۆزەرەوە',
    link: 'ئاستەکەم بدۆزەرەوە',
    intro_title: 'ئاستی خۆت بدۆزەرەوە', intro_sub: '١٥ پرسیار، نزیکەی ٣ خولەک. دڵ لەدەست نادەیت و XP وەرناگریت.',
    intro_start: 'دەست پێبکە',
    dont_know: 'نازانم', next: 'بەردەوام بە',
    result_title: 'ئاستەکەت: {level}',
    result_line: [
      'دەتوانیت لە ALFABE دەست پێبکەیت.',
      'دەتوانیت لە UNÎTE 1 Hevnasîn دەست پێبکەیت.',
      'دەتوانیت لە UNÎTE 5 Hobî دەست پێبکەیت.',
      'ئاستی A1ت تەواو کرد. بە UNÎTE 8 Dubarekirin و Qad بەردەوام بە.'
    ],
    result_kept: 'ئەو وانانەی پێشتر تەواوت کردوون وەک خۆیان دەمێننەوە.',
    result_btn: 'لێرەوە دەست پێبکە',
    question_of: 'پرسیاری {i} / {n}'
  },
  ZZA: {
    level_pre: 'Verê A1', level_a11: 'A1.1', level_a12: 'A1.2', level_done: 'A1 ✓',
    head_pre: 'Verê A1', head_a11: 'A1.1 · Seviyeya 1', head_a12: 'A1.2 · Seviyeya 2',
    can_pre: 'Ti herfan wanenê û her wextê roje de selam danê.',
    can_a11: 'Ti xo û keyeyê xo dana naskerdene, amaran û saete vanê, karanê xo yê rojane qisey kenê.',
    can_a12: 'Ti vanê ti çiçî ra hes kenê û çi wazenê, waştişan kenê, çîyan herînenê, çîyan pêver kenê û nuştişanê kilmeyan wanenê.',
    card_title: 'Ti Kurmancî zanê? Seviyeya xo bivîne.',
    card_scratch: 'Destpêk ra dest pêke', card_test: 'Seviyeya mi bivîne',
    link: 'Seviyeya mi bivîne',
    intro_title: 'Seviyeya xo bivîne', intro_sub: '15 persî, nêzdî 3 deqîqeyî. Can nêşino, XP nêdîyeno.',
    intro_start: 'Dest pêke',
    dont_know: 'Nêzana', next: 'Dewam bike',
    result_title: 'Seviyeya to: {level}',
    result_line: [
      'Ti eşkenê ALFABE ra dest pêkerê.',
      'Ti eşkenê UNÎTE 1 Hevnasîn ra dest pêkerê.',
      'Ti eşkenê UNÎTE 5 Hobî ra dest pêkerê.',
      'To seviyeya A1 temam kerde. UNÎTE 8 Dubarekirin û Qad de dewam bike.'
    ],
    result_kept: 'Dersê ke to verê temam kerdê, sey xo manenê.',
    result_btn: 'Tîya ra dest pêke',
    question_of: 'Persa {i} / {n}'
  }
};

export function placementText(lang) {
  return { ...T.EN, ...(T[lang] || {}) };
}

export const PLACEMENT_LANGS = Object.keys(T);
