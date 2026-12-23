// Rêbera unîteya "Hêvî û daxwaz": notên kurt ên rêzimanê (wek "Guidebook").
// Avahî wek ./jiyana.guide.js. Mînak tenê ji peyv, hevok û diyaloga unîteyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    id: 'ferman',
    examples: [{ ku: 'Pirtûka xwe veke.' }, { ku: 'Hevalino, pirtûkên xwe bixwînin.' }, { ku: 'Barîn, li vir rûne.' }, { ku: 'Zarokno, rûnin!' }]
  },
  {
    id: 'ferman_neyini',
    examples: [{ ku: 'Li polê deng neke!' }, { ku: 'Bi şev bi tenê neçe derve!' }, { ku: 'Çopê neavêje erdê!' }, { ku: 'Negirî, her tişt baş e.' }]
  },
  {
    id: 'daxwaz',
    examples: [{ ku: 'Ez dixwazim sêvekê bixwim.' }, { ku: 'Ez naxwazim îro bixebitim.' }, { ku: 'Rojîn dixwaze biçe parkê.' }, { ku: 'Hêvî dikim tu zû baş bibî.' }]
  },
  {
    id: 'pesniyar',
    examples: [{ ku: 'Îro hewa xweş e. Em biçin parkê?' }, { ku: 'Ka em biçin!' }, { ku: 'Bila Roza jî were.' }]
  },
  {
    id: 'zanin_karin',
    examples: [{ ku: 'Çiyager, tu dizanî erebeyê biajoyî?' }, { ku: 'Ez dikarim alîkariya te bikim.' }, { ku: 'Dapîr nikare zû bimeşe.' }, { ku: 'Divê tu zû rakevî.' }]
  }
];

