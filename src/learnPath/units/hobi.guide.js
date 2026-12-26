// Rêbera unîteya "Hobî": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./jiyana.guide.js. Mînak tenê ji peyv, hevok û diyaloga unîteyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'hez_kirin',
    examples: [{ ku: 'Ez ji muzîkê hez dikim.' }, { ku: 'Barîn ji futbolê hez nake.' }, { ku: 'Kêfa min ji şanoyê re tê.' }, { ku: 'Dengê tembûrê bi min xweş tê.' }]
  },
  {
    id: 'li_dide',
    examples: [{ ku: 'Çiyager li tembûrê dide.' }, { ku: 'Rojîn li piyanoyê dide.' }, { ku: 'Şivan li bilûrê dixe.' }, { ku: 'Em her yekşem futbolê dilîzin.' }]
  },
  {
    id: 'paskir',
    examples: [{ ku: 'Ew stranbêjeke navdar e.' }, { ku: 'Kalê gundê me dengbêj e.' }, { ku: 'Ew werzişvan e, her roj werzişê dike.' }, { ku: 'Cegerxwîn helbestvanekî kurd e.' }]
  },
  {
    id: 'gihanek',
    examples: [{ ku: 'Tu çayê an qehweyê dixwazî?' }, { ku: 'Ez dixwazim biçim, lê wexta min tune ye.' }, { ku: 'Mixabin ez nayêm, ji ber ku sibê maça me heye.' }, { ku: 'Rojîn ji xwendinê pir hez dike, lewma jî gelek pirtûkan dixwîne.' }]
  }
];

