// Nivîsên Rêya Hînbûnê bi hemû zimanên malperê.
// Her tişt (rêber, pirs, bişkok, sahne, navên karakteran) li gorî zimanê
// hilbijartî tê nîşandan. Peyvên ku tên hînkirin (silav) her tim Kurmancî ne.
//
// Zimanek nû lê zêde bike: bloka wê li UI, PROMPTS û NAMES zêde bike,
// û di yekîneyan de (unit.text) jî nivîsên wê binivîse. Kêmasî → EN.

import { getOverride, getOverrideAll, withOverrides } from '../textOverrides';
import { exerciseWordIds } from './review';
import SCENES from './scenes';
import SCENE_TEXT from './scenes.i18n';
import { tipWordIds } from './explain';
import { normTyped } from './typed';

export const LEARN_LANGS = ['KU', 'ZZA', 'CKB', 'TR', 'EN', 'DE', 'FR', 'IT', 'AR', 'FA'];

const UI = {
  KU: {
    path_title: 'Rêya Hînbûnê',
    path_sub: 'Ders bi ders pêş de here; Barîn û Çiyager bi te re ne.',
    unit: 'UNÎTE',
    lesson: 'Ders',
    start: 'Dest pê bike',
    continue: 'Bidomîne',
    practice: 'Dîsa bilîze',
    locked: 'Girtî',
    new_word: 'Peyva nû',
    new_letter: 'Tîpa nû',
    poster_intro: 'Berî dersan hemû alfabeyê bibîne: 31 tîp, ji bo her tîpê peyvek û wêneyek.',
    poster_zoom: 'Ji bo mezinkirinê li wêneyê bitikîne',
    poster_close: 'Bigire',
    poster_start: 'Dersa 1ê dest pê bike',
    done_title: 'Pîroz be!',
    done_sub: 'Te ders qedand.',
    mistakes: 'Şaşî',
    perfect: 'Bê şaşî!',
    fail_title: 'Dilên te qediyan',
    fail_sub:
      'Gava dilekî nû were dîsa biceribîne, an jî dersek qedandî dubare bike û dilekî bi dest bixe.',
    hearts: 'Dil',
    next_heart: 'Dilê din',
    words_btn: 'Peyv',
    guide_btn: 'Rêber',
    guide_title: 'Rêbera unîteyê: çawa dixebite?',
    exit: 'Derkeve',
    match_done: 'Hemû cot hatin dîtin!',
    build_hint: 'Li perçeyan bitikîne û ava bike. Ji bo vegerandinê li perçeya jorîn bitikîne.',
    order_hint: 'Li peyvan bitikîne û hevokê ava bike. Ji bo vegerandinê li peyva jorîn bitikîne.',
    no_hearts: 'Dilê te nema. Dersek qedandî dubare bike û +1 dil bistîne.',
    practice_note: 'Dersên dubarekirinê dil naxwin; dema biqedin +1 dil didin.',
    back_btn: 'Rahênana berê',
    revisit_note: 'Tu vegeriyayî rahênaneke berê. Li vir şaşî dil naxwe û nayê hesibandin.',
    unit_done: 'UNÎTE qediya',
    heart_bonus: '+1 dil',
    check: 'Kontrol Bike',
    correct: 'Bijî! Bersiva te rast e.',
    wrong_prefix: 'Bersiva rast:',
    your_answer: 'Bersiva te:',
    type_placeholder: 'Bi Kurmancî binivîse',
    type_hats: 'Rast e! Bala xwe bide tîpên bi kumik:',
    type_typo: 'Rast e! Şaşiyeke biçûk a nivîsandinê heye:',
    keys_label: 'Tîpên Kurmancî:',
    keys_space: 'Valahî',
    keys_back: 'Jê bibe',
    keys_caps: 'Tîpên mezin',
    lesson_count: 'ders',
    review_lesson: 'Dubarekirin',
    review_title: 'Dubarekirina peyvan',
    review_due: 'Îro {n} peyv li benda dubarekirinê ne',
    review_start: 'Dubare bike',
    review_none: 'Îro dubarekirin tune. Dubarekirina din: {date}',
    review_learned: 'Peyvên ku te hîn bûne: {n}',
    review_hint: 'Peyvên ku te şaş kirine roja din, yên ku tu dizanî çend roj şûnde dîsa tên pirsîn.',
    review_done: 'Dubarekirin qediya! Peyvên te dê di dema xwe de dîsa werin.',
    story_label: 'Diyalogê bixwîne',
    story_replay: 'Dîsa nîşan bide',
    listen: 'Guhdarî bike',
    admin_note: 'Tu wek rêveber têketî yî: hemû unîte û ders ji te re vekirî ne. Mêvan rêza asayî dibînin.',
    admin_open: 'Ji rêveber re vekirî',
    goal_title: "Armanca rojane",
    goal_pick: "Armanca xwe ya rojane hilbijêre",
    goal_hint: "Tu dikarî her dem biguherînî.",
    goal_left: "Ji bo armancê {n} XP maye",
    goal_done: "Armanca îro pêk hat!",
    goal_change: "Biguherîne",
    goal_minutes: "rojê ≈ {n} deqîqe",
    goal_casual: "Rehet",
    goal_regular: "Asayî",
    goal_serious: "Cidî",
    goal_intense: "Bi coş",
    week_days: "Dş,Sş,Çş,Pş,În,Şm,Yş"
  },
  ZZA: {
    path_title: 'Rayîra Musayîşî',
    path_sub: 'Ders bi ders vera şo; Barîn û Çiyager to reyde yê.',
    unit: 'Yewîye',
    lesson: 'Ders',
    start: 'Dest pêke',
    continue: 'Dewam bike',
    practice: 'Reyna kay bike',
    locked: 'Kilitkerde',
    new_word: 'Vateyo newe',
    new_letter: 'Herfa newîye',
    poster_intro: 'Verê dersan hemû alfabe bivîne: 31 herfî, seba her herfe vateyêk û dîmenêk.',
    poster_zoom: 'Seba girdkerdişî dîmenî bitikne',
    poster_close: 'Racnê',
    poster_start: 'Dersa 1. dest pê bike',
    done_title: 'Bimbarek bo!',
    done_sub: 'To ders temam kerd.',
    mistakes: 'Xeletî',
    perfect: 'Bê xeletî!',
    fail_title: 'Canê to qedîyay',
    fail_sub:
      'Wexto ke canêko newe ame, reyna biceribne; ya zi dersêko temamkerde dubare bike û can bigîre.',
    hearts: 'Can',
    next_heart: 'Canê bînî',
    words_btn: 'Vateyî',
    guide_btn: 'Rayber',
    guide_title: 'Rayberê yewîye: senî xebitîyeno?',
    exit: 'Vecî',
    match_done: 'Pêro cutî dîyayî!',
    build_hint: 'Parçeyan bitikne û virazî. Qey peyser girewtişî parçeyê corênî bitikne.',
    order_hint: 'Çekuyan bitikne û cumle virazî. Qey peyser girewtişî çekuya corênî bitikne.',
    no_hearts: 'Canê to nêmend. Dersêko temamkerde dubare bike, +1 can bigîre.',
    practice_note: 'Dersê dubarekerdişî can nêwenê; peynîye de +1 can danê.',
    back_btn: 'Egzersizo verêne',
    revisit_note: 'Ti agêrayî egzersizoyêko verên. Tîya xeletî can nêwena û nêameyena hesabkerdene.',
    unit_done: 'Yewîye qedîye',
    heart_bonus: '+1 can',
    check: 'Kontrol Bike',
    correct: 'Zaf weş! Cewabê to raşt o.',
    wrong_prefix: 'Cewabê raştî:',
    your_answer: 'Cewabê to:',
    type_placeholder: 'Bi Kurmancî binuse',
    type_hats: 'Raşt o! Dîqet bike herfanê bi kumike:',
    type_typo: 'Raşt o! Yew xeta nuştişî ya qijkeke esta:',
    keys_label: 'Herfê Kurmancî:',
    keys_space: 'Cayo veng',
    keys_back: 'Bestere',
    keys_caps: 'Herfê girdî',
    lesson_count: 'dersî',
    review_lesson: 'Tekrar',
    review_title: 'Dubarekerdişê vateyan',
    review_due: 'Ewro {n} vateyî dubarekerdişî pawenê',
    review_start: 'Dubare bike',
    review_none: 'Ewro dubarekerdiş çin o. Dubarekerdişo bîn: {date}',
    review_learned: 'Vateyê ke to musayî: {n}',
    review_hint: 'Vateyê ke to xelet kerdî roja bîne, yê ke to zanenê çend rojî dime reyna persîyenê.',
    review_done: 'Dubarekerdiş qedîya! Vateyê to wextê xo de reyna yenê.',
    story_label: 'Diyalogî biwane',
    story_replay: 'Reyna bimocne',
    listen: 'Goştarî bike',
    admin_note: 'Ti sey rayber kewtî yê: hemû yewîyî û dersî to rê akerdeyî yê. Mêmanî rêzê normalî vînenê.',
    admin_open: 'Rayber rê akerde',
    goal_title: "Hedefê rocane",
    goal_pick: "Hedefê xo yê rocane weçine",
    goal_hint: "Ti şenê her wext bıvurnê.",
    goal_left: "Hedef rê {n} XP mend",
    goal_done: "Hedefê ewroyi biyo temam!",
    goal_change: "Bıvurne",
    goal_minutes: "rocê ≈ {n} deqîqe",
    goal_casual: "Rehet",
    goal_regular: "Normal",
    goal_serious: "Cidî",
    goal_intense: "Xeyle",
    week_days: "Dş,Sş,Çş,Pş,Ên,Şm,Kr"
  },
  CKB: {
    path_title: 'ڕێگای فێربوون',
    path_sub: 'وانە بە وانە بڕۆ پێشەوە؛ بارین و چیاگەر لەگەڵتن.',
    unit: 'یەکە',
    lesson: 'وانە',
    start: 'دەست پێبکە',
    continue: 'بەردەوام بە',
    practice: 'دووبارەی بکەرەوە',
    locked: 'داخراو',
    new_word: 'وشەی نوێ',
    new_letter: 'پیتی نوێ',
    poster_intro: 'پێش وانەکان هەموو ئەلفوبێکە ببینە: ٣١ پیت، بۆ هەر پیتێک وشەیەک و وێنەیەک.',
    poster_zoom: 'بۆ گەورەکردن دەست لە وێنەکە بدە',
    poster_close: 'داخستن',
    poster_start: 'دەست بە وانەی ١ بکە',
    done_title: 'پیرۆزە!',
    done_sub: 'وانەکەت تەواو کرد.',
    mistakes: 'هەڵە',
    perfect: 'بێ هەڵە!',
    fail_title: 'دڵەکانت نەمان',
    fail_sub:
      'کاتێک دڵێکی نوێ هات دووبارە هەوڵ بدەرەوە، یان وانەیەکی تەواوکراو دووبارە بکەرەوە و دڵێک بەدەست بهێنە.',
    hearts: 'دڵ',
    next_heart: 'دڵی داهاتوو',
    words_btn: 'وشەکان',
    guide_btn: 'ڕێبەر',
    guide_title: 'ڕێبەری یەکە: چۆن کار دەکات؟',
    exit: 'دەرچوون',
    match_done: 'هەموو جووتەکان دۆزرانەوە!',
    build_hint: 'دەست لە پارچەکان بدە بۆ دروستکردن. بۆ گەڕاندنەوە دەست لە پارچەی سەرەوە بدە.',
    order_hint: 'دەست لە وشەکان بدە بۆ دروستکردنی ڕستە. بۆ گەڕاندنەوە دەست لە وشەی سەرەوە بدە.',
    no_hearts: 'دڵت نەماوە. وانەیەکی تەواوکراو دووبارە بکەرەوە بۆ +1 دڵ.',
    practice_note: 'وانەکانی دووبارەکردنەوە دڵ ناخۆن و لە کۆتاییدا +1 دڵ دەدەن.',
    back_btn: 'ڕاهێنانی پێشوو',
    revisit_note: 'گەڕایتەوە بۆ ڕاهێنانێکی پێشوو. لێرە هەڵە دڵ ناخوات و ناژمێردرێت.',
    unit_done: 'یەکە تەواو بوو',
    heart_bonus: '+1 دڵ',
    check: 'پشکنین',
    correct: 'نایابە! وەڵامەکەت ڕاستە.',
    wrong_prefix: 'وەڵامی ڕاست:',
    your_answer: 'وەڵامی تۆ:',
    type_placeholder: 'بە کورمانجی بنووسە',
    type_hats: 'ڕاستە! ئاگاداری پیتە تایبەتەکان بە:',
    type_typo: 'ڕاستە! هەڵەیەکی بچووکی نووسین هەیە:',
    keys_label: 'پیتەکانی کورمانجی:',
    keys_space: 'بۆشایی',
    keys_back: 'سڕینەوە',
    keys_caps: 'پیتی گەورە',
    lesson_count: 'وانە',
    review_lesson: 'پێداچوونەوە',
    review_title: 'دووبارەکردنەوەی وشەکان',
    review_due: 'ئەمڕۆ {n} وشە چاوەڕێی دووبارەکردنەوەن',
    review_start: 'دووبارە بکەرەوە',
    review_none: 'ئەمڕۆ دووبارەکردنەوە نییە. دووبارەکردنەوەی داهاتوو: {date}',
    review_learned: 'ئەو وشانەی فێربوویت: {n}',
    review_hint: 'ئەو وشانەی هەڵەت تێدا کردوون ڕۆژی دواتر، ئەوانەی دەیانزانیت چەند ڕۆژێک دواتر دووبارە دەپرسرێنەوە.',
    review_done: 'دووبارەکردنەوە تەواو بوو! وشەکانت لە کاتی خۆیدا دەگەڕێنەوە.',
    story_label: 'گفتوگۆکە بخوێنەوە',
    story_replay: 'دووبارە نیشانی بدە',
    listen: 'گوێ بگرە',
    admin_note: 'تۆ وەک بەڕێوەبەر چوویتە ژوورەوە: هەموو یەکە و وانەکان بۆت کراوەن. میوانەکان ڕیزبەندی ئاسایی دەبینن.',
    admin_open: 'بۆ بەڕێوەبەر کراوەیە',
    goal_title: "ئامانجی ڕۆژانە",
    goal_pick: "ئامانجی ڕۆژانەت هەڵبژێرە",
    goal_hint: "هەر کاتێک بتەوێت دەتوانیت بیگۆڕیت.",
    goal_left: "{n} XP ماوە بۆ ئامانج",
    goal_done: "ئامانجی ئەمڕۆ هاتە دی!",
    goal_change: "گۆڕین",
    goal_minutes: "ڕۆژانە ≈ {n} خولەک",
    goal_casual: "ئاسان",
    goal_regular: "ئاسایی",
    goal_serious: "جددی",
    goal_intense: "چڕ",
    week_days: "د,س,چ,پ,ه,ش,ی"
  },
  TR: {
    path_title: 'Öğrenme Yolu',
    path_sub: 'Ders ders ilerle; Barîn ve Çiyager seninle.',
    unit: 'Ünite',
    lesson: 'Ders',
    start: 'Başla',
    continue: 'Devam',
    practice: 'Tekrar et',
    locked: 'Kilitli',
    new_word: 'Yeni kelime',
    new_letter: 'Yeni harf',
    poster_intro: 'Derslerden önce alfabenin tamamını gör: 31 harf, her harf için bir kelime ve resim.',
    poster_zoom: 'Büyütmek için resme dokun',
    poster_close: 'Kapat',
    poster_start: '1. derse başla',
    done_title: 'Tebrikler!',
    done_sub: 'Dersi bitirdin.',
    mistakes: 'Hata',
    perfect: 'Hatasız!',
    fail_title: 'Kalplerin bitti',
    fail_sub:
      'Yeni kalp gelince tekrar dene ya da bitirdiğin bir dersi tekrar ederek kalp kazan.',
    hearts: 'Kalp',
    next_heart: 'Sonraki kalp',
    words_btn: 'Kelimeler',
    guide_btn: 'Rehber',
    guide_title: 'Ünite rehberi: nasıl çalışır?',
    exit: 'Çık',
    match_done: 'Tüm eşler bulundu!',
    build_hint: 'Parçalara dokunarak kur. Geri almak için üstteki parçaya dokun.',
    order_hint: 'Kelimelere dokunarak cümleyi kur. Geri almak için üstteki kelimeye dokun.',
    no_hearts: 'Kalbin kalmadı. Bitirdiğin bir dersi tekrar edersen +1 kalp kazanırsın.',
    practice_note: 'Tekrar dersleri kalp harcamaz, bitince +1 kalp verir.',
    back_btn: 'Önceki oyun',
    revisit_note: 'Önceki bir oyuna döndün. Burada yanlışlar kalp götürmez ve sayılmaz.',
    unit_done: 'Ünite tamamlandı',
    heart_bonus: '+1 kalp',
    check: 'Kontrol Et',
    correct: 'Harika! Cevabın doğru.',
    wrong_prefix: 'Doğru cevap:',
    your_answer: 'Senin cevabın:',
    type_placeholder: 'Kurmancî yaz',
    type_hats: 'Doğru! Şapkalı harflere dikkat:',
    type_typo: 'Doğru! Küçük bir yazım hatası var:',
    keys_label: 'Kürtçe harfler:',
    keys_space: 'Boşluk',
    keys_back: 'Sil',
    keys_caps: 'Büyük harf',
    lesson_count: 'ders',
    review_lesson: 'Tekrar',
    review_title: 'Kelime tekrarı',
    review_due: 'Bugün {n} kelimenin tekrar zamanı geldi',
    review_start: 'Tekrar et',
    review_none: 'Bugün tekrar yok. Sonraki tekrar: {date}',
    review_learned: 'Öğrendiğin kelimeler: {n}',
    review_hint: 'Yanlış yaptığın kelimeler ertesi gün, bildiklerin birkaç gün sonra yeniden sorulur.',
    review_done: 'Tekrar bitti! Kelimeler zamanı gelince yeniden karşına çıkacak.',
    story_label: 'Diyaloğu oku',
    story_replay: 'Yeniden oynat',
    listen: 'Dinle',
    admin_note: 'Yönetici olarak girdin: tüm üniteler ve dersler sana açık. Ziyaretçiler normal sırayı görür.',
    admin_open: 'Yöneticiye açık',
    goal_title: "Günlük hedef",
    goal_pick: "Günlük hedefini seç",
    goal_hint: "İstediğin zaman değiştirebilirsin.",
    goal_left: "Hedefe {n} XP kaldı",
    goal_done: "Bugünkü hedef tamam!",
    goal_change: "Değiştir",
    goal_minutes: "günde ≈ {n} dk",
    goal_casual: "Rahat",
    goal_regular: "Normal",
    goal_serious: "Ciddi",
    goal_intense: "Yoğun",
    week_days: "Pt,Sa,Ça,Pe,Cu,Ct,Pz"
  },
  EN: {
    path_title: 'Learning Path',
    path_sub: 'Go lesson by lesson; Barîn and Çiyager are with you.',
    unit: 'Unit',
    lesson: 'Lesson',
    start: 'Start',
    continue: 'Continue',
    practice: 'Practice',
    locked: 'Locked',
    new_word: 'New word',
    new_letter: 'New letter',
    poster_intro: 'See the whole alphabet before the lessons: 31 letters, each with a word and a picture.',
    poster_zoom: 'Tap the picture to enlarge it',
    poster_close: 'Close',
    poster_start: 'Start lesson 1',
    done_title: 'Well done!',
    done_sub: 'You finished the lesson.',
    mistakes: 'Mistakes',
    perfect: 'No mistakes!',
    fail_title: 'Out of hearts',
    fail_sub: 'Try again when a heart refills, or practice a finished lesson to earn one.',
    hearts: 'Hearts',
    next_heart: 'Next heart',
    words_btn: 'Words',
    guide_btn: 'Guide',
    guide_title: 'Unit guide: how it works',
    exit: 'Exit',
    match_done: 'All pairs found!',
    build_hint: 'Tap the pieces to build it. Tap a piece above to take it back.',
    order_hint: 'Tap the words to build the sentence. Tap a word above to take it back.',
    no_hearts: 'No hearts left. Practice a finished lesson to earn +1 heart.',
    practice_note: 'Practice lessons cost no hearts and give +1 heart when finished.',
    back_btn: 'Previous exercise',
    revisit_note: 'You went back to an earlier exercise. Mistakes here cost no hearts and do not count.',
    unit_done: 'Unit complete',
    heart_bonus: '+1 heart',
    check: 'Check',
    correct: 'Great! Your answer is correct.',
    wrong_prefix: 'Correct answer:',
    your_answer: 'Your answer:',
    type_placeholder: 'Type in Kurmanji',
    type_hats: 'Correct! Watch the special letters:',
    type_typo: 'Correct! You have a small typo:',
    keys_label: 'Kurmanji letters:',
    keys_space: 'Space',
    keys_back: 'Delete',
    keys_caps: 'Capital letters',
    lesson_count: 'lessons',
    review_lesson: 'Review',
    review_title: 'Word review',
    review_due: '{n} words are ready for review today',
    review_start: 'Review now',
    review_none: 'No review today. Next review: {date}',
    review_learned: 'Words learned: {n}',
    review_hint: 'Words you missed come back the next day; words you know come back a few days later.',
    review_done: 'Review done! Your words will come back when it is time.',
    story_label: 'Read the dialogue',
    story_replay: 'Play again',
    listen: 'Listen',
    admin_note: 'You are signed in as admin: every unit and lesson is open to you. Visitors see the normal order.',
    admin_open: 'Open for admin',
    goal_title: "Daily goal",
    goal_pick: "Choose your daily goal",
    goal_hint: "You can change it any time.",
    goal_left: "{n} XP to go",
    goal_done: "Today's goal is done!",
    goal_change: "Change",
    goal_minutes: "≈ {n} min a day",
    goal_casual: "Casual",
    goal_regular: "Regular",
    goal_serious: "Serious",
    goal_intense: "Intense",
    week_days: "Mo,Tu,We,Th,Fr,Sa,Su"
  },
  DE: {
    path_title: 'Lernpfad',
    path_sub: 'Lektion für Lektion; Barîn und Çiyager sind dabei.',
    unit: 'Einheit',
    lesson: 'Lektion',
    start: 'Start',
    continue: 'Weiter',
    practice: 'Üben',
    locked: 'Gesperrt',
    new_word: 'Neues Wort',
    new_letter: 'Neuer Buchstabe',
    poster_intro: 'Sieh dir vor den Lektionen das ganze Alphabet an: 31 Buchstaben, jeder mit einem Wort und Bild.',
    poster_zoom: 'Zum Vergrößern auf das Bild tippen',
    poster_close: 'Schließen',
    poster_start: 'Lektion 1 starten',
    done_title: 'Super!',
    done_sub: 'Du hast die Lektion geschafft.',
    mistakes: 'Fehler',
    perfect: 'Fehlerfrei!',
    fail_title: 'Keine Herzen mehr',
    fail_sub:
      'Versuch es wieder, wenn ein Herz nachgewachsen ist, oder übe eine fertige Lektion, um eins zu bekommen.',
    hearts: 'Herzen',
    next_heart: 'Nächstes Herz',
    words_btn: 'Wörter',
    guide_btn: 'Leitfaden',
    guide_title: 'Leitfaden der Einheit: so funktioniert es',
    exit: 'Beenden',
    match_done: 'Alle Paare gefunden!',
    build_hint: 'Tippe auf die Teile, um das Wort zu bilden. Tippe oben auf ein Teil, um es zurückzunehmen.',
    order_hint: 'Tippe auf die Wörter, um den Satz zu bilden. Tippe oben auf ein Wort, um es zurückzunehmen.',
    no_hearts: 'Keine Herzen mehr. Übe eine fertige Lektion für +1 Herz.',
    practice_note: 'Übungslektionen kosten keine Herzen und geben am Ende +1 Herz.',
    back_btn: 'Vorherige Übung',
    revisit_note: 'Du bist zu einer früheren Übung zurückgekehrt. Fehler kosten hier keine Herzen und zählen nicht.',
    unit_done: 'Einheit geschafft',
    heart_bonus: '+1 Herz',
    check: 'Prüfen',
    correct: 'Super! Deine Antwort ist richtig.',
    wrong_prefix: 'Richtige Antwort:',
    your_answer: 'Deine Antwort:',
    type_placeholder: 'Auf Kurmandschi schreiben',
    type_hats: 'Richtig! Achte auf die Sonderzeichen:',
    type_typo: 'Richtig! Du hast einen kleinen Tippfehler:',
    keys_label: 'Kurmandschi-Buchstaben:',
    keys_space: 'Leerzeichen',
    keys_back: 'Löschen',
    keys_caps: 'Großbuchstaben',
    lesson_count: 'Lektionen',
    review_lesson: 'Wiederholung',
    review_title: 'Wörter wiederholen',
    review_due: 'Heute sind {n} Wörter zur Wiederholung fällig',
    review_start: 'Jetzt wiederholen',
    review_none: 'Heute keine Wiederholung. Nächste Wiederholung: {date}',
    review_learned: 'Gelernte Wörter: {n}',
    review_hint: 'Falsch beantwortete Wörter kommen am nächsten Tag wieder, bekannte Wörter nach ein paar Tagen.',
    review_done: 'Wiederholung geschafft! Deine Wörter kommen wieder, wenn es Zeit ist.',
    story_label: 'Lies den Dialog',
    story_replay: 'Noch einmal abspielen',
    listen: 'Anhören',
    admin_note: 'Du bist als Admin angemeldet: Alle Einheiten und Lektionen sind für dich offen. Besucher sehen die normale Reihenfolge.',
    admin_open: 'Für Admin offen',
    goal_title: "Tagesziel",
    goal_pick: "Wähle dein Tagesziel",
    goal_hint: "Du kannst es jederzeit ändern.",
    goal_left: "Noch {n} XP bis zum Ziel",
    goal_done: "Tagesziel geschafft!",
    goal_change: "Ändern",
    goal_minutes: "≈ {n} Min. am Tag",
    goal_casual: "Locker",
    goal_regular: "Normal",
    goal_serious: "Ernsthaft",
    goal_intense: "Intensiv",
    week_days: "Mo,Di,Mi,Do,Fr,Sa,So"
  },
  FR: {
    path_title: 'Parcours',
    path_sub: 'Leçon après leçon ; Barîn et Çiyager t’accompagnent.',
    unit: 'Unité',
    lesson: 'Leçon',
    start: 'Commencer',
    continue: 'Continuer',
    practice: 'Réviser',
    locked: 'Verrouillé',
    new_word: 'Nouveau mot',
    new_letter: 'Nouvelle lettre',
    poster_intro: 'Découvre tout l’alphabet avant les leçons : 31 lettres, chacune avec un mot et une image.',
    poster_zoom: 'Touche l’image pour l’agrandir',
    poster_close: 'Fermer',
    poster_start: 'Commencer la leçon 1',
    done_title: 'Bravo !',
    done_sub: 'Tu as terminé la leçon.',
    mistakes: 'Erreurs',
    perfect: 'Sans faute !',
    fail_title: 'Plus de cœurs',
    fail_sub:
      'Réessaie quand un cœur revient, ou révise une leçon terminée pour en gagner un.',
    hearts: 'Cœurs',
    next_heart: 'Prochain cœur',
    words_btn: 'Mots',
    guide_btn: 'Guide',
    guide_title: 'Guide de l’unité : comment ça marche',
    exit: 'Quitter',
    match_done: 'Toutes les paires sont trouvées !',
    build_hint: 'Touche les morceaux pour former le mot. Touche un morceau en haut pour le retirer.',
    order_hint: 'Touche les mots pour former la phrase. Touche un mot en haut pour le retirer.',
    no_hearts: 'Plus de cœurs. Révise une leçon terminée pour gagner +1 cœur.',
    practice_note: 'Les révisions ne coûtent pas de cœur et donnent +1 cœur à la fin.',
    back_btn: 'Exercice précédent',
    revisit_note: 'Tu es revenu à un exercice précédent. Ici, les erreurs ne coûtent pas de cœur et ne comptent pas.',
    unit_done: 'Unité terminée',
    heart_bonus: '+1 cœur',
    check: 'Vérifier',
    correct: 'Bravo ! Ta réponse est correcte.',
    wrong_prefix: 'Bonne réponse :',
    your_answer: 'Ta réponse :',
    type_placeholder: 'Écris en kurmandji',
    type_hats: 'Correct ! Attention aux lettres spéciales :',
    type_typo: 'Correct ! Il y a une petite faute de frappe :',
    keys_label: 'Lettres kurmandjies :',
    keys_space: 'Espace',
    keys_back: 'Effacer',
    keys_caps: 'Majuscules',
    lesson_count: 'leçons',
    review_lesson: 'Révision',
    review_title: 'Révision des mots',
    review_due: '{n} mots sont à réviser aujourd’hui',
    review_start: 'Réviser',
    review_none: 'Pas de révision aujourd’hui. Prochaine révision : {date}',
    review_learned: 'Mots appris : {n}',
    review_hint: 'Les mots ratés reviennent le lendemain, les mots connus quelques jours plus tard.',
    review_done: 'Révision terminée ! Tes mots reviendront au bon moment.',
    story_label: 'Lis le dialogue',
    story_replay: 'Rejouer',
    listen: 'Écouter',
    admin_note: 'Tu es connecté en tant qu’admin : toutes les unités et leçons te sont ouvertes. Les visiteurs voient l’ordre normal.',
    admin_open: 'Ouvert pour l’admin',
    goal_title: "Objectif du jour",
    goal_pick: "Choisis ton objectif du jour",
    goal_hint: "Tu peux le changer à tout moment.",
    goal_left: "Encore {n} XP",
    goal_done: "Objectif du jour atteint !",
    goal_change: "Modifier",
    goal_minutes: "≈ {n} min par jour",
    goal_casual: "Détente",
    goal_regular: "Régulier",
    goal_serious: "Sérieux",
    goal_intense: "Intense",
    week_days: "Lu,Ma,Me,Je,Ve,Sa,Di"
  },
  IT: {
    path_title: 'Percorso',
    path_sub: 'Lezione dopo lezione; Barîn e Çiyager sono con te.',
    unit: 'Unità',
    lesson: 'Lezione',
    start: 'Inizia',
    continue: 'Continua',
    practice: 'Ripassa',
    locked: 'Bloccata',
    new_word: 'Parola nuova',
    new_letter: 'Nuova lettera',
    poster_intro: 'Guarda tutto l’alfabeto prima delle lezioni: 31 lettere, ognuna con una parola e un’immagine.',
    poster_zoom: 'Tocca l’immagine per ingrandirla',
    poster_close: 'Chiudi',
    poster_start: 'Inizia la lezione 1',
    done_title: 'Bravo!',
    done_sub: 'Hai finito la lezione.',
    mistakes: 'Errori',
    perfect: 'Nessun errore!',
    fail_title: 'Cuori finiti',
    fail_sub:
      'Riprova quando torna un cuore, oppure ripassa una lezione finita per guadagnarne uno.',
    hearts: 'Cuori',
    next_heart: 'Prossimo cuore',
    words_btn: 'Parole',
    guide_btn: 'Guida',
    guide_title: 'Guida dell’unità: come funziona',
    exit: 'Esci',
    match_done: 'Tutte le coppie trovate!',
    build_hint: 'Tocca i pezzi per comporre la parola. Tocca un pezzo in alto per toglierlo.',
    order_hint: 'Tocca le parole per comporre la frase. Tocca una parola in alto per toglierla.',
    no_hearts: 'Niente cuori. Ripassa una lezione finita per avere +1 cuore.',
    practice_note: 'I ripassi non costano cuori e danno +1 cuore alla fine.',
    back_btn: 'Esercizio precedente',
    revisit_note: 'Sei tornato a un esercizio precedente. Qui gli errori non costano cuori e non contano.',
    unit_done: 'Unità completata',
    heart_bonus: '+1 cuore',
    check: 'Controlla',
    correct: 'Ottimo! La tua risposta è giusta.',
    wrong_prefix: 'Risposta giusta:',
    your_answer: 'La tua risposta:',
    type_placeholder: 'Scrivi in curmangi',
    type_hats: 'Giusto! Attenzione alle lettere speciali:',
    type_typo: 'Giusto! C’è un piccolo errore di battitura:',
    keys_label: 'Lettere curmangi:',
    keys_space: 'Spazio',
    keys_back: 'Cancella',
    keys_caps: 'Maiuscole',
    lesson_count: 'lezioni',
    review_lesson: 'Ripasso',
    review_title: 'Ripasso parole',
    review_due: 'Oggi ci sono {n} parole da ripassare',
    review_start: 'Ripassa',
    review_none: 'Nessun ripasso oggi. Prossimo ripasso: {date}',
    review_learned: 'Parole imparate: {n}',
    review_hint: 'Le parole sbagliate tornano il giorno dopo, quelle che sai dopo qualche giorno.',
    review_done: 'Ripasso finito! Le tue parole torneranno al momento giusto.',
    story_label: 'Leggi il dialogo',
    story_replay: 'Riproduci di nuovo',
    listen: 'Ascolta',
    admin_note: 'Hai effettuato l’accesso come amministratore: tutte le unità e le lezioni sono aperte per te. I visitatori vedono l’ordine normale.',
    admin_open: 'Aperto per l’admin',
    goal_title: "Obiettivo giornaliero",
    goal_pick: "Scegli il tuo obiettivo giornaliero",
    goal_hint: "Puoi cambiarlo quando vuoi.",
    goal_left: "Mancano {n} XP",
    goal_done: "Obiettivo di oggi raggiunto!",
    goal_change: "Cambia",
    goal_minutes: "≈ {n} min al giorno",
    goal_casual: "Rilassato",
    goal_regular: "Normale",
    goal_serious: "Serio",
    goal_intense: "Intenso",
    week_days: "Lu,Ma,Me,Gi,Ve,Sa,Do"
  },
  AR: {
    path_title: 'مسار التعلّم',
    path_sub: 'تقدّم درسًا بعد درس؛ بارين وچياگر معك.',
    unit: 'الوحدة',
    lesson: 'الدرس',
    start: 'ابدأ',
    continue: 'متابعة',
    practice: 'مراجعة',
    locked: 'مقفل',
    new_word: 'كلمة جديدة',
    new_letter: 'حرف جديد',
    poster_intro: 'شاهد الأبجدية كاملة قبل الدروس: 31 حرفاً، لكل حرف كلمة وصورة.',
    poster_zoom: 'انقر على الصورة لتكبيرها',
    poster_close: 'إغلاق',
    poster_start: 'ابدأ الدرس 1',
    done_title: 'أحسنت!',
    done_sub: 'أنهيت الدرس.',
    mistakes: 'الأخطاء',
    perfect: 'بلا أخطاء!',
    fail_title: 'نفدت القلوب',
    fail_sub: 'حاول مجددًا عندما يعود قلب، أو راجع درسًا منتهيًا لتربح قلبًا.',
    hearts: 'القلوب',
    next_heart: 'القلب التالي',
    words_btn: 'الكلمات',
    guide_btn: 'الدليل',
    guide_title: 'دليل الوحدة: كيف يعمل؟',
    exit: 'خروج',
    match_done: 'وجدت كل الأزواج!',
    build_hint: 'اضغط على القطع لتكوين الكلمة. اضغط على قطعة في الأعلى لإرجاعها.',
    order_hint: 'اضغط على الكلمات لتكوين الجملة. اضغط على كلمة في الأعلى لإرجاعها.',
    no_hearts: 'لم يبق لديك قلوب. راجع درسًا منتهيًا لتحصل على +1 قلب.',
    practice_note: 'دروس المراجعة لا تستهلك قلوبًا وتمنح +1 قلب عند انتهائها.',
    back_btn: 'التمرين السابق',
    revisit_note: 'عدتَ إلى تمرين سابق. الأخطاء هنا لا تستهلك قلوبًا ولا تُحتسب.',
    unit_done: 'اكتملت الوحدة',
    heart_bonus: '+1 قلب',
    check: 'تحقّق',
    correct: 'رائع! إجابتك صحيحة.',
    wrong_prefix: 'الإجابة الصحيحة:',
    your_answer: 'إجابتك:',
    type_placeholder: 'اكتب بالكرمانجية',
    type_hats: 'صحيح! انتبه إلى الأحرف الخاصة:',
    type_typo: 'صحيح! هناك خطأ إملائي صغير:',
    keys_label: 'الحروف الكرمانجية:',
    keys_space: 'مسافة',
    keys_back: 'حذف',
    keys_caps: 'أحرف كبيرة',
    lesson_count: 'دروس',
    review_lesson: 'مراجعة',
    review_title: 'مراجعة الكلمات',
    review_due: 'اليوم {n} كلمات جاهزة للمراجعة',
    review_start: 'راجع الآن',
    review_none: 'لا مراجعة اليوم. المراجعة القادمة: {date}',
    review_learned: 'الكلمات التي تعلّمتها: {n}',
    review_hint: 'الكلمات التي أخطأت فيها تعود في اليوم التالي، والكلمات التي تعرفها تعود بعد بضعة أيام.',
    review_done: 'انتهت المراجعة! ستعود كلماتك في وقتها.',
    story_label: 'اقرأ الحوار',
    story_replay: 'أعد العرض',
    listen: 'استمع',
    admin_note: 'دخلت بصفتك مشرفًا: كل الوحدات والدروس مفتوحة لك. يرى الزوار الترتيب العادي.',
    admin_open: 'مفتوح للمشرف',
    goal_title: "الهدف اليومي",
    goal_pick: "اختر هدفك اليومي",
    goal_hint: "يمكنك تغييره في أي وقت.",
    goal_left: "بقي {n} XP",
    goal_done: "تحقق هدف اليوم!",
    goal_change: "تغيير",
    goal_minutes: "≈ {n} دقيقة يوميًا",
    goal_casual: "خفيف",
    goal_regular: "عادي",
    goal_serious: "جاد",
    goal_intense: "مكثف",
    week_days: "ن,ث,ر,خ,ج,س,ح"
  },
  FA: {
    path_title: 'مسیر یادگیری',
    path_sub: 'درس به درس پیش برو؛ بارین و چیاگر همراه تو هستند.',
    unit: 'واحد',
    lesson: 'درس',
    start: 'شروع',
    continue: 'ادامه',
    practice: 'مرور',
    locked: 'قفل',
    new_word: 'واژه نو',
    new_letter: 'حرف جدید',
    poster_intro: 'پیش از درس‌ها کل الفبا را ببین: ۳۱ حرف، برای هر حرف یک واژه و یک تصویر.',
    poster_zoom: 'برای بزرگ‌کردن روی تصویر بزنید',
    poster_close: 'بستن',
    poster_start: 'شروع درس ۱',
    done_title: 'آفرین!',
    done_sub: 'درس را تمام کردی.',
    mistakes: 'اشتباه‌ها',
    perfect: 'بدون اشتباه!',
    fail_title: 'قلب‌ها تمام شد',
    fail_sub:
      'وقتی قلب تازه آمد دوباره امتحان کن، یا یک درس تمام‌شده را مرور کن تا قلب بگیری.',
    hearts: 'قلب',
    next_heart: 'قلب بعدی',
    words_btn: 'واژه‌ها',
    guide_btn: 'راهنما',
    guide_title: 'راهنمای واحد: چطور کار می‌کند؟',
    exit: 'خروج',
    match_done: 'همه جفت‌ها پیدا شد!',
    build_hint: 'روی تکه‌ها بزن تا واژه را بسازی. برای برگرداندن، روی تکه بالا بزن.',
    order_hint: 'روی واژه‌ها بزن تا جمله را بسازی. برای برگرداندن، روی واژهٔ بالا بزن.',
    no_hearts: 'قلبی نمانده. یک درس تمام‌شده را مرور کن تا +1 قلب بگیری.',
    practice_note: 'درس‌های مرور قلب مصرف نمی‌کنند و در پایان +1 قلب می‌دهند.',
    back_btn: 'تمرین قبلی',
    revisit_note: 'به یک تمرین قبلی برگشتی. اشتباه‌ها اینجا قلب مصرف نمی‌کنند و حساب نمی‌شوند.',
    unit_done: 'واحد تمام شد',
    heart_bonus: '+1 قلب',
    check: 'بررسی',
    correct: 'عالی! پاسخت درست است.',
    wrong_prefix: 'پاسخ درست:',
    your_answer: 'پاسخ تو:',
    type_placeholder: 'به کرمانجی بنویس',
    type_hats: 'درست است! به حروف ویژه دقت کن:',
    type_typo: 'درست است! یک غلط تایپی کوچک داری:',
    keys_label: 'حروف کرمانجی:',
    keys_space: 'فاصله',
    keys_back: 'پاک کردن',
    keys_caps: 'حروف بزرگ',
    lesson_count: 'درس',
    review_lesson: 'مرور',
    review_title: 'مرور واژه‌ها',
    review_due: 'امروز {n} واژه آماده مرور است',
    review_start: 'مرور کن',
    review_none: 'امروز مروری نیست. مرور بعدی: {date}',
    review_learned: 'واژه‌هایی که یاد گرفته‌ای: {n}',
    review_hint: 'واژه‌هایی که اشتباه زدی روز بعد و واژه‌هایی که بلدی چند روز بعد دوباره پرسیده می‌شوند.',
    review_done: 'مرور تمام شد! واژه‌هایت به‌موقع برمی‌گردند.',
    story_label: 'گفت‌وگو را بخوان',
    story_replay: 'دوباره پخش کن',
    listen: 'گوش کن',
    admin_note: 'به‌عنوان مدیر وارد شده‌ای: همهٔ واحدها و درس‌ها برایت باز است. بازدیدکنندگان ترتیب عادی را می‌بینند.',
    admin_open: 'برای مدیر باز است',
    goal_title: "هدف روزانه",
    goal_pick: "هدف روزانه‌ات را انتخاب کن",
    goal_hint: "هر وقت خواستی می‌توانی آن را تغییر دهی.",
    goal_left: "{n} XP مانده",
    goal_done: "هدف امروز انجام شد!",
    goal_change: "تغییر",
    goal_minutes: "روزانه ≈ {n} دقیقه",
    goal_casual: "آسان",
    goal_regular: "معمولی",
    goal_serious: "جدی",
    goal_intense: "فشرده",
    week_days: "د,س,چ,پ,ج,ش,ی"
  }
};