const text = {
  KU: {
    'ferman.title': 'Ferman: bi- + reh + -e / -in',
    'ferman.body':
      'Ji bo kesekî: “bi-” + reh + “-e”: [bixwîne], [binivîse], [bigire].\nJi bo çend kesan “-in”: [bixwîne] → [bixwînin], [rûne] → [rûnin], [were] → [werin].\nHin ferman bê “bi-” ne: [were], [here], [veke], [rabe], [rûne].',
    'ferman_neyini.title': 'Fermana neyînî: “ne-”',
    'ferman_neyini.body':
      'Li şûna “bi-” “ne-” tê: [bike] → [neke], [biçe] → [neçe], [bixwe] → [nexwe].\nLêkerên din jî wisa ne: “avêtin” → [neavêje], “girîn” → [negirî].\n[Li polê deng neke!]',
    'daxwaz.title': 'Daxwaz: dixwazim + forma daxwazî',
    'daxwaz.body':
      'Piştî [dixwazim], [dixwazî], [dixwaze] lêkera duyem bi “bi-” û bi kesê xwe tê: [Ez dixwazim sêvekê bixwim.]\nNeyînî: [naxwazim]: [Ez naxwazim îro bixebitim.] Kes dikare cuda be: [Rojîn dixwaze biçe parkê.]\nBi [hêvî] jî wisa ye: [Hêvî dikim tu zû baş bibî.]',
    'pesniyar.title': 'Pêşniyar: Em … ? · Ka · Bila',
    'pesniyar.body':
      'Pirs bi “em” û forma daxwazî: [Em biçin parkê?], [Em futbolê bilîzin?]\n[Ka] ji bo vexwendinê: [Ka em biçin!]\n[Bila] ji bo kesekî din: [Bila Roza jî were.], [Bila hemû heval werin.]',
    'zanin_karin.title': 'Zanîn, karîn û divê',
    'zanin_karin.body':
      '[dizanim] / [dikarim] + forma daxwazî: [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nNeyînî bi “ni-”: [nizanim], “nikarim”, [nikare], [nikarin].\n[divê] + forma daxwazî: [Divê tu zû rakevî.] [pêwîst] = lazim, [nabe] = destûr nîne, [dibe] = destûr heye: [Dibe ez li vir rûnim?]'
  },
  ZZA: {
    'ferman.title': 'Ferman: bi- + koke + -e / -in',
    'ferman.body':
      'Yew kesî rê: “bi-” + koke + “-e”: [bixwîne] (biwane), [binivîse] (binuse), [bigire] (racêne).\nZaf kesan rê “-in”: [bixwîne] → [bixwînin], [rûne] → [rûnin], [were] → [werin].\nTayê fermanî “bi-” nêgênê: [were] (bê), [here] (şo), [veke] (akere), [rabe] (wirze), [rûne] (ronişe).',
    'ferman_neyini.title': 'Fermano negatîf: “ne-”',
    'ferman_neyini.body':
      'Cayê “bi-” de “ne-” yeno: [bike] → [neke] (meke), [biçe] → [neçe] (meşo), [bixwe] → [nexwe] (mewe).\nFîîlê bînî zî winî yê: “avêtin” → [neavêje] (meerze), “girîn” → [negirî] (mebermê).\n[Li polê deng neke!] (Sinif de veng meke!)',
    'daxwaz.title': 'Waştiş: dixwazim + formê waştişî',
    'daxwaz.body':
      'Dima [dixwazim], [dixwazî], [dixwaze] fîîlo diyin bi “bi-” û kesê xo yeno: [Ez dixwazim sêvekê bixwim.] (Ez wazena yew sêve biwerî.)\nNegatîf: [naxwazim]: [Ez naxwazim îro bixebitim.] Kes eşkeno bibo cîya: [Rojîn dixwaze biçe parkê.]\nBi [hêvî] zî winî yo: [Hêvî dikim tu zû baş bibî.]',
    'pesniyar.title': 'Pêşniyar: Em … ? · Ka · Bila',
    'pesniyar.body':
      'Persayîş bi “em” û formê waştişî: [Em biçin parkê?] (Ma şêrime park?), [Em futbolê bilîzin?]\n[Ka] (de) rê dawet: [Ka em biçin!]\n[Bila] (wa) kesêko bîn rê: [Bila Roza jî were.], [Bila hemû heval werin.]',
    'zanin_karin.title': 'Zanayîş, eşkayîş û gerek',
    'zanin_karin.body':
      '[dizanim] (zana) / [dikarim] (eşkena) + formê waştişî: [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nNegatîf bi “ni-”: [nizanim], “nikarim”, [nikare], [nikarin].\n[divê] (gerek) + formê waştişî: [Divê tu zû rakevî.] [pêwîst] = lazim, [nabe] = nêbeno, [dibe] = beno: [Dibe ez li vir rûnim?]'
  },
  CKB: {
    'ferman.title': 'فەرمان: bi- + ڕەگ + -e / -in',
    'ferman.body':
      'بۆ یەک کەس: «bi-» + ڕەگ + «-e» (وەک «بـ-»): [bixwîne] (بخوێنەوە)، [binivîse] (بنووسە)، [bigire] (دایبخە).\nبۆ چەند کەس «-in»: [bixwîne] ← [bixwînin]، [rûne] ← [rûnin]، [were] ← [werin].\nهەندێک فەرمان «bi-»یان نییە: [were] (وەرە)، [here] (بڕۆ)، [veke] (بیکەرەوە)، [rabe] (هەستە)، [rûne] (دانیشە).',
    'ferman_neyini.title': 'فەرمانی نەرێ: «ne-»',
    'ferman_neyini.body':
      'لە جیاتی «bi-» «ne-» دێت (وەک «مە-»): [bike] ← [neke] (مەکە)، [biçe] ← [neçe] (مەڕۆ)، [bixwe] ← [nexwe] (مەخۆ).\nکرداری تریش وان: «avêtin» ← [neavêje] (فڕێ مەدە)، «girîn» ← [negirî] (مەگری).\n[Li polê deng neke!] (لە پۆلدا دەنگە دەنگ مەکە!)',
    'daxwaz.title': 'ویستن: dixwazim + شێوەی داخوازی',
    'daxwaz.body':
      'دوای [dixwazim]، [dixwazî]، [dixwaze] کرداری دووەم بە «bi-» و بە کەسی خۆی دێت: [Ez dixwazim sêvekê bixwim.] (دەمەوێت سێوێک بخۆم.)\nنەرێ: [naxwazim]: [Ez naxwazim îro bixebitim.] کەسەکە دەکرێت جیاواز بێت: [Rojîn dixwaze biçe parkê.]\nلەگەڵ [hêvî]ـش هەروایە: [Hêvî dikim tu zû baş bibî.] (هیوادارم زوو چاک ببیتەوە.)',
    'pesniyar.title': 'پێشنیار: Em … ? · Ka · Bila',
    'pesniyar.body':
      'پرسیار بە «em» و شێوەی داخوازی: [Em biçin parkê?] (بچین بۆ پارک؟)، [Em futbolê bilîzin?]\n[Ka] بۆ بانگهێشت: [Ka em biçin!] (دە با بڕۆین!)\n[Bila] (با) بۆ کەسێکی تر: [Bila Roza jî were.]، [Bila hemû heval werin.]',
    'zanin_karin.title': 'زانین، توانین و پێویستی',
    'zanin_karin.body':
      '[dizanim] (دەزانم) / [dikarim] (دەتوانم) + شێوەی داخوازی: [Ez dizanim erebeyê biajom.]، [Ez dikarim alîkariya te bikim.]\nنەرێ بە «ni-»: [nizanim]، «nikarim»، [nikare]، [nikarin].\n[divê] (دەبێت) + شێوەی داخوازی: [Divê tu zû rakevî.] [pêwîst] = پێویست، [nabe] = نابێت، [dibe] = دەکرێت: [Dibe ez li vir rûnim?]'
  },
  TR: {
    'ferman.title': 'Emir: bi- + kök + -e / -in',
    'ferman.body':
      'Tek kişiye: “bi-” + kök + “-e”: [bixwîne] (oku), [binivîse] (yaz), [bigire] (kapat).\nBirden fazla kişiye “-in”: [bixwîne] → [bixwînin] (okuyun), [rûne] → [rûnin], [were] → [werin].\nBazı emirler “bi-” almaz: [were] (gel), [here] (git), [veke] (aç), [rabe] (kalk), [rûne] (otur).',
    'ferman_neyini.title': 'Olumsuz emir: “ne-”',
    'ferman_neyini.body':
      '“bi-” yerine “ne-” gelir: [bike] → [neke] (yapma), [biçe] → [neçe] (gitme), [bixwe] → [nexwe] (yeme).\nDiğer fiillerde de böyle: “avêtin” → [neavêje] (atma), “girîn” → [negirî] (ağlama).\n[Li polê deng neke!] (Sınıfta gürültü yapma!)',
    'daxwaz.title': 'İstek: dixwazim + istek kipi',
    'daxwaz.body':
      '[dixwazim], [dixwazî], [dixwaze]’den sonra ikinci fiil “bi-” ve kendi şahıs ekiyle gelir: [Ez dixwazim sêvekê bixwim.] (Bir elma yemek istiyorum.)\nOlumsuz: [naxwazim]: [Ez naxwazim îro bixebitim.] Şahıs farklı olabilir: [Rojîn dixwaze biçe parkê.]\n[hêvî] ile de aynı: [Hêvî dikim tu zû baş bibî.] (Umarım çabucak iyileşirsin.)',
    'pesniyar.title': 'Öneri: Em … ? · Ka · Bila',
    'pesniyar.body':
      '“em” ve istek kipiyle soru: [Em biçin parkê?] (Parka gidelim mi?), [Em futbolê bilîzin?]\n[Ka] davet için: [Ka em biçin!] (Hadi gidelim!)\n[Bila] başkası için: [Bila Roza jî were.] (Roza da gelsin.), [Bila hemû heval werin.]',
    'zanin_karin.title': 'Bilmek, -ebilmek ve -meli',
    'zanin_karin.body':
      '[dizanim] (biliyorum) / [dikarim] (-ebilirim) + istek kipi: [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nOlumsuzu “ni-” ile: [nizanim], “nikarim”, [nikare], [nikarin].\n[divê] (-meli) + istek kipi: [Divê tu zû rakevî.] [pêwîst] = gerekli, [nabe] = olmaz, [dibe] = olur: [Dibe ez li vir rûnim?]'
  },
  EN: {
    'ferman.title': 'Imperative: bi- + stem + -e / -in',
    'ferman.body':
      'To one person: “bi-” + stem + “-e”: [bixwîne] (read!), [binivîse] (write!), [bigire] (close!).\nTo several people “-in”: [bixwîne] → [bixwînin], [rûne] → [rûnin], [were] → [werin].\nSome imperatives have no “bi-”: [were] (come!), [here] (go!), [veke] (open!), [rabe] (get up!), [rûne] (sit down!).',
    'ferman_neyini.title': 'Negative imperative: “ne-”',
    'ferman_neyini.body':
      '“ne-” replaces “bi-”: [bike] → [neke] (don’t do!), [biçe] → [neçe] (don’t go!), [bixwe] → [nexwe] (don’t eat!).\nOther verbs work the same way: “avêtin” → [neavêje] (don’t throw!), “girîn” → [negirî] (don’t cry!).\n[Li polê deng neke!] (Don’t make noise in class!)',
    'daxwaz.title': 'Wanting: dixwazim + subjunctive',
    'daxwaz.body':
      'After [dixwazim], [dixwazî], [dixwaze] the second verb takes “bi-” and its own person ending: [Ez dixwazim sêvekê bixwim.] (I want to eat an apple.)\nNegative: [naxwazim]: [Ez naxwazim îro bixebitim.] The person can differ: [Rojîn dixwaze biçe parkê.]\nThe same after [hêvî]: [Hêvî dikim tu zû baş bibî.] (I hope you get well soon.)',
    'pesniyar.title': 'Suggestions: Em … ? · Ka · Bila',
    'pesniyar.body':
      'A question with “em” + subjunctive: [Em biçin parkê?] (Shall we go to the park?), [Em futbolê bilîzin?]\n[Ka] invites: [Ka em biçin!] (Come on, let’s go!)\n[Bila] for someone else: [Bila Roza jî were.] (Let Roza come too.), [Bila hemû heval werin.]',
    'zanin_karin.title': 'Know how, can and must',
    'zanin_karin.body':
      '[dizanim] (I know how) / [dikarim] (I can) + subjunctive: [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nNegative with “ni-”: [nizanim], “nikarim”, [nikare], [nikarin].\n[divê] (must) + subjunctive: [Divê tu zû rakevî.] [pêwîst] = necessary, [nabe] = not allowed, [dibe] = allowed: [Dibe ez li vir rûnim?]'
  },
  DE: {
    'ferman.title': 'Imperativ: bi- + Stamm + -e / -in',
    'ferman.body':
      'An eine Person: „bi-“ + Stamm + „-e“: [bixwîne] (lies!), [binivîse] (schreib!), [bigire] (schließ!).\nAn mehrere Personen „-in“: [bixwîne] → [bixwînin], [rûne] → [rûnin], [were] → [werin].\nManche Imperative haben kein „bi-“: [were] (komm!), [here] (geh!), [veke] (öffne!), [rabe] (steh auf!), [rûne] (setz dich!).',
    'ferman_neyini.title': 'Verneinter Imperativ: „ne-“',
    'ferman_neyini.body':
      '„ne-“ ersetzt „bi-“: [bike] → [neke] (mach nicht!), [biçe] → [neçe] (geh nicht!), [bixwe] → [nexwe] (iss nicht!).\nAndere Verben genauso: „avêtin“ → [neavêje] (wirf nicht!), „girîn“ → [negirî] (wein nicht!).\n[Li polê deng neke!] (Mach im Unterricht keinen Lärm!)',
    'daxwaz.title': 'Wollen: dixwazim + Konjunktiv',
    'daxwaz.body':
      'Nach [dixwazim], [dixwazî], [dixwaze] bekommt das zweite Verb „bi-“ und seine eigene Personalendung: [Ez dixwazim sêvekê bixwim.] (Ich möchte einen Apfel essen.)\nVerneint: [naxwazim]: [Ez naxwazim îro bixebitim.] Die Person kann wechseln: [Rojîn dixwaze biçe parkê.]\nGenauso nach [hêvî]: [Hêvî dikim tu zû baş bibî.] (Ich hoffe, du wirst bald gesund.)',
    'pesniyar.title': 'Vorschläge: Em … ? · Ka · Bila',
    'pesniyar.body':
      'Frage mit „em“ + Konjunktiv: [Em biçin parkê?] (Gehen wir in den Park?), [Em futbolê bilîzin?]\n[Ka] lädt ein: [Ka em biçin!] (Komm, lass uns gehen!)\n[Bila] für andere: [Bila Roza jî were.] (Roza soll auch kommen.), [Bila hemû heval werin.]',
    'zanin_karin.title': 'Wissen wie, können und müssen',
    'zanin_karin.body':
      '[dizanim] (ich weiß, wie) / [dikarim] (ich kann) + Konjunktiv: [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nVerneint mit „ni-“: [nizanim], „nikarim“, [nikare], [nikarin].\n[divê] (muss) + Konjunktiv: [Divê tu zû rakevî.] [pêwîst] = nötig, [nabe] = nicht erlaubt, [dibe] = erlaubt: [Dibe ez li vir rûnim?]'
  },
  FR: {
    'ferman.title': 'Impératif : bi- + radical + -e / -in',
    'ferman.body':
      'À une personne : « bi- » + radical + « -e » : [bixwîne] (lis !), [binivîse] (écris !), [bigire] (ferme !).\nÀ plusieurs personnes « -in » : [bixwîne] → [bixwînin], [rûne] → [rûnin], [were] → [werin].\nCertains impératifs n’ont pas de « bi- » : [were] (viens !), [here] (va !), [veke] (ouvre !), [rabe] (lève-toi !), [rûne] (assieds-toi !).',
    'ferman_neyini.title': 'Impératif négatif : « ne- »',
    'ferman_neyini.body':
      '« ne- » remplace « bi- » : [bike] → [neke] (ne fais pas !), [biçe] → [neçe] (ne va pas !), [bixwe] → [nexwe] (ne mange pas !).\nDe même pour d’autres verbes : « avêtin » → [neavêje] (ne jette pas !), « girîn » → [negirî] (ne pleure pas !).\n[Li polê deng neke!] (Ne fais pas de bruit en classe !)',
    'daxwaz.title': 'Vouloir : dixwazim + subjonctif',
    'daxwaz.body':
      'Après [dixwazim], [dixwazî], [dixwaze], le second verbe prend « bi- » et sa propre terminaison de personne : [Ez dixwazim sêvekê bixwim.] (Je veux manger une pomme.)\nNégation : [naxwazim] : [Ez naxwazim îro bixebitim.] La personne peut changer : [Rojîn dixwaze biçe parkê.]\nDe même après [hêvî] : [Hêvî dikim tu zû baş bibî.] (J’espère que tu iras vite mieux.)',
    'pesniyar.title': 'Propositions : Em … ? · Ka · Bila',
    'pesniyar.body':
      'Question avec « em » + subjonctif : [Em biçin parkê?] (On va au parc ?), [Em futbolê bilîzin?]\n[Ka] pour inviter : [Ka em biçin!] (Allez, on y va !)\n[Bila] pour quelqu’un d’autre : [Bila Roza jî were.] (Que Roza vienne aussi.), [Bila hemû heval werin.]',
    'zanin_karin.title': 'Savoir, pouvoir et devoir',
    'zanin_karin.body':
      '[dizanim] (je sais) / [dikarim] (je peux) + subjonctif : [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nNégation avec « ni- » : [nizanim], « nikarim », [nikare], [nikarin].\n[divê] (il faut) + subjonctif : [Divê tu zû rakevî.] [pêwîst] = nécessaire, [nabe] = interdit, [dibe] = permis : [Dibe ez li vir rûnim?]'
  },
  IT: {
    'ferman.title': 'Imperativo: bi- + radice + -e / -in',
    'ferman.body':
      'A una persona: “bi-” + radice + “-e”: [bixwîne] (leggi!), [binivîse] (scrivi!), [bigire] (chiudi!).\nA più persone “-in”: [bixwîne] → [bixwînin], [rûne] → [rûnin], [were] → [werin].\nAlcuni imperativi non hanno “bi-”: [were] (vieni!), [here] (vai!), [veke] (apri!), [rabe] (alzati!), [rûne] (siediti!).',
    'ferman_neyini.title': 'Imperativo negativo: “ne-”',
    'ferman_neyini.body':
      '“ne-” sostituisce “bi-”: [bike] → [neke] (non fare!), [biçe] → [neçe] (non andare!), [bixwe] → [nexwe] (non mangiare!).\nCosì anche altri verbi: “avêtin” → [neavêje] (non buttare!), “girîn” → [negirî] (non piangere!).\n[Li polê deng neke!] (Non fare rumore in classe!)',
    'daxwaz.title': 'Volere: dixwazim + congiuntivo',
    'daxwaz.body':
      'Dopo [dixwazim], [dixwazî], [dixwaze] il secondo verbo prende “bi-” e la propria desinenza di persona: [Ez dixwazim sêvekê bixwim.] (Voglio mangiare una mela.)\nNegazione: [naxwazim]: [Ez naxwazim îro bixebitim.] La persona può cambiare: [Rojîn dixwaze biçe parkê.]\nLo stesso dopo [hêvî]: [Hêvî dikim tu zû baş bibî.] (Spero che tu guarisca presto.)',
    'pesniyar.title': 'Proposte: Em … ? · Ka · Bila',
    'pesniyar.body':
      'Domanda con “em” + congiuntivo: [Em biçin parkê?] (Andiamo al parco?), [Em futbolê bilîzin?]\n[Ka] per invitare: [Ka em biçin!] (Dai, andiamo!)\n[Bila] per qualcun altro: [Bila Roza jî were.] (Che venga anche Roza.), [Bila hemû heval werin.]',
    'zanin_karin.title': 'Sapere, potere e dovere',
    'zanin_karin.body':
      '[dizanim] (so) / [dikarim] (posso) + congiuntivo: [Ez dizanim erebeyê biajom.], [Ez dikarim alîkariya te bikim.]\nNegazione con “ni-”: [nizanim], “nikarim”, [nikare], [nikarin].\n[divê] (bisogna) + congiuntivo: [Divê tu zû rakevî.] [pêwîst] = necessario, [nabe] = non si può, [dibe] = si può: [Dibe ez li vir rûnim?]'
  },
  AR: {
    'ferman.title': 'الأمر: bi- + الجذر + -e / -in',
    'ferman.body':
      'لشخص واحد: «bi-» + الجذر + «-e»: [bixwîne] (اقرأ!)، [binivîse] (اكتب!)، [bigire] (أغلق!).\nلعدة أشخاص «-in»: [bixwîne] ← [bixwînin]، [rûne] ← [rûnin]، [were] ← [werin].\nبعض أفعال الأمر بلا «bi-»: [were] (تعال!)، [here] (اذهب!)، [veke] (افتح!)، [rabe] (قُم!)، [rûne] (اجلس!).',
    'ferman_neyini.title': 'النهي: «ne-»',
    'ferman_neyini.body':
      'تحلّ «ne-» محلّ «bi-»: [bike] ← [neke] (لا تفعل!)، [biçe] ← [neçe] (لا تذهب!)، [bixwe] ← [nexwe] (لا تأكل!).\nوكذلك أفعال أخرى: «avêtin» ← [neavêje] (لا ترمِ!)، «girîn» ← [negirî] (لا تبكِ!).\n[Li polê deng neke!] (لا تُحدث ضجيجًا في الصف!)',
    'daxwaz.title': 'الإرادة: dixwazim + صيغة الرغبة',
    'daxwaz.body':
      'بعد [dixwazim] و[dixwazî] و[dixwaze] يأتي الفعل الثاني بـ«bi-» وبلاحقة شخصه: [Ez dixwazim sêvekê bixwim.] (أريد أن آكل تفاحة.)\nالنفي: [naxwazim]: [Ez naxwazim îro bixebitim.] وقد يختلف الشخص: [Rojîn dixwaze biçe parkê.]\nوكذلك بعد [hêvî]: [Hêvî dikim tu zû baş bibî.] (أتمنى أن تتعافى قريبًا.)',
    'pesniyar.title': 'الاقتراح: Em … ? · Ka · Bila',
    'pesniyar.body':
      'سؤال بـ«em» مع صيغة الرغبة: [Em biçin parkê?] (هل نذهب إلى الحديقة؟)، [Em futbolê bilîzin?]\n[Ka] للدعوة: [Ka em biçin!] (هيّا بنا!)\n[Bila] لشخص آخر: [Bila Roza jî were.] (لتأتِ روزا أيضًا.)، [Bila hemû heval werin.]',
    'zanin_karin.title': 'المعرفة والقدرة والوجوب',
    'zanin_karin.body':
      '[dizanim] (أعرف) / [dikarim] (أستطيع) + صيغة الرغبة: [Ez dizanim erebeyê biajom.]، [Ez dikarim alîkariya te bikim.]\nالنفي بـ«ni-»: [nizanim]، «nikarim»، [nikare]، [nikarin].\n[divê] (يجب) + صيغة الرغبة: [Divê tu zû rakevî.] [pêwîst] = ضروري، [nabe] = ممنوع، [dibe] = مسموح: [Dibe ez li vir rûnim?]'
  },
  FA: {
    'ferman.title': 'امر: bi- + بن + -e / -in',
    'ferman.body':
      'برای یک نفر: «bi-» + بن + «-e» (مثل «بـ-»): [bixwîne] (بخوان!)، [binivîse] (بنویس!)، [bigire] (ببند!).\nبرای چند نفر «-in»: [bixwîne] ← [bixwînin]، [rûne] ← [rûnin]، [were] ← [werin].\nبعضی فعل‌های امر «bi-» ندارند: [were] (بیا!)، [here] (برو!)، [veke] (باز کن!)، [rabe] (بلند شو!)، [rûne] (بنشین!).',
    'ferman_neyini.title': 'نهی: «ne-»',
    'ferman_neyini.body':
      '«ne-» جای «bi-» می‌آید (مثل «نـ-»): [bike] ← [neke] (نکن!)، [biçe] ← [neçe] (نرو!)، [bixwe] ← [nexwe] (نخور!).\nفعل‌های دیگر هم همین‌طور: «avêtin» ← [neavêje] (نینداز!)، «girîn» ← [negirî] (گریه نکن!).\n[Li polê deng neke!] (در کلاس سر و صدا نکن!)',
    'daxwaz.title': 'خواستن: dixwazim + التزامی',
    'daxwaz.body':
      'بعد از [dixwazim]، [dixwazî]، [dixwaze] فعل دوم با «bi-» و شناسهٔ خودش می‌آید: [Ez dixwazim sêvekê bixwim.] (می‌خواهم یک سیب بخورم.)\nمنفی: [naxwazim]: [Ez naxwazim îro bixebitim.] شخص می‌تواند فرق کند: [Rojîn dixwaze biçe parkê.]\nبعد از [hêvî] هم همین‌طور: [Hêvî dikim tu zû baş bibî.] (امیدوارم زود خوب شوی.)',
    'pesniyar.title': 'پیشنهاد: Em … ? · Ka · Bila',
    'pesniyar.body':
      'پرسش با «em» و التزامی: [Em biçin parkê?] (به پارک برویم؟)، [Em futbolê bilîzin?]\n[Ka] برای دعوت: [Ka em biçin!] (بیا برویم!)\n[Bila] (بگذار) برای کس دیگر: [Bila Roza jî were.] (بگذار روزا هم بیاید.)، [Bila hemû heval werin.]',
    'zanin_karin.title': 'دانستن، توانستن و بایستن',
    'zanin_karin.body':
      '[dizanim] (بلدم) / [dikarim] (می‌توانم) + التزامی: [Ez dizanim erebeyê biajom.]، [Ez dikarim alîkariya te bikim.]\nمنفی با «ni-»: [nizanim]، «nikarim»، [nikare]، [nikarin].\n[divê] (باید) + التزامی: [Divê tu zû rakevî.] [pêwîst] = لازم، [nabe] = ممنوع، [dibe] = مجاز: [Dibe ez li vir rûnim?]'
  }
};

export default { tips, text };