const text = {
  KU: {
    'hez_kirin.title': 'Hez kirin: ji … hez kirin',
    'hez_kirin.body':
      'Ji tiştekî hez kirin: [Ez ji muzîkê hez dikim.] Neyînî: [hez nake], [hez nakim].\nBi heman wateyê: [Kêfa min ji sînemayê re tê.], [Sînema bala min dikişîne.]\n[Dengê tembûrê bi min xweş tê.]: ez ji dengê tembûrê hez dikim.',
    'li_dide.title': 'Li amûrê dide: “li …ê dide”',
    'li_dide.body':
      'Ji bo amûrên muzîkê: “li” + navê amûrê bi -ê/-yê + [dide]: [li tembûrê dide], [li gîtarê dide], [li piyanoyê dide].\nJi bo [bilûr] em dibêjin: [li bilûrê dixe].\nJi bo werzişê “lîstin”: [futbolê dilîzin], [tenîsê dilîze].',
    'paskir.title': 'Paşgirên kesan: -bêj, -van, -saz',
    'paskir.body':
      'Bi paşgirekê ji navekî kesek çêdibe: “-bêj” (yê ku dibêje): [stran] → [stranbêj], [deng] → [dengbêj].\n“-van”: “werziş” → [werzişvan], [helbest] → [helbestvan], “lîstik” → [lîstikvan].\n“-saz” (yê ku çêdike): [wêne] → [wênesaz].',
    'gihanek.title': 'Gihanek: û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (lê zêde kirin), [an] (bijartin), [lê] / [lê belê] (dijberî): [Tu çayê an qehweyê dixwazî?]\n[ji ber ku] sedemê dide; [her wiha] tiştekî din lê zêde dike.\n[lewma jî] û [ji ber vê yekê] encamê nîşan didin: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  ZZA: {
    'hez_kirin.title': 'Hes kerdiş: ji … hez kirin',
    'hez_kirin.body':
      'Kurmanckî de “ji … hez kirin” (… ra hes kerdiş): [Ez ji muzîkê hez dikim.] (Ez muzîk ra hes kena.) Negatîf: [hez nake], [hez nakim].\nManaya xo zî: [Kêfa min ji sînemayê re tê.], [Sînema bala min dikişîne.]\n[Dengê tembûrê bi min xweş tê.] (Vengê tembure mi rê weş yeno.)',
    'li_dide.title': 'Enstruman cinayîş: “li …ê dide”',
    'li_dide.body':
      'Enstrumananê muzîkî rê: “li” + name bi -ê/-yê + [dide]: [li tembûrê dide], [li gîtarê dide], [li piyanoyê dide].\n[bilûr] rê vanê: [li bilûrê dixe].\nSpor rê “lîstin” (kay kerdiş): [futbolê dilîzin], [tenîsê dilîze].',
    'paskir.title': 'Pasbendê merdiman: -bêj, -van, -saz',
    'paskir.body':
      'Bi pasbendan name ra merdim virazîyeno: “-bêj” (o ke vano): [stran] → [stranbêj], [deng] → [dengbêj].\n“-van”: “werziş” → [werzişvan], [helbest] → [helbestvan], “lîstik” → [lîstikvan].\n“-saz” (o ke virazeno): [wêne] → [wênesaz].',
    'gihanek.title': 'Girêdekî: û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (û), [an] (yan), [lê] / [lê belê] (la, labelê): [Tu çayê an qehweyê dixwazî?]\n[ji ber ku] (çike) sebeb dano; [her wiha] (hem zî) yew çîyo bîn zêde keno.\n[lewma jî] û [ji ber vê yekê] (coka) netîce mocnenê: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  CKB: {
    'hez_kirin.title': 'حەز کردن: ji … hez kirin',
    'hez_kirin.body':
      'لە کورمانجیدا «ji … hez kirin» واتە حەز لە … کردن: [Ez ji muzîkê hez dikim.] (حەزم لە مۆسیقایە.) نەرێ: [hez nake]، [hez nakim].\nبە هەمان واتا: [Kêfa min ji sînemayê re tê.]، [Sînema bala min dikişîne.] (سینەما سەرنجم ڕادەکێشێت.)\n[Dengê tembûrê bi min xweş tê.] (دەنگی تەمبوور پێم خۆشە.)',
    'li_dide.title': 'ژەنینی ئامێر: «li …ê dide»',
    'li_dide.body':
      'بۆ ئامێرە مۆسیقییەکان: «li» + ناوی ئامێر بە -ê/-yê + [dide]: [li tembûrê dide] (تەمبوور دەژەنێت)، [li gîtarê dide]، [li piyanoyê dide].\nبۆ شمشاڵ [bilûr] دەڵێین: [li bilûrê dixe].\nبۆ وەرزش «lîstin» (یاری کردن): [futbolê dilîzin] (تۆپی پێ دەکەن)، [tenîsê dilîze].',
    'paskir.title': 'پاشگری کەس: -bêj، -van، -saz',
    'paskir.body':
      'بە پاشگر لە ناوێکەوە کەس دروست دەبێت: «-bêj» (ئەوەی دەڵێت): [stran] ← [stranbêj] (گۆرانیبێژ)، [deng] ← [dengbêj].\n«-van»: «werziş» ← [werzişvan]، [helbest] ← [helbestvan] (شاعیر)، «lîstik» ← [lîstikvan].\n«-saz» (ئەوەی دروست دەکات): [wêne] ← [wênesaz] (نیگارکێش).',
    'gihanek.title': 'ئامرازی بەستنەوە: û، an، lê، ji ber ku',
    'gihanek.body':
      '[û] (و)، [an] (یان)، [lê] / [lê belê] (بەڵام): [Tu çayê an qehweyê dixwazî?] (چا دەخوازیت یان قاوە؟)\n[ji ber ku] (چونکە) هۆکار دەڵێت؛ [her wiha] (هەروەها) شتێکی تر زیاد دەکات.\n[lewma jî] و [ji ber vê yekê] (بۆیە، لەبەر ئەوە) ئەنجام نیشان دەدەن: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  TR: {
    'hez_kirin.title': 'Sevmek: ji … hez kirin',
    'hez_kirin.body':
      '“Bir şeyi sevmek” Kurmancîde “ji … hez kirin”dir: [Ez ji muzîkê hez dikim.] (Müziği severim.) Olumsuz: [hez nake] (sevmiyor), [hez nakim] (sevmem).\nAynı anlamda: [Kêfa min ji sînemayê re tê.] (Sinemadan hoşlanırım.), [Sînema bala min dikişîne.] (Sinema ilgimi çekiyor.)\n[Dengê tembûrê bi min xweş tê.] (Tamburun sesi hoşuma gidiyor.)',
    'li_dide.title': 'Çalgı çalmak: “li …ê dide”',
    'li_dide.body':
      'Çalgılar için: “li” + -ê/-yê ekli çalgı adı + [dide]: [li tembûrê dide] (tambur çalıyor), [li gîtarê dide], [li piyanoyê dide].\n[bilûr] (kaval) için: [li bilûrê dixe].\nSporlarda “lîstin” (oynamak): [futbolê dilîzin] (futbol oynuyorlar), [tenîsê dilîze].',
    'paskir.title': 'Kişi ekleri: -bêj, -van, -saz',
    'paskir.body':
      'İsme ek getirilerek kişi adı yapılır: “-bêj” (söyleyen): [stran] (şarkı) → [stranbêj] (şarkıcı), [deng] (ses) → [dengbêj].\n“-van”: “werziş” (spor) → [werzişvan] (sporcu), [helbest] (şiir) → [helbestvan] (şair), “lîstik” (oyun) → [lîstikvan] (oyuncu).\n“-saz” (yapan): [wêne] (resim) → [wênesaz] (ressam).',
    'gihanek.title': 'Bağlaçlar: û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (ve), [an] (veya), [lê] / [lê belê] (ama, fakat): [Tu çayê an qehweyê dixwazî?] (Çay mı istersin, kahve mi?)\n[ji ber ku] (çünkü) sebep bildirir; [her wiha] (ayrıca) ekleme yapar.\n[lewma jî] ve [ji ber vê yekê] (bu yüzden) sonucu gösterir: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  EN: {
    'hez_kirin.title': 'Liking: ji … hez kirin',
    'hez_kirin.body':
      '“To like something” is “ji … hez kirin”: [Ez ji muzîkê hez dikim.] (I like music.) Negative: [hez nake] (doesn’t like), [hez nakim] (I don’t like).\nSame meaning: [Kêfa min ji sînemayê re tê.] (I enjoy the cinema.), [Sînema bala min dikişîne.] (Cinema interests me.)\n[Dengê tembûrê bi min xweş tê.] (I like the sound of the tembûr.)',
    'li_dide.title': 'Playing an instrument: “li …ê dide”',
    'li_dide.body':
      'For instruments: “li” + instrument with -ê/-yê + [dide]: [li tembûrê dide] (plays the tembûr), [li gîtarê dide], [li piyanoyê dide].\nFor the [bilûr] (flute) we say: [li bilûrê dixe].\nSports use “lîstin” (to play): [futbolê dilîzin] (they play football), [tenîsê dilîze].',
    'paskir.title': 'Person suffixes: -bêj, -van, -saz',
    'paskir.body':
      'A suffix turns a noun into a person: “-bêj” (one who says or sings): [stran] (song) → [stranbêj] (singer), [deng] (voice) → [dengbêj].\n“-van”: “werziş” (sport) → [werzişvan] (athlete), [helbest] (poem) → [helbestvan] (poet), “lîstik” (game) → [lîstikvan] (player).\n“-saz” (one who makes): [wêne] (picture) → [wênesaz] (painter).',
    'gihanek.title': 'Linking words: û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (and), [an] (or), [lê] / [lê belê] (but): [Tu çayê an qehweyê dixwazî?] (Would you like tea or coffee?)\n[ji ber ku] (because) gives a reason; [her wiha] (also) adds something.\n[lewma jî] and [ji ber vê yekê] (so, therefore) show a result: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  DE: {
    'hez_kirin.title': 'Mögen: ji … hez kirin',
    'hez_kirin.body':
      '„Etwas mögen“ heißt „ji … hez kirin“: [Ez ji muzîkê hez dikim.] (Ich mag Musik.) Verneinung: [hez nake] (mag nicht), [hez nakim] (ich mag nicht).\nGleiche Bedeutung: [Kêfa min ji sînemayê re tê.] (Ich mag das Kino.), [Sînema bala min dikişîne.] (Das Kino interessiert mich.)\n[Dengê tembûrê bi min xweş tê.] (Der Klang der Tembûr gefällt mir.)',
    'li_dide.title': 'Ein Instrument spielen: „li …ê dide“',
    'li_dide.body':
      'Bei Instrumenten: „li“ + Instrument mit -ê/-yê + [dide]: [li tembûrê dide] (spielt Tembûr), [li gîtarê dide], [li piyanoyê dide].\nBei der [bilûr] (Flöte) sagt man: [li bilûrê dixe].\nBeim Sport „lîstin“ (spielen): [futbolê dilîzin] (sie spielen Fußball), [tenîsê dilîze].',
    'paskir.title': 'Personen-Endungen: -bêj, -van, -saz',
    'paskir.body':
      'Eine Endung macht aus einem Nomen eine Person: „-bêj“ (wer sagt oder singt): [stran] (Lied) → [stranbêj] (Sänger), [deng] (Stimme) → [dengbêj].\n„-van“: „werziş“ (Sport) → [werzişvan] (Sportler), [helbest] (Gedicht) → [helbestvan] (Dichter), „lîstik“ (Spiel) → [lîstikvan] (Spieler).\n„-saz“ (wer etwas macht): [wêne] (Bild) → [wênesaz] (Maler).',
    'gihanek.title': 'Bindewörter: û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (und), [an] (oder), [lê] / [lê belê] (aber, jedoch): [Tu çayê an qehweyê dixwazî?] (Möchtest du Tee oder Kaffee?)\n[ji ber ku] (weil) nennt einen Grund; [her wiha] (außerdem) fügt etwas hinzu.\n[lewma jî] und [ji ber vê yekê] (deshalb, daher) zeigen eine Folge: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  FR: {
    'hez_kirin.title': 'Aimer : ji … hez kirin',
    'hez_kirin.body':
      '« Aimer quelque chose » se dit « ji … hez kirin » : [Ez ji muzîkê hez dikim.] (J’aime la musique.) Négation : [hez nake] (n’aime pas), [hez nakim] (je n’aime pas).\nMême sens : [Kêfa min ji sînemayê re tê.] (J’aime le cinéma.), [Sînema bala min dikişîne.] (Le cinéma m’intéresse.)\n[Dengê tembûrê bi min xweş tê.] (Le son du tembûr me plaît.)',
    'li_dide.title': 'Jouer d’un instrument : « li …ê dide »',
    'li_dide.body':
      'Pour les instruments : « li » + instrument avec -ê/-yê + [dide] : [li tembûrê dide] (joue du tembûr), [li gîtarê dide], [li piyanoyê dide].\nPour la flûte [bilûr], on dit : [li bilûrê dixe].\nPour le sport, « lîstin » (jouer) : [futbolê dilîzin] (ils jouent au football), [tenîsê dilîze].',
    'paskir.title': 'Suffixes de personne : -bêj, -van, -saz',
    'paskir.body':
      'Un suffixe transforme un nom en personne : « -bêj » (qui dit, qui chante) : [stran] (chanson) → [stranbêj] (chanteur), [deng] (voix) → [dengbêj].\n« -van » : « werziş » (sport) → [werzişvan] (sportif), [helbest] (poème) → [helbestvan] (poète), « lîstik » (jeu) → [lîstikvan] (joueur).\n« -saz » (qui fait) : [wêne] (image) → [wênesaz] (peintre).',
    'gihanek.title': 'Mots de liaison : û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (et), [an] (ou), [lê] / [lê belê] (mais, cependant) : [Tu çayê an qehweyê dixwazî?] (Tu veux du thé ou du café ?)\n[ji ber ku] (parce que) donne une cause ; [her wiha] (aussi) ajoute quelque chose.\n[lewma jî] et [ji ber vê yekê] (c’est pourquoi, donc) montrent une conséquence : [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  IT: {
    'hez_kirin.title': 'Piacere: ji … hez kirin',
    'hez_kirin.body':
      '“Amare qualcosa” si dice “ji … hez kirin”: [Ez ji muzîkê hez dikim.] (Mi piace la musica.) Negazione: [hez nake] (non gli/le piace), [hez nakim] (non mi piace).\nStesso significato: [Kêfa min ji sînemayê re tê.] (Mi piace il cinema.), [Sînema bala min dikişîne.] (Il cinema mi interessa.)\n[Dengê tembûrê bi min xweş tê.] (Il suono del tembûr mi piace.)',
    'li_dide.title': 'Suonare uno strumento: “li …ê dide”',
    'li_dide.body':
      'Per gli strumenti: “li” + strumento con -ê/-yê + [dide]: [li tembûrê dide] (suona il tembûr), [li gîtarê dide], [li piyanoyê dide].\nPer il flauto [bilûr] si dice: [li bilûrê dixe].\nNello sport si usa “lîstin” (giocare): [futbolê dilîzin] (giocano a calcio), [tenîsê dilîze].',
    'paskir.title': 'Suffissi di persona: -bêj, -van, -saz',
    'paskir.body':
      'Un suffisso trasforma un nome in una persona: “-bêj” (chi dice, chi canta): [stran] (canzone) → [stranbêj] (cantante), [deng] (voce) → [dengbêj].\n“-van”: “werziş” (sport) → [werzişvan] (sportivo), [helbest] (poesia) → [helbestvan] (poeta), “lîstik” (gioco) → [lîstikvan] (giocatore).\n“-saz” (chi fa): [wêne] (quadro) → [wênesaz] (pittore).',
    'gihanek.title': 'Congiunzioni: û, an, lê, ji ber ku',
    'gihanek.body':
      '[û] (e), [an] (o), [lê] / [lê belê] (ma, però): [Tu çayê an qehweyê dixwazî?] (Vuoi tè o caffè?)\n[ji ber ku] (perché) indica la causa; [her wiha] (inoltre) aggiunge qualcosa.\n[lewma jî] e [ji ber vê yekê] (perciò, quindi) indicano la conseguenza: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  AR: {
    'hez_kirin.title': 'الحبّ: ji … hez kirin',
    'hez_kirin.body':
      '«أحبّ شيئًا» بالكرمانجية «ji … hez kirin»: [Ez ji muzîkê hez dikim.] (أحب الموسيقى.) النفي: [hez nake] (لا يحب)، [hez nakim] (لا أحب).\nبالمعنى نفسه: [Kêfa min ji sînemayê re tê.] (أستمتع بالسينما.)، [Sînema bala min dikişîne.] (السينما تلفت انتباهي.)\n[Dengê tembûrê bi min xweş tê.] (يعجبني صوت الطنبور.)',
    'li_dide.title': 'العزف على آلة: «li …ê dide»',
    'li_dide.body':
      'للآلات الموسيقية: «li» + اسم الآلة مع -ê/-yê + [dide]: [li tembûrê dide] (يعزف على الطنبور)، [li gîtarê dide]، [li piyanoyê dide].\nوللناي [bilûr] نقول: [li bilûrê dixe].\nوفي الرياضة «lîstin» (اللعب): [futbolê dilîzin] (يلعبون كرة القدم)، [tenîsê dilîze].',
    'paskir.title': 'لواحق الأشخاص: -bêj، -van، -saz',
    'paskir.body':
      'تحوّل اللاحقة الاسم إلى شخص: «-bêj» (من يقول أو يغني): [stran] (أغنية) ← [stranbêj] (مغنٍّ)، [deng] (صوت) ← [dengbêj].\n«-van»: «werziş» (رياضة) ← [werzişvan] (رياضي)، [helbest] (قصيدة) ← [helbestvan] (شاعر)، «lîstik» (لعبة) ← [lîstikvan] (لاعب).\n«-saz» (من يصنع): [wêne] (صورة) ← [wênesaz] (رسّام).',
    'gihanek.title': 'أدوات الربط: û، an، lê، ji ber ku',
    'gihanek.body':
      '[û] (و)، [an] (أو)، [lê] / [lê belê] (لكن): [Tu çayê an qehweyê dixwazî?] (هل تريد شايًا أم قهوة؟)\n[ji ber ku] (لأنّ) تذكر السبب؛ [her wiha] (كذلك) تضيف شيئًا آخر.\n[lewma jî] و [ji ber vê yekê] (لذلك، لهذا السبب) تدلّان على النتيجة: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  },
  FA: {
    'hez_kirin.title': 'دوست داشتن: ji … hez kirin',
    'hez_kirin.body':
      '«چیزی را دوست داشتن» در کرمانجی «ji … hez kirin» است: [Ez ji muzîkê hez dikim.] (موسیقی را دوست دارم.) منفی: [hez nake] (دوست ندارد)، [hez nakim] (دوست ندارم).\nبه همین معنا: [Kêfa min ji sînemayê re tê.] (از سینما لذت می‌برم.)، [Sînema bala min dikişîne.] (سینما توجهم را جلب می‌کند.)\n[Dengê tembûrê bi min xweş tê.] (از صدای تنبور خوشم می‌آید.)',
    'li_dide.title': 'نواختن ساز: «li …ê dide»',
    'li_dide.body':
      'برای سازها: «li» + نام ساز با -ê/-yê + [dide]: [li tembûrê dide] (تنبور می‌نوازد)، [li gîtarê dide]، [li piyanoyê dide].\nبرای نی [bilûr] می‌گوییم: [li bilûrê dixe].\nدر ورزش «lîstin» (بازی کردن): [futbolê dilîzin] (فوتبال بازی می‌کنند)، [tenîsê dilîze].',
    'paskir.title': 'پسوندهای شخص: -bêj، -van، -saz',
    'paskir.body':
      'پسوند، اسم را به شخص تبدیل می‌کند: «-bêj» (کسی که می‌گوید یا می‌خواند): [stran] (آهنگ) ← [stranbêj] (خواننده)، [deng] (صدا) ← [dengbêj].\n«-van»: «werziş» (ورزش) ← [werzişvan] (ورزشکار)، [helbest] (شعر) ← [helbestvan] (شاعر)، «lîstik» (بازی) ← [lîstikvan] (بازیکن).\n«-saz» (کسی که می‌سازد): [wêne] (نقاشی) ← [wênesaz] (نقاش).',
    'gihanek.title': 'حروف ربط: û، an، lê، ji ber ku',
    'gihanek.body':
      '[û] (و)، [an] (یا)، [lê] / [lê belê] (اما، ولی): [Tu çayê an qehweyê dixwazî?] (چای می‌خواهی یا قهوه؟)\n[ji ber ku] (چون) علت را می‌گوید؛ [her wiha] (همچنین) چیزی اضافه می‌کند.\n[lewma jî] و [ji ber vê yekê] (برای همین، به این دلیل) نتیجه را نشان می‌دهند: [Baran dibare, ji ber vê yekê em naçin parkê.]'
  }
};

export default { tips, text };