// Şablonên pirsan. {w} = peyva Kurmancî, {m} = wateya wê, {name} = navê karakterê.
const PROMPTS = {
  KU: {
    q_meaning: '“{w}” çi ye?',
    q_say: '“{m}” kîjan e?',
    q_picture: 'Di vê demê de tu çi dibêjî?',
    q_build: '“{m}” ji perçeyan ava bike.',
    q_match: 'Cotan bibîne.',
    q_image: 'Ev çi ye?',
    q_letter: 'Kîjan tîp kêm e?',
    q_build_image: 'Navê vê wêneyê ava bike.',
    q_match_image: 'Peyvan û wêneyan li hev bîne.',
    d_reply: '{name} çi bersiv dide?',
    d_first: '{name} pêşî çi dibêje?',
    d_bedtime: '{name} berî razanê çi dibêje?',
    q_fill: 'Hevokê temam bike.',
    q_order: 'Hevokê ji peyvan rêz bike.',
    q_type_word: '“{m}” bi Kurmancî binivîse.',
    q_type_image: 'Navê vê wêneyê binivîse.',
    q_type_blank: 'Peyva kêm binivîse.',
    q_type_sentence: 'Vê hevokê bi Kurmancî binivîse.',
    q_who: 'Ev kî ye?',
    q_count: 'Çend hene?',
    q_hair_color: 'Porê wê çi rengî ye?',
    q_tall_short: 'Bejna wê dirêj e yan kurt e?',
    q_says: '{name} çi dibêje?',
    q_job: 'Ew çi karî dike?'
  },
  ZZA: {
    q_meaning: '“{w}” yanî çi?',
    q_say: '“{m}” bi Kurmanckî senî vajîyeno?',
    q_picture: 'Na saete de to çi vana?',
    q_build: '“{m}” parçeyan ra virazî.',
    q_match: 'Cutan bivîne.',
    q_image: 'No çi yo?',
    q_letter: 'Kamcîn herf kêm a?',
    q_build_image: 'Nameyê na resimî virazî.',
    q_match_image: 'Çekuyan û resiman pêser bîyare.',
    d_reply: '{name} çi cewab dano?',
    d_first: '{name} verê çi vano?',
    d_bedtime: '{name} verê rakewtişî çi vano?',
    q_fill: 'Cumle temam bike.',
    q_order: 'Cumle çekuyan ra rêz bike.',
    q_type_word: '“{m}” bi Kurmancî binuse.',
    q_type_image: 'Nameyê na resimî binuse.',
    q_type_blank: 'Çekuya kêmi binuse.',
    q_type_sentence: 'Na cumle bi Kurmancî binuse.',
    q_who: 'No kam o?',
    q_count: 'Çend tene estê?',
    q_hair_color: 'Porê aye çi reng o?',
    q_tall_short: 'Bejna aye derg a yan kilm a?',
    q_says: '{name} çi vano?',
    q_job: 'O çi kar keno?'
  },
  CKB: {
    q_meaning: '«{w}» واتای چییە؟',
    q_say: '«{m}» بە کرمانجی چۆن دەڵێیت؟',
    q_picture: 'لەم کاتەدا چی دەڵێیت؟',
    q_build: '«{m}» لە پارچەکان دروست بکە.',
    q_match: 'جووتەکان بدۆزەرەوە.',
    q_image: 'ئەمە چییە؟',
    q_letter: 'کام پیت کەمە؟',
    q_build_image: 'ناوی ئەم وێنەیە دروست بکە.',
    q_match_image: 'وشەکان بە وێنەکان ببەستەوە.',
    d_reply: '{name} چی وەڵام دەداتەوە؟',
    d_first: '{name} یەکەمجار چی دەڵێت؟',
    d_bedtime: '{name} پێش خەوتن چی دەڵێت؟',
    q_fill: 'ڕستەکە تەواو بکە.',
    q_order: 'ڕستەکە بە کوردیی کورمانجی لە وشەکان دروست بکە.',
    q_type_word: '«{m}» بە کوردیی کورمانجی بنووسە.',
    q_type_image: 'ناوی ئەم وێنەیە بە کورمانجی بنووسە.',
    q_type_blank: 'وشە ونبووەکە بنووسە.',
    q_type_sentence: 'ئەم ڕستەیە بە کوردیی کورمانجی بنووسە.',
    q_who: 'ئەمە کێیە؟',
    q_count: 'چەند دانە هەیە؟',
    q_hair_color: 'قژی چ ڕەنگێکە؟',
    q_tall_short: 'بەژنی درێژە یان کورتە؟',
    q_says: '{name} چی دەڵێت؟',
    q_job: 'ئەو چ کارێک دەکات؟'
  },
  TR: {
    q_meaning: '“{w}” ne demek?',
    q_say: '“{m}” Kurmancî nasıl söylenir?',
    q_picture: 'Bu saatte ne dersin?',
    q_build: '“{m}” kelimesini parçalardan kur.',
    q_match: 'Eşleri bul.',
    q_image: 'Bu ne?',
    q_letter: 'Hangi harf eksik?',
    q_build_image: 'Resmin adını parçalardan kur.',
    q_match_image: 'Kelimeleri resimlerle eşleştir.',
    d_reply: '{name} ne cevap verir?',
    d_first: '{name} ilk ne der?',
    d_bedtime: '{name} yatmadan önce ne der?',
    q_fill: 'Cümleyi tamamla.',
    q_order: 'Cümleyi Kurmancî olarak kelimelerden kur.',
    q_type_word: '“{m}” Kurmancî olarak yaz.',
    q_type_image: 'Bu resmin adını Kurmancî yaz.',
    q_type_blank: 'Eksik kelimeyi yaz.',
    q_type_sentence: 'Bu cümleyi Kurmancî yaz.',
    q_who: 'Bu kim?',
    q_count: 'Kaç tane var?',
    q_hair_color: 'Saçı ne renk?',
    q_tall_short: 'Boyu uzun mu, kısa mı?',
    q_says: '{name} ne diyor?',
    q_job: 'Ne iş yapıyor?'
  },
  EN: {
    q_meaning: 'What does “{w}” mean?',
    q_say: 'How do you say “{m}” in Kurmanji?',
    q_picture: 'What do you say at this time?',
    q_build: 'Build “{m}” from the pieces.',
    q_match: 'Find the pairs.',
    q_image: 'What is this?',
    q_letter: 'Which letter is missing?',
    q_build_image: 'Build the name of this picture.',
    q_match_image: 'Match the words to the pictures.',
    d_reply: 'What does {name} answer?',
    d_first: 'What does {name} say first?',
    d_bedtime: 'What does {name} say before bed?',
    q_fill: 'Complete the sentence.',
    q_order: 'Build the sentence in Kurmanji.',
    q_type_word: 'Write “{m}” in Kurmanji.',
    q_type_image: 'Write the name of this picture.',
    q_type_blank: 'Type the missing word.',
    q_type_sentence: 'Write this sentence in Kurmanji.',
    q_who: 'Who is this?',
    q_count: 'How many are there?',
    q_hair_color: 'What colour is her hair?',
    q_tall_short: 'Is she tall or short?',
    q_says: 'What is {name} saying?',
    q_job: 'What is his job?'
  },
  DE: {
    q_meaning: 'Was bedeutet „{w}“?',
    q_say: 'Wie sagt man „{m}“ auf Kurmandschi?',
    q_picture: 'Was sagst du um diese Uhrzeit?',
    q_build: 'Bilde „{m}“ aus den Teilen.',
    q_match: 'Finde die Paare.',
    q_image: 'Was ist das?',
    q_letter: 'Welcher Buchstabe fehlt?',
    q_build_image: 'Bilde den Namen dieses Bildes.',
    q_match_image: 'Ordne die Wörter den Bildern zu.',
    d_reply: 'Was antwortet {name}?',
    d_first: 'Was sagt {name} zuerst?',
    d_bedtime: 'Was sagt {name} vor dem Schlafengehen?',
    q_fill: 'Vervollständige den Satz.',
    q_order: 'Bilde den Satz auf Kurmandschi.',
    q_type_word: 'Schreibe „{m}“ auf Kurmandschi.',
    q_type_image: 'Schreibe den Namen dieses Bildes.',
    q_type_blank: 'Schreibe das fehlende Wort.',
    q_type_sentence: 'Schreibe diesen Satz auf Kurmandschi.',
    q_who: 'Wer ist das?',
    q_count: 'Wie viele sind es?',
    q_hair_color: 'Welche Farbe hat ihr Haar?',
    q_tall_short: 'Ist sie groß oder klein?',
    q_says: 'Was sagt {name}?',
    q_job: 'Was ist er von Beruf?'
  },
  FR: {
    q_meaning: 'Que veut dire « {w} » ?',
    q_say: 'Comment dit-on « {m} » en kurmandji ?',
    q_picture: 'Que dis-tu à cette heure-ci ?',
    q_build: 'Forme « {m} » avec les morceaux.',
    q_match: 'Trouve les paires.',
    q_image: 'Qu’est-ce que c’est ?',
    q_letter: 'Quelle lettre manque ?',
    q_build_image: 'Forme le nom de cette image.',
    q_match_image: 'Associe les mots aux images.',
    d_reply: 'Que répond {name} ?',
    d_first: 'Que dit {name} en premier ?',
    d_bedtime: 'Que dit {name} avant d’aller dormir ?',
    q_fill: 'Complète la phrase.',
    q_order: 'Forme la phrase en kurmandji.',
    q_type_word: 'Écris « {m} » en kurmandji.',
    q_type_image: 'Écris le nom de cette image.',
    q_type_blank: 'Écris le mot manquant.',
    q_type_sentence: 'Écris cette phrase en kurmandji.',
    q_who: 'Qui est-ce ?',
    q_count: 'Il y en a combien ?',
    q_hair_color: 'De quelle couleur sont ses cheveux ?',
    q_tall_short: 'Est-elle grande ou petite ?',
    q_says: 'Que dit {name} ?',
    q_job: 'Quel est son métier ?'
  },
  IT: {
    q_meaning: 'Che cosa significa «{w}»?',
    q_say: 'Come si dice «{m}» in curdo kurmanji?',
    q_picture: 'Che cosa dici a quest’ora?',
    q_build: 'Componi «{m}» con i pezzi.',
    q_match: 'Trova le coppie.',
    q_image: 'Che cos’è?',
    q_letter: 'Quale lettera manca?',
    q_build_image: 'Componi il nome di questa immagine.',
    q_match_image: 'Abbina le parole alle immagini.',
    d_reply: 'Che cosa risponde {name}?',
    d_first: 'Che cosa dice {name} per primo?',
    d_bedtime: 'Che cosa dice {name} prima di dormire?',
    q_fill: 'Completa la frase.',
    q_order: 'Componi la frase in curmangi.',
    q_type_word: 'Scrivi «{m}» in curmangi.',
    q_type_image: 'Scrivi il nome di questa immagine.',
    q_type_blank: 'Scrivi la parola mancante.',
    q_type_sentence: 'Scrivi questa frase in curmangi.',
    q_who: 'Chi è?',
    q_count: 'Quanti sono?',
    q_hair_color: 'Di che colore sono i suoi capelli?',
    q_tall_short: 'È alta o bassa?',
    q_says: 'Che cosa dice {name}?',
    q_job: 'Che lavoro fa?'
  },
  AR: {
    q_meaning: 'ما معنى «{w}»؟',
    q_say: 'كيف تقول «{m}» بالكرمانجية؟',
    q_picture: 'ماذا تقول في هذا الوقت؟',
    q_build: 'كوّن «{m}» من القطع.',
    q_match: 'اعثر على الأزواج.',
    q_image: 'ما هذا؟',
    q_letter: 'أي حرف ناقص؟',
    q_build_image: 'كوّن اسم هذه الصورة.',
    q_match_image: 'طابق الكلمات مع الصور.',
    d_reply: 'ما ردّ {name}؟',
    d_first: 'ما أول تحية من {name}؟',
    d_bedtime: 'ما تحية {name} قبل النوم؟',
    q_fill: 'أكمل الجملة.',
    q_order: 'كوّن الجملة بالكرمانجية.',
    q_type_word: 'اكتب «{m}» بالكرمانجية.',
    q_type_image: 'اكتب اسم هذه الصورة بالكرمانجية.',
    q_type_blank: 'اكتب الكلمة الناقصة.',
    q_type_sentence: 'اكتب هذه الجملة بالكرمانجية.',
    q_who: 'من هذا؟',
    q_count: 'كم عددها؟',
    q_hair_color: 'ما لون شعرها؟',
    q_tall_short: 'هل هي طويلة أم قصيرة؟',
    q_says: 'ماذا تقول {name}؟',
    q_job: 'ما عمله؟'
  },
  FA: {
    q_meaning: '«{w}» یعنی چه؟',
    q_say: '«{m}» را به کرمانجی چگونه می‌گویند؟',
    q_picture: 'در این ساعت چه می‌گویی؟',
    q_build: '«{m}» را با تکه‌ها بساز.',
    q_match: 'جفت‌ها را پیدا کن.',
    q_image: 'این چیست؟',
    q_letter: 'کدام حرف جا افتاده است؟',
    q_build_image: 'نام این تصویر را بساز.',
    q_match_image: 'واژه‌ها را با تصویرها جفت کن.',
    d_reply: '{name} چه جواب می‌دهد؟',
    d_first: '{name} اول چه می‌گوید؟',
    d_bedtime: '{name} پیش از خواب چه می‌گوید؟',
    q_fill: 'جمله را کامل کن.',
    q_order: 'جمله را به کرمانجی بساز.',
    q_type_word: '«{m}» را به کرمانجی بنویس.',
    q_type_image: 'نام این تصویر را به کرمانجی بنویس.',
    q_type_blank: 'واژهٔ جاافتاده را بنویس.',
    q_type_sentence: 'این جمله را به کرمانجی بنویس.',
    q_who: 'این کیست؟',
    q_count: 'چند تا هست؟',
    q_hair_color: 'موهایش چه رنگی است؟',
    q_tall_short: 'قدش بلند است یا کوتاه؟',
    q_says: '{name} چه می‌گوید؟',
    q_job: 'شغلش چیست؟'
  }
};

