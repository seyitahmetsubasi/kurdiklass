// UNÎTE 2 Kar û pîşe: hevokên zêde ji bo jimaran (2026-12-24; bkz. ./moreKit.js).
// Valahiya unîteyê: her jimar tenê di hevokekê de bû; jimarên wek "bîst û yek" nedihatin
// pirsîn. Pere tenê bi "panot" e (daxwaza Seyit Ahmet).
// [pirs, pirs TR, pirs EN, neyînî, neyînî TR, neyînî EN]
const MORE = {
  // Yek · Du · Sê
  yek: ['Tu du sêvan dixwazî?', 'İki elma mı istiyorsun?', 'Do you want two apples?', 'Na, ez du sêvan naxwazim, tenê yek.', 'Hayır, iki elma istemiyorum, sadece bir tane.', "No, I don't want two apples, just one."],
  du: ['Li vir sê pirtûk hene?', 'Burada üç kitap mı var?', 'Are there three books here?', 'Na, ne sê, tenê du pirtûk hene.', 'Hayır, üç değil, sadece iki kitap var.', 'No, not three, there are only two books.'],
  se: ['Li vir çar kursî hene?', 'Burada dört sandalye mi var?', 'Are there four chairs here?', 'Na, ne çar, sê kursî hene.', 'Hayır, dört değil, üç sandalye var.', 'No, not four, there are three chairs.'],
  // Çar … Deh
  car: ['Li vir sê sêv hene?', 'Burada üç elma mı var?', 'Are there three apples here?', 'Na, ne sê, çar sêv hene.', 'Hayır, üç değil, dört elma var.', 'No, not three, there are four apples.'],
  penc: ['Li vir şeş kursî hene?', 'Burada altı sandalye mi var?', 'Are there six chairs here?', 'Na, ne şeş, pênc kursî hene.', 'Hayır, altı değil, beş sandalye var.', 'No, not six, there are five chairs.'],
  ses: ['Li vir heft qelem hene?', 'Burada yedi kurşun kalem mi var?', 'Are there seven pencils here?', 'Na, ne heft, şeş qelem hene.', 'Hayır, yedi değil, altı kurşun kalem var.', 'No, not seven, there are six pencils.'],
  heft: ['Li vir heşt pirtûk hene?', 'Burada sekiz kitap mı var?', 'Are there eight books here?', 'Na, ne heşt, heft pirtûk hene.', 'Hayır, sekiz değil, yedi kitap var.', 'No, not eight, there are seven books.'],
  hest: ['Li vir neh çente hene?', 'Burada dokuz çanta mı var?', 'Are there nine bags here?', 'Na, ne neh, heşt çente hene.', 'Hayır, dokuz değil, sekiz çanta var.', 'No, not nine, there are eight bags.'],
  neh: ['Li vir deh porteqal hene?', 'Burada on portakal mı var?', 'Are there ten oranges here?', 'Na, ne deh, neh porteqal hene.', 'Hayır, on değil, dokuz portakal var.', 'No, not ten, there are nine oranges.'],
  deh: ['Li dibistanê yazdeh mamoste hene?', 'Okulda on bir öğretmen mi var?', 'Are there eleven teachers at the school?', 'Na, ne yazdeh, deh mamoste hene.', 'Hayır, on bir değil, on öğretmen var.', 'No, not eleven, there are ten teachers.'],
  // Yazdeh … Sed
  yazdeh: ['Li polê yazdeh xwendekar hene?', 'Sınıfta on bir öğrenci mi var?', 'Are there eleven students in the class?', 'Na, ne yazdeh, bîst û yek xwendekar hene.', 'Hayır, on bir değil, yirmi bir öğrenci var.', 'No, not eleven, there are twenty-one students.'],
  dozdeh: ['Saet dozdeh e?', 'Saat on iki mi?', "Is it twelve o'clock?", 'Na, saet ne dozdeh e, saet yazdeh e.', 'Hayır, saat on iki değil, saat on bir.', "No, it isn't twelve, it's eleven o'clock."],
  sezdeh: ['Ev pirtûk sêzdeh panot e?', 'Bu kitap on üç Panot mu?', 'Is this book thirteen Panot?', 'Na, ne sêzdeh, ev pirtûk çardeh panot e.', 'Hayır, on üç değil, bu kitap on dört Panot.', 'No, not thirteen, this book is fourteen Panot.'],
  cardeh: ['Kurê cîran çardeh salî ye?', 'Komşunun oğlu on dört yaşında mı?', "Is the neighbour's son fourteen?", 'Na, ew ne çardeh salî ye, ew panzdeh salî ye.', 'Hayır, on dört yaşında değil, on beş yaşında.', "No, he isn't fourteen, he's fifteen."],
  panzdeh: ['Ev panzdeh hêk in?', 'Bunlar on beş yumurta mı?', 'Are these fifteen eggs?', 'Na, ev ne panzdeh in, ev şanzdeh hêk in.', 'Hayır, bunlar on beş değil, on altı yumurta.', "No, these aren't fifteen, they're sixteen eggs."],
  sanzdeh: ['Ev kovar şanzdeh rûpel e?', 'Bu dergi on altı sayfa mı?', 'Is this magazine sixteen pages?', 'Na, ne şanzdeh, ev kovar sî û şeş rûpel e.', 'Hayır, on altı değil, bu dergi otuz altı sayfa.', 'No, not sixteen, this magazine is thirty-six pages.'],
  hivdeh: ['Hejmara xaniyê te hivdeh e?', 'Evinin numarası on yedi mi?', 'Is your house number seventeen?', 'Na, ne hivdeh, hejmara xaniyê min heftê û heft e.', 'Hayır, on yedi değil, evimin numarası yetmiş yedi.', 'No, not seventeen, my house number is seventy-seven.'],
  hejdeh: ['Tu hejdeh salî yî?', 'On sekiz yaşında mısın?', 'Are you eighteen?', 'Na, ez ne hejdeh salî me, ez bîst û heşt salî me.', 'Hayır, on sekiz yaşında değilim, yirmi sekiz yaşındayım.', "No, I'm not eighteen, I'm twenty-eight."],
  nozdeh: ['Li vê kolanê nozdeh dikan hene?', 'Bu sokakta on dokuz dükkân mı var?', 'Are there nineteen shops on this street?', 'Na, ne nozdeh, bîst û du dikan hene.', 'Hayır, on dokuz değil, yirmi iki dükkân var.', 'No, not nineteen, there are twenty-two shops.'],
  bist: ['Bîst kursî bes in?', 'Yirmi sandalye yeter mi?', 'Are twenty chairs enough?', 'Na, bîst kursî ne bes in, bîst û pênc kursî pêwîst in.', 'Hayır, yirmi sandalye yetmez, yirmi beş sandalye lazım.', "No, twenty chairs aren't enough, we need twenty-five."],
  si: ['Li dibistanê sî û pênc mamoste hene?', 'Okulda otuz beş öğretmen mi var?', 'Are there thirty-five teachers at the school?', 'Na, ne sî û pênc, tenê sî mamoste hene.', 'Hayır, otuz beş değil, sadece otuz öğretmen var.', 'No, not thirty-five, there are only thirty teachers.'],
  cil: ['Bavê te çil salî ye?', 'Baban kırk yaşında mı?', 'Is your father forty?', 'Na, ew ne çil salî ye, ew pêncî û çar salî ye.', 'Hayır, kırk yaşında değil, elli dört yaşında.', "No, he isn't forty, he's fifty-four."],
  penci: ['Ev qelem pêncî panot e?', 'Bu kurşun kalem elli Panot mu?', 'Is this pencil fifty Panot?', 'Na, ne pêncî, ev qelem bîst û pênc panot e.', 'Hayır, elli değil, bu kurşun kalem yirmi beş Panot.', 'No, not fifty, this pencil is twenty-five Panot.'],
  sest: ['Saetek pêncî deqe ye?', 'Bir saat elli dakika mı?', 'Is an hour fifty minutes?', 'Na, saetek ne pêncî deqe ye, şêst deqe ye.', 'Hayır, bir saat elli dakika değil, altmış dakika.', "No, an hour isn't fifty minutes, it's sixty minutes."],
  hefte: ['Bapîrê te heftê salî ye?', 'Deden yetmiş yaşında mı?', 'Is your grandfather seventy?', 'Na, ew ne heftê salî ye, ew heftê û pênc salî ye.', 'Hayır, yetmiş yaşında değil, yetmiş beş yaşında.', "No, he isn't seventy, he's seventy-five."],
  heste: ['Di otobûsê de heştê kes hene?', 'Otobüste seksen kişi mi var?', 'Are there eighty people on the bus?', 'Na, ne heştê, tenê sî û heşt kes hene.', 'Hayır, seksen değil, sadece otuz sekiz kişi var.', 'No, not eighty, there are only thirty-eight people.'],
  nod: ['Kîloyek goşt nod panot e?', 'Bir kilo et doksan Panot mu?', 'Is a kilo of meat ninety Panot?', 'Na, ne nod, kîloyek goşt heştê û neh panot e.', 'Hayır, doksan değil, bir kilo et seksen dokuz Panot.', 'No, not ninety, a kilo of meat is eighty-nine Panot.'],
  sed: ['Li dibistanê sed û deh xwendekar hene?', 'Okulda yüz on öğrenci mi var?', 'Are there a hundred and ten students at the school?', 'Na, ne sed û deh, tenê sed xwendekar hene.', 'Hayır, yüz on değil, sadece yüz öğrenci var.', 'No, not a hundred and ten, there are only a hundred students.']
};

export default MORE;