// Navên karakteran li gorî ziman (navên Latînî di nivîsa Erebî de).
const NAMES = {
  KU: { ogretmen: 'Mamoste', nine: 'Dapîr', dayik: 'Dayik', firoskar: 'Firoşkar', zerya: 'Zerya', bapir: 'Bapîr', bav: 'Bav', welat: 'Welat', mazlum: 'Mazlûm', xal: 'Xal Hogir', xalti: 'Xaltî Avesta', dikandar: 'Dikandar', hemu: 'Hemû', herdu: 'Barîn û Çiyager', mamostekurs: 'Mamoste' },
  ZZA: { ogretmen: 'Mamoste', nine: 'Dapîre', dayik: 'Maye', firoskar: 'Rotox', bapir: 'Bapîr', bav: 'Pî', xal: 'Xal Hogir', xalti: 'Xaltî Avesta', dikandar: 'Dikandar', hemu: 'Pêro', herdu: 'Barîn û Çiyager', mamostekurs: 'Mamoste' },
  CKB: { barin: 'بارین', ciyager: 'چیاگەر', ogretmen: 'مامۆستا', nine: 'داپیرە', roza: 'ڕۆزا', rojin: 'ڕۆژین', delal: 'دەلال', dayik: 'دایک', firoskar: 'فرۆشیار', zerya: 'زەریا', bapir: 'باپیرە', bav: 'باوک', welat: 'وەڵات', mazlum: 'مەزلووم', xal: 'خاڵە هۆگر', xalti: 'پووری ئاڤێستا', dikandar: 'دوکاندار', hemu: 'هەمووان', herdu: 'بارین و چیاگەر', mamostekurs: 'مامۆستا' },
  TR: { ogretmen: 'Öğretmen', nine: 'Nine', dayik: 'Anne', firoskar: 'Satıcı', bapir: 'Dede', bav: 'Baba', xal: 'Hogir Dayı', xalti: 'Avesta Teyze', dikandar: 'Dükkâncı', hemu: 'Herkes', herdu: 'Barîn ve Çiyager', mamostekurs: 'Öğretmen' },
  EN: { ogretmen: 'Teacher', nine: 'Grandma', dayik: 'Mom', firoskar: 'Seller', bapir: 'Grandpa', bav: 'Dad', xal: 'Uncle Hogir', xalti: 'Aunt Avesta', dikandar: 'Shopkeeper', hemu: 'Everyone', herdu: 'Barîn and Çiyager', mamostekurs: 'Teacher' },
  DE: { ogretmen: 'Lehrerin', nine: 'Oma', dayik: 'Mama', firoskar: 'Verkäufer', bapir: 'Opa', bav: 'Papa', xal: 'Onkel Hogir', xalti: 'Tante Avesta', dikandar: 'Ladenbesitzer', hemu: 'Alle', herdu: 'Barîn und Çiyager', mamostekurs: 'Lehrkraft' },
  FR: { ogretmen: 'Professeure', nine: 'Mamie', dayik: 'Maman', firoskar: 'Vendeur', bapir: 'Papi', bav: 'Papa', xal: 'Oncle Hogir', xalti: 'Tante Avesta', dikandar: 'Commerçant', hemu: 'Tous', herdu: 'Barîn et Çiyager', mamostekurs: 'Professeur' },
  IT: { ogretmen: 'Insegnante', nine: 'Nonna', dayik: 'Mamma', firoskar: 'Venditore', bapir: 'Nonno', bav: 'Papà', xal: 'Zio Hogir', xalti: 'Zia Avesta', dikandar: 'Negoziante', hemu: 'Tutti', herdu: 'Barîn e Çiyager', mamostekurs: 'Insegnante' },
  AR: { barin: 'بارين', ciyager: 'چياگر', ogretmen: 'المعلمة', nine: 'الجدة', roza: 'روزا', rojin: 'روجين', delal: 'دلال', dayik: 'الأم', firoskar: 'البائع', zerya: 'زريا', bapir: 'الجد', bav: 'الأب', welat: 'ولات', mazlum: 'مزلوم', xal: 'الخال هوگر', xalti: 'الخالة أفستا', dikandar: 'صاحب المتجر', hemu: 'الجميع', herdu: 'بارين وچياگر', mamostekurs: 'ماموستا' },
  FA: { barin: 'بارین', ciyager: 'چیاگر', ogretmen: 'معلم', nine: 'مادربزرگ', roza: 'روزا', rojin: 'روژین', delal: 'دلال', dayik: 'مادر', firoskar: 'فروشنده', zerya: 'زریا', bapir: 'پدربزرگ', bav: 'پدر', welat: 'ولات', mazlum: 'مزلوم', xal: 'دایی هوگر', xalti: 'خاله اوستا', dikandar: 'مغازه‌دار', hemu: 'همه', herdu: 'بارین و چیاگر', mamostekurs: 'معلم' }
};

const DEFAULT_NAMES = {
  barin: 'Barîn',
  ciyager: 'Çiyager',
  roza: 'Roza',
  rojin: 'Rojîn',
  delal: 'Delal',
  zerya: 'Zerya',
  welat: 'Welat',
  mazlum: 'Mazlûm'
};

const fill = (tpl, vars) =>
  String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));

// Şablona pirsê ya hevpar (bi guhertinên rêveber), ji bo lîstikên Qadê (Pêşbirk).
export function learnPrompt(lang, tpl, vars = {}) {
  const P = withOverrides(PROMPTS[lang] || PROMPTS.EN, lang, 'learn.prompt.');
  return fill(P[tpl] || PROMPTS.EN[tpl] || '', vars);
}

export function getLearnTexts(lang, ui = {}) {
  const base = withOverrides(UI[lang] || UI.EN, lang, 'learn.');
  return {
    ...base,
    check: getOverride(lang, 'learn.check') || ui.learn_check_btn || base.check,
    correct: getOverride(lang, 'learn.correct') || ui.learn_correct_msg || base.correct,
    wrong_prefix: getOverride(lang, 'learn.wrong_prefix') || ui.learn_wrong_prefix || base.wrong_prefix
  };
}

export function characterName(who, lang) {
  const own = getOverride(lang, `learn.name.${who}`);
  if (own) return own;
  const map = NAMES[lang] || NAMES.EN;
  return map[who] || DEFAULT_NAMES[who] || NAMES.EN[who] || who;
}

// Nivîsa yekîneyê ji bo zimanekî; tiştê kêm ji EN tê.
function unitText(unit, lang) {
  const en = (unit.text && unit.text.EN) || {};
  const cur = (unit.text && unit.text[lang]) || {};
  const pre = `unit.${unit.id}.`;
  const noMeaning = (unit.noMeaningLangs || []).includes(lang);
  const merge = (key) =>
    withOverrides(
      key === 'meanings' && noMeaning
        ? { ...(cur[key] || {}) }
        : { ...(en[key] || {}), ...(cur[key] || {}) },
      lang,
      `${pre}${key}.`
    );
  return {
    subtitle: getOverride(lang, `${pre}subtitle`) || cur.subtitle || en.subtitle || '',
    description: getOverride(lang, `${pre}description`) || cur.description || en.description || '',
    meanings: merge('meanings'),
    notes: merge('notes'),
    lessons: merge('lessons'),
    captions: merge('captions'),
    sentences: merge('sentences'),
    lines: merge('lines'),
    guide: withOverrides(baseGuideText(unit, lang), lang, `${pre}guide.`)
  };
}

// Nivîsên rêbera yekîneyê (unit.guide.text), bê guhertinên rêveber.
// Mifte: '<tip>.title', '<tip>.body', '<tip>.<gloss>'. Kêmasî → EN.
function baseGuideText(unit, lang) {
  const g = (unit.guide && unit.guide.text) || {};
  return { ...(g.EN || {}), ...(g[lang] || {}) };
}

// Peyvên hevokeke Kurmancî bê xalbendî: "Ez bijîşk im." → ['Ez', 'bijîşk', 'im'].
export function orderWords(sentence) {
  return String(sentence || '')
    .replace(/[.,!?;:]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

// Yekîneya bê ziman (bi id) dike yekîneyeke amade ji bo zimanê hilbijartî.
export function localizeUnit(unit, lang) {
  const T = unitText(unit, lang);
  const P = withOverrides(PROMPTS[lang] || PROMPTS.EN, lang, 'learn.prompt.');
  const pre = `unit.${unit.id}.`;
  const reviewLessonTitle = getLearnTexts(lang).review_lesson || 'Dubarekirin';
  // Rêzên axaftinê (Kurmancî) ji bo hemû zimanan dikarin bên guhertin.
  // Wergera rêzê (t → text.lines, s → text.sentences); di Kurmancî de tune ye.
  const showTr = lang !== 'KU';
  const trOf = (l) =>
    !showTr ? '' : l.t ? T.lines[l.t] || '' : l.s ? T.sentences[l.s] || '' : '';
  const lines = (lessonId, exIdx, list) =>
    (list || []).map((l, i) => {
      if (l.blank) return l;
      const v = getOverrideAll(`${pre}line.${lessonId}.${exIdx}.${i}`);
      const out = v ? { ...l, text: v } : l;
      const tr = trOf(l);
      return tr ? { ...out, tr } : out;
    });
  const byId = new Map(unit.words.map((w) => [w.id, w]));
  const ku = (id) => byId.get(id).ku;
  const meaning = (id) => T.meanings[id] || ku(id);
  // Wateya ji bo nîşandanê (vala be, nayê nîşandan).
  const shownMeaning = (id) => {
    const m = T.meanings[id];
    return m && m !== ku(id) ? m : '';
  };
  // Agahiyên tîpê (yekîneya Alfabe): tîp, wêne, cihê tîpê di peyvê de.
  const letterInfo = (id) => {
    const w = byId.get(id);
    if (!w || !w.letter) return {};
    const idx = w.ku.toLowerCase().indexOf(w.letter.toLowerCase());
    return { letter: w.letter, letterIndex: idx, image: w.image };
  };
  const name = (who) => characterName(who, lang);
  // Pirsa rahênanê: rêveber dikare wê tenê ji bo vê rahênanê biguherîne
  // (unit.<id>.prompt.<ders>.<rahênan>, bi zimanê malperê). Heke tune be,
  // şablona giştî (learn.prompt.<tpl>) tê bikaranîn.
  const ask = (key, tpl, vars = {}) => ({
    prompt: fill(getOverride(lang, key) || P[tpl] || '', vars),
    promptKey: key,
    promptTpl: tpl
  });
  const scene = (s) => (s ? { ...s, caption: T.captions[s.caption] || '' } : s);

  // Rêber: notên kurt ên rêzimanê (wek "Guidebook"). Tenê notên bi sernav.
  // wordIds: peyvên yekîneyê yên ku not behsa wan dike (ji bo ravekirina bersiva şaş).
  const guideTips = ((unit.guide && unit.guide.tips) || [])
    .map((tip) => {
      const title = T.guide[`${tip.id}.title`] || '';
      const body = T.guide[`${tip.id}.body`] || '';
      return {
        id: tip.id,
        title,
        body,
        wordIds: tipWordIds(tip, { title, body }, unit.words),
        examples: (tip.examples || []).map((ex) =>
          ex.word
            ? {
                ku: ku(ex.word),
                letter: byId.get(ex.word).letter || '',
                letterIndex: letterInfo(ex.word).letterIndex,
                gloss: byId.get(ex.word).letter ? shownMeaning(ex.word) : meaning(ex.word),
                // Nota tîpê ("bi sor") li vir nayê dubarekirin; tîp bi xwe sor e.
                note: byId.get(ex.word).letter ? '' : T.notes[ex.word] || ''
              }
            : { ku: ex.ku, gloss: (ex.gloss && T.guide[`${tip.id}.${ex.gloss}`]) || '', note: '' }
        )
      };
    })
    .filter((tip) => tip.title && tip.body);

  // Ji bo bersiva şaş: wateya her vebijêrkê (gloss) û peyva wê (ids).
  const letterWordId = (letter) => {
    const w = unit.words.find((x) => x.letter === letter);
    return w ? w.id : undefined;
  };
  const explainFor = (ex, loc) => {
    if (['intro', 'story', 'match'].includes(ex.type)) return loc;
    const gloss = {};
    const ids = {};
    const answerId = ex.word || undefined;
    if (ex.type === 'letter') {
      (ex.options || []).forEach((l) => {
        const id = letterWordId(l);
        if (id) ids[l] = id;
      });
    } else if (ex.type === 'translate' && ex.dir === 'ku-x') {
      (ex.options || []).forEach((id) => {
        if (!byId.has(id)) return;
        const m = meaning(id);
        if (m.toLowerCase() !== ku(id).toLowerCase()) gloss[m] = ku(id);
        ids[m] = id;
      });
    } else if (
      ['translate', 'picture', 'fill'].includes(ex.type) ||
      (ex.type === 'dialogue' && !Array.isArray(ex.choices))
    ) {
      (ex.options || []).forEach((id) => {
        if (!byId.has(id)) return;
        const m = shownMeaning(id);
        if (m && m.toLowerCase() !== ku(id).toLowerCase()) gloss[ku(id)] = m;
        ids[ku(id)] = id;
      });
    }
    const tips = answerId
      ? guideTips
          .filter((tip) => tip.wordIds.includes(answerId))
          .map(({ title, body, wordIds }) => ({ title, body, wordIds }))
      : [];
    return { ...loc, explain: { gloss, ids, answerId }, tips };
  };

  const localizeExercise = (lessonId) => (ex, exIdx) => {
    const key = exercisePromptKey(unit.id, lessonId, exIdx);
    switch (ex.type) {
      case 'intro':
        return {
          type: 'intro',
          ...letterInfo(ex.word),
          word: ku(ex.word),
          meaning: byId.get(ex.word).letter ? shownMeaning(ex.word) : meaning(ex.word),
          note: T.notes[ex.word] || '',
          scene: scene(ex.scene),
          lines: lines(lessonId, exIdx, ex.lines)
        };
      case 'translate':
        if (ex.dir === 'ku-x') {
          return {
            type: 'translate',
            dir: 'ku-x',
            ...ask(key, 'q_meaning', { w: ku(ex.word) }),
            text: ku(ex.word),
            answer: meaning(ex.word),
            options: ex.options.map(meaning)
          };
        }
        return {
          type: 'translate',
          dir: 'x-ku',
          ...ask(key, 'q_say', { m: meaning(ex.word) }),
          text: meaning(ex.word),
          answer: ku(ex.word),
          options: ex.options.map(ku)
        };
      case 'picture':
        if (!ex.scene && byId.get(ex.word).image) {
          return {
            type: 'picture',
            ...ask(key, 'q_image'),
            image: byId.get(ex.word).image,
            answer: ku(ex.word),
            options: ex.options.map(ku)
          };
        }
        // Wêneya peyvê bi îkonê (unîteya Hevnasîn): "Ev çi ye?"
        if (!ex.scene && byId.get(ex.word).icon) {
          return {
            type: 'picture',
            // `ask`: pirsa taybet a vê wêneyê (mînak "Ev kî ye?" ji bo kesan, "Çend hene?" ji bo hejmaran).
            ...ask(key, ex.ask && P[`q_${ex.ask}`] ? `q_${ex.ask}` : 'q_image', { name: name(ex.who) }),
            icon: byId.get(ex.word).icon,
            picture: byId.get(ex.word).picture,
            answer: ku(ex.word),
            options: ex.options.map(ku)
          };
        }
        return {
          type: 'picture',
          ...ask(key, 'q_picture'),
          scene: scene(ex.scene),
          answer: ku(ex.word),
          options: ex.options.map(ku)
        };
      case 'letter': {
        const info = letterInfo(ex.word);
        const w = ku(ex.word);
        const i = Math.max(0, info.letterIndex);
        return {
          type: 'letter',
          ...ask(key, 'q_letter'),
          image: info.image,
          masked: [w.slice(0, i), w.slice(i + 1)],
          answer: info.letter,
          options: ex.options
        };
      }
      case 'build':
        if (byId.get(ex.word).image) {
          return {
            type: 'build',
            ...ask(key, 'q_build_image'),
            image: byId.get(ex.word).image,
            answer: byId.get(ex.word).parts,
            tiles: ex.tiles
          };
        }
        return {
          type: 'build',
          ...ask(key, 'q_build', { m: meaning(ex.word) }),
          answer: byId.get(ex.word).parts,
          tiles: ex.tiles
        };
      case 'match':
        if (ex.show === 'image') {
          return {
            type: 'match',
            ...ask(key, 'q_match_image'),
            images: true,
            pairs: ex.words.map((id) => [ku(id), byId.get(id).image])
          };
        }
        return {
          type: 'match',
          ...ask(key, 'q_match'),
          pairs: ex.words.map((id) => [ku(id), meaning(id)])
        };
      case 'dialogue': {
        const blank = ex.lines.find((l) => l.blank);
        // choices: bersivên tevahî yên diyalogê (Kurmancî), ne peyvên unîteyê.
        const choices = Array.isArray(ex.choices);
        return {
          type: 'dialogue',
          ...ask(key, P[`d_${ex.ask || 'reply'}`] ? `d_${ex.ask || 'reply'}` : 'd_reply', { name: name(blank?.who) }),
          scene: scene(ex.scene),
          image: ex.scene || !ex.word ? undefined : byId.get(ex.word).image,
          lines: lines(lessonId, exIdx, ex.lines),
          answer: choices ? ex.answer : ku(ex.word),
          options: choices ? [...ex.choices] : ex.options.map(ku)
        };
      }
      case 'fill': {
        // Hîndarî - Hevoksazî: hevoka bi valahî (___) ji tabloyê.
        const w = byId.get(ex.word);
        return {
          type: 'fill',
          ...ask(key, 'q_fill'),
          icon: w.icon,
          picture: w.picture,
          sentence: getOverrideAll(`${pre}sentence.${ex.word}`) || w.sentence,
          translation: showTr ? T.sentences[ex.word] || '' : '',
          answer: ku(ex.word),
          options: ex.options.map(ku)
        };
      }
      case 'order': {
        // Hevokê ji peyvan rêz bike (bankeya peyvan, wek Duolingo).
        // Xalbendî ne perçe ye; ew tenê di bersiva tevahî de tê nîşandan.
        const w = byId.get(ex.word);
        const answer = orderWords(ex.text);
        return {
          type: 'order',
          ...ask(key, 'q_order'),
          icon: w.icon,
          // Rahênan dikare wêneyê xwe bide (mînak "kurê xalê" ne wêneyê xal e).
          picture: ex.picture || w.picture,
          translation: trOf(ex),
          full: ex.text,
          answer,
          tiles: [...answer, ...(ex.extra || [])]
        };
      }
      case 'story':
        // Diyaloga bi anîmasyon: rêz yek bi yek tên; dil naxwe.
        return {
          type: 'story',
          scene: scene(ex.scene),
          lines: lines(lessonId, exIdx, ex.lines)
        };
      default:
        return ex;
    }
  };

  // Bersiva nivîskî (wek Duolingo): ji peyv û hevokên dersan, bê naveroka nû.
  // mode 'word': wate/wêne → peyv; 'blank': hevoka peyvê bi valahî → peyv;
  // 'sentence': wergera hevokeke rahênana `order` → hevok (di Kurmancî de, bê
  // werger, dibe 'blank' bi hevoka peyvê).
  const typedOthers = unit.words.map((w) => w.ku);
  const typedGloss = {};
  const typedIds = {};
  unit.words.forEach((w) => {
    const m = shownMeaning(w.id);
    if (m) typedGloss[normTyped(w.ku)] = m;
    typedIds[normTyped(w.ku)] = w.id;
  });
  const typedExercise = (item, key) => {
    let it = item;
    if (it.mode === 'sentence') {
      const src = (unit.lessons.find((l) => l.id === it.from) || { exercises: [] }).exercises[it.at];
      const w = src && byId.get(src.word);
      const tr = src ? trOf(src) : '';
      if (src && tr) {
        return {
          type: 'type',
          mode: 'sentence',
          word: src.word,
          ...ask(key, 'q_type_sentence'),
          text: tr,
          icon: w.icon,
          picture: src.picture || w.picture,
          answer: src.text,
          others: []
        };
      }
      it = { mode: 'blank', word: src ? src.word : '' };
    }
    const w = byId.get(it.word);
    if (it.mode === 'blank' && w.sentence) {
      return {
        type: 'type',
        mode: 'blank',
        word: w.id,
        ...ask(key, 'q_type_blank'),
        icon: w.icon,
        picture: w.picture,
        sentence: getOverrideAll(`${pre}sentence.${w.id}`) || w.sentence,
        translation: showTr ? T.sentences[w.id] || '' : '',
        answer: w.ku,
        others: typedOthers
      };
    }
    const m = shownMeaning(w.id);
    return {
      type: 'type',
      mode: 'word',
      word: w.id,
      ...ask(key, m ? 'q_type_word' : 'q_type_image', { m }),
      text: m,
      image: w.image,
      icon: w.icon,
      picture: w.picture,
      answer: w.ku,
      others: typedOthers
    };
  };
  const typedFor = (ex) => {
    const tips = guideTips
      .filter((tip) => tip.wordIds.includes(ex.word))
      .map(({ title, body, wordIds }) => ({ title, body, wordIds }));
    return {
      ...ex,
      explain: { gloss: ex.mode === 'sentence' ? {} : typedGloss, ids: typedIds, answerId: ex.word },
      tips,
      unitId: unit.id,
      wordIds: [ex.word]
    };
  };
  // Rahênanên nivîskî piştî rahênana `after` tên danîn; rêzên rahênanên din
  // (ji bo guhertinên rêveber û dengan) naguherin, ji ber ku berî vê tên lokalîzekirin.
  const withTyped = (lesson, list) => {
    const items = Array.isArray(lesson.typed) ? lesson.typed : [];
    if (!items.length) return list;
    const byAfter = new Map();
    items.forEach((item, k) => {
      const at = Math.min(Math.max(0, item.after ?? list.length - 1), list.length - 1);
      if (!byAfter.has(at)) byAfter.set(at, []);
      byAfter
        .get(at)
        .push({ ...typedFor(typedExercise(item, typedPromptKey(unit.id, lesson.id, k))), spot: exerciseSpot(unit.id, lesson.id, `t${k}`) });
    });
    const out = [];
    list.forEach((ex, i) => {
      out.push(ex);
      (byAfter.get(i) || []).forEach((t) => out.push(t));
    });
    return out;
  };

  // Diyaloga kurt a destpêka dersê (bkz. ./scenes.js): berî rahênana yekem tê
  // danîn û bi mifteya xwe ya "s0" ye, ji ber vê rêzên rahênanên din (dengên
  // taybet, guhertinên rêveber) naguherin.
  const sceneTr = SCENE_TEXT[lang] || {};
  const withScene = (lesson, list) => {
    const sc = SCENES[lesson.id];
    if (!Array.isArray(sc) || !sc.length) return list;
    const out = lines(lesson.id, 's0', sc).map((l, i) => {
      const tr = showTr ? sceneTr[`${lesson.id}.${i}`] || '' : '';
      return tr ? { ...l, tr } : l;
    });
    return [
      { type: 'scene', lines: out, spot: exerciseSpot(unit.id, lesson.id, 's0'), unitId: unit.id, wordIds: [] },
      ...list
    ];
  };

  return {
    id: unit.id,
    title: getOverrideAll(`${pre}title`) || unit.title,
    subtitle: T.subtitle,
    description: T.description,
    poster: unit.poster || null,
    // Du karakterên li kêleka rêyê (standard: Barîn û Çiyager).
    cast: unit.cast || ['barin', 'ciyager'],
    // Rêber: notên kurt ên rêzimanê (wek "Guidebook"). Tenê notên bi sernav.
    guide: guideTips.map(({ wordIds, ...tip }) => tip),
    words: unit.words.map((w) => ({
      id: w.id,
      ku: w.ku,
      icon: w.icon,
      picture: w.picture,
      ...letterInfo(w.id),
      meaning: w.letter ? shownMeaning(w.id) : meaning(w.id),
      note: T.notes[w.id] || ''
    })),
    lessons: unit.lessons.map((l) => ({
      id: l.id,
      // Dersa dubarekirinê ya dawiya unîteyê: sernav bi zimanê malperê (Kurmancî: Dubarekirin).
      title:
        getOverrideAll(`${pre}lesson_title.${l.id}`) ||
        (l.title === 'Dubarekirin' ? reviewLessonTitle : l.title),
      icon: l.icon,
      subtitle: T.lessons[l.id] || '',
      // unitId û wordIds ji bo dubarekirina peyvan (bkz. ./review.js).
      exercises: withScene(
        l,
        withTyped(
          l,
          l.exercises.map((ex, i) => ({
            ...explainFor(ex, localizeExercise(l.id)(ex, i)),
            // Cihê rahênanê ji bo dengê taybet ê rêveber (bkz. audio.js spotKey).
            spot: exerciseSpot(unit.id, l.id, i),
            unitId: unit.id,
            wordIds: exerciseWordIds(ex)
          }))
        )
      )
    }))
  };
}

// Mifteya pirsa yek rahênanê (rêza rahênanê di dersê de, berî rahênanên nivîskî).
export const exercisePromptKey = (unitId, lessonId, exIdx) => `unit.${unitId}.prompt.${lessonId}.${exIdx}`;
// Cihê rahênanê (ji bo dengê ku tenê li vir lê dide): <yekîne>.<ders>.<rêz> (nivîskî: t<k>).
export const exerciseSpot = (unitId, lessonId, exIdx) => `${unitId}.${lessonId}.${exIdx}`;
// Rahênana nivîskî: rêza wê di lîsteya `typed` a dersê de.
export const typedPromptKey = (unitId, lessonId, k) => `unit.${unitId}.prompt.${lessonId}.t${k}`;

// Ji bo rûpela rêveberiyê: nivîsên bingehîn (bê guhertin).
export const LEARN_TEXT_SOURCES = { UI, PROMPTS, NAMES, DEFAULT_NAMES };

export function baseCharacterName(who, lang) {
  const map = NAMES[lang] || NAMES.EN;
  return map[who] || DEFAULT_NAMES[who] || NAMES.EN[who] || who;
}

export function baseUnitText(unit, lang) {
  const en = (unit.text && unit.text.EN) || {};
  const cur = (unit.text && unit.text[lang]) || {};
  const noMeaning = (unit.noMeaningLangs || []).includes(lang);
  const merge = (key) =>
    key === 'meanings' && noMeaning
      ? { ...(cur[key] || {}) }
      : { ...(en[key] || {}), ...(cur[key] || {}) };
  return {
    subtitle: cur.subtitle || en.subtitle || '',
    description: cur.description || en.description || '',
    meanings: merge('meanings'),
    notes: merge('notes'),
    lessons: merge('lessons'),
    captions: merge('captions'),
    sentences: merge('sentences'),
    lines: merge('lines'),
    guide: baseGuideText(unit, lang)
  };
}
