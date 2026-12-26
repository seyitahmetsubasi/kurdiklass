// UNÎTE 6 Hêvî û daxwaz: ji bo her peyvê pirsek û hevokeke neyînî (pêşdîtin, 2026-12-24).
// Di danasîna peyvê de axaftinek sê rêzî çêdibe: hevoka tabloyê (axaftvanê yekem),
// pirs (axaftvanê din) û bersiva neyînî (axaftvanê yekem).
// [pirs, pirs TR, pirs EN, neyînî, neyînî TR, neyînî EN]
// Rêzikên Seyit Ahmet: nav û karên malbata Barînê, tenê bajarên Kurdistanê, Panot, Îsot.

const MORE = {
  // Rûne, rabe!
  rune: ['Ez li ser wê kursîyê rûnim?', 'O sandalyeye oturayım mı?', 'Shall I sit on that chair?', 'Na, li wê kursîyê rûnene, ew şikestî ye.', 'Hayır, o sandalyeye oturma, o kırık.', "No, don't sit on that chair, it's broken."],
  runin: ['Em li erdê rûnin?', 'Yere mi oturalım?', 'Shall we sit on the floor?', 'Na zarokno, li erdê rûnenin, li ser kursîyan rûnin!', 'Hayır çocuklar, yere oturmayın, sandalyelere oturun!', "No, children, don't sit on the floor, sit on the chairs!"],
  rabe: ['Bila Welat jî rabe?', 'Welat da kalksın mı?', 'Should Welat get up too?', 'Na, bila ew ranebe, ew nexweş e.', 'Hayır, o kalkmasın, hasta.', "No, he shouldn't get up, he's sick."],
  were: ['Bila Mazlûm jî were vir?', 'Mazlûm da buraya gelsin mi?', 'Should Mazlûm come here too?', 'Na, bila ew neyê, ew xwarinê çêdike.', 'Hayır, o gelmesin, yemek yapıyor.', "No, he shouldn't come, he's cooking."],
  here: ['Em hemû herin dikanê?', 'Hepimiz mi dükkâna gidelim?', 'Should we all go to the shop?', 'Na, hûn hemû neçin, tenê tu here.', 'Hayır, hepiniz gitmeyin, sadece sen git.', "No, don't all of you go, only you go."],
  // Li polê
  bigire: ['Ez pencereyê jî bigirim?', 'Pencereyi de kapatayım mı?', 'Shall I close the window too?', 'Na, pencereyê negire, tenê derî bigire.', 'Hayır, pencereyi kapatma, sadece kapıyı kapat.', "No, don't close the window, just close the door."],
  veke: ['Bila Rojîn jî pirtûka xwe veke?', 'Rojîn de kitabını açsın mı?', 'Should Rojîn open her book too?', 'Na, bila ew pirtûkê veneke, ew dinivîse.', 'Hayır, o kitabı açmasın, yazı yazıyor.', "No, she shouldn't open the book, she's writing."],
  bixwine: ['Bila Çiyager jî helbestê bixwîne?', 'Çiyager de şiiri okusun mu?', 'Should Çiyager read the poem too?', 'Na, bila ew nexwîne, qirika wî diêşe.', 'Hayır, o okumasın, boğazı ağrıyor.', "No, he shouldn't read, his throat hurts."],
  binivise: ['Ez navê xwe jî li ser texteyî binivîsim?', 'Adımı da tahtaya yazayım mı?', 'Shall I write my name on the board too?', 'Na, navê xwe nenivîse, tenê hevokê binivîse.', 'Hayır, adını yazma, sadece cümleyi yaz.', "No, don't write your name, just write the sentence."],
  binere: ['Ez li telefona xwe jî binêrim?', 'Telefonuma da bakayım mı?', 'Shall I look at my phone too?', 'Na, li telefonê nenêre, li texteyî binêre.', 'Hayır, telefona bakma, tahtaya bak.', "No, don't look at the phone, look at the board."],
  guhdari: ['Bila Welat jî li mamoste guhdarî bike?', 'Welat da öğretmeni dinlesin mi?', 'Should Welat listen to the teacher too?', 'Na, Welat guhdarî nake, ew radizê.', 'Hayır, Welat dinlemiyor, uyuyor.', "No, Welat isn't listening, he's sleeping."],
  // Bide, bîne
  bide: ['Ez pirtûka xwe jî bidim te?', 'Kitabımı da sana vereyim mi?', 'Shall I give you my book too?', 'Na, pirtûkê nede, tenê pênûsê bide.', 'Hayır, kitabı verme, sadece kalemi ver.', "No, don't give the book, just give the pen."],
  bine: ['Bila Mazlûm çayê jî bîne?', 'Mazlûm çay da getirsin mi?', 'Should Mazlûm bring tea too?', 'Na, ez çayê naxwazim, tenê av bes e.', 'Hayır, çay istemiyorum, sadece su yeter.', "No, I don't want tea, just water is enough."],
  biso: ['Ez cilan jî bişom?', 'Çamaşırları da yıkayayım mı?', 'Shall I wash the clothes too?', 'Na, cilan neşo, dayika me wan dişo.', 'Hayır, çamaşırları yıkama, annemiz onları yıkıyor.', "No, don't wash the clothes, our mother is washing them."],
  bisekine: ['Bila Rojîn jî li vir bisekine?', 'Rojîn de burada beklesin mi?', 'Should Rojîn wait here too?', 'Na, bila ew nesekine, divê ew biçe kar.', 'Hayır, o beklemesin, işe gitmesi lazım.', "No, she shouldn't wait, she has to go to work."],
  bixwinin: ['Em bi dengekî bilind bixwînin?', 'Yüksek sesle mi okuyalım?', 'Should we read aloud?', 'Na, bi dengekî bilind nexwînin, bêdeng bixwînin.', 'Hayır, yüksek sesle okumayın, sessizce okuyun.', "No, don't read aloud, read silently."],
  // Neke!
  neke: ['Ez dikarim li hewşê deng bikim?', 'Bahçede gürültü yapabilir miyim?', 'Can I make noise in the yard?', 'Na, li hewşê jî deng neke, ders hîn didome.', 'Hayır, bahçede de gürültü yapma, ders hâlâ sürüyor.', "No, don't make noise in the yard either, the lesson is still going on."],
  nece: ['Rojîn dikare bi şev biçe derve?', 'Rojîn gece dışarı çıkabilir mi?', 'Can Rojîn go out at night?', 'Na, bila ew jî bi şev bi tenê neçe derve.', 'Hayır, o da gece tek başına dışarı çıkmasın.', "No, she shouldn't go out alone at night either."],
  nexwe: ['Ez dikarim perçeyek kek bixwim?', 'Bir dilim kek yiyebilir miyim?', 'Can I eat a piece of cake?', 'Na, îro kekê nexwe, tu nexweş î.', 'Hayır, bugün kek yeme, hastasın.', "No, don't eat cake today, you're sick."],
  neaveje: ['Ez çopê li vir bavêjim?', 'Çöpü buraya atayım mı?', 'Shall I throw the rubbish here?', 'Na, li vir neavêje, li wir sepeta çopê heye.', 'Hayır, buraya atma, orada çöp kutusu var.', "No, don't throw it here, there's a bin over there."],
  negiri: ['Ez ji Rojînê re jî bibêjim negirî?', "Rojîn'e de ağlama diyeyim mi?", 'Shall I tell Rojîn not to cry too?', 'Na, ew êdî nagirî, ew dikene.', 'Hayır, artık ağlamıyor, gülüyor.', "No, she isn't crying anymore, she's laughing."],
  // Ez dixwazim
  dixwazim: ['Tu dixwazî li Amedê bixwînî?', "Amed'de okumak istiyor musun?", 'Do you want to study in Amed?', 'Na, ez naxwazim li Amedê bixwînim, ez dixwazim li Wanê bixwînim.', "Hayır, Amed'de okumak istemiyorum, Wan'da okumak istiyorum.", "No, I don't want to study in Amed, I want to study in Wan."],
  dixwaze: ['Mazlûm jî dixwaze bibe nivîskar?', 'Mazlûm da yazar olmak istiyor mu?', 'Does Mazlûm want to be a writer too?', 'Na, ew naxwaze bibe nivîskar, ew aşpêj e.', 'Hayır, o yazar olmak istemiyor, o aşçı.', "No, he doesn't want to be a writer, he's a cook."],
  naxwazim: ['Tu dixwazî sibê bixebitî?', 'Yarın çalışmak istiyor musun?', 'Do you want to work tomorrow?', 'Na, ez sibê jî naxwazim bixebitim.', 'Hayır, yarın da çalışmak istemiyorum.', "No, I don't want to work tomorrow either."],
  bice: ['Welat jî dixwaze biçe parkê?', 'Welat da parka gitmek istiyor mu?', 'Does Welat want to go to the park too?', 'Na, ew naxwaze biçe, ew li malê dixebite.', 'Hayır, gitmek istemiyor, evde çalışıyor.', "No, he doesn't want to go, he's working at home."],
  bixwini: ['Tu dixwazî pirtûka min bixwînî?', 'Benim kitabımı okumak ister misin?', 'Do you want to read my book?', 'Na, ez naxwazim, ez pirtûka xwe dixwînim.', 'Hayır, istemiyorum, kendi kitabımı okuyorum.', "No, I don't want to, I'm reading my own book."],
  bibinim: ['Tu dixwazî Bapîr jî bibînî?', 'Dedeni de görmek istiyor musun?', 'Do you want to see Grandpa too?', 'Na, ez îro nikarim wî bibînim, ew li Hewlêrê ye.', "Hayır, bugün onu göremem, o Hewlêr'de.", "No, I can't see him today, he's in Hewlêr."],
  // Hêvîyên min
  bixwim: ['Tu dixwazî mûzekê jî bixwî?', 'Bir muz da yemek ister misin?', 'Do you want to eat a banana too?', 'Na, ez naxwazim mûzê bixwim, sêvek bes e.', 'Hayır, muz yemek istemiyorum, bir elma yeter.', "No, I don't want to eat a banana, one apple is enough."],
  vexwim: ['Tu dixwazî çayê jî vexwî?', 'Çay da içmek ister misin?', 'Do you want to drink tea too?', 'Na, spas, ez naxwazim êvarê çayê vexwim.', 'Hayır, teşekkürler, akşam çay içmek istemiyorum.', "No, thanks, I don't want to drink tea in the evening."],
  bikirim: ['Tu dixwazî pênûsekê jî bikirî?', 'Bir kalem de almak istiyor musun?', 'Do you want to buy a pen too?', 'Na, ez nikarim pênûsê jî bikirim, tenê deh panotên min hene.', 'Hayır, kalem de alamam, sadece on Panot\'um var.', "No, I can't buy a pen too, I only have ten Panot."],
  hinbibim: ['Tu dixwazî Soranî jî hîn bibî?', 'Soranca da öğrenmek istiyor musun?', 'Do you want to learn Sorani too?', 'Na, ez niha naxwazim Soranî hîn bibim.', 'Hayır, şimdi Soranca öğrenmek istemiyorum.', "No, I don't want to learn Sorani now."],
  bimine: ['Dayik dixwaze Welat jî li malê bimîne?', "Annem Welat'ın da evde kalmasını istiyor mu?", 'Does Mum want Welat to stay at home too?', 'Na, ew naxwaze Welat bimîne, Welat dikare biçe kar.', "Hayır, Welat'ın kalmasını istemiyor, Welat işe gidebilir.", "No, she doesn't want Welat to stay, Welat can go to work."],
  bigerin: ['Hûn dixwazin li sûkê jî bigerin?', 'Çarşıda da gezmek istiyor musunuz?', 'Do you want to walk around the market too?', 'Na, em naxwazin li sûkê bigerin, li wir pir qelebalix e.', 'Hayır, çarşıda gezmek istemiyoruz, orası çok kalabalık.', "No, we don't want to walk around the market, it's very crowded there."],
  hevi: ['Ez dikarim sibê biçim zanîngehê?', 'Yarın üniversiteye gidebilir miyim?', 'Can I go to university tomorrow?', 'Na, sibê neçe, hêvî dikim tu li malê bêhna xwe vedî.', 'Hayır, yarın gitme, umarım evde dinlenirsin.', "No, don't go tomorrow, I hope you rest at home."],
  // Em biçin?
  bicin: ['Em bi Rojînê re biçin?', "Rojîn'le mi gidelim?", 'Shall we go with Rojîn?', 'Na, em bi wê re neçin, ew li kar e.', 'Hayır, onunla gitmeyelim, o işte.', "No, let's not go with her, she's at work."],
  ka: ['Ka em bi erebeyê biçin?', 'Hadi arabayla mı gidelim?', 'Shall we go by car, then?', 'Na, ka em bi erebeyê neçin, em bimeşin.', 'Hayır, arabayla gitmeyelim, yürüyelim.', "No, let's not go by car, let's walk."],
  bilizin: ['Em bi Welat re futbolê bilîzin?', "Welat'la futbol mu oynayalım?", 'Shall we play football with Welat?', 'Na, em bi wî re nelîzin, lingê wî diêşe.', 'Hayır, onunla oynamayalım, ayağı ağrıyor.', "No, let's not play with him, his foot hurts."],
  temasebikin: ['Em fîlmekî tirsnak temaşe bikin?', 'Korku filmi mi izleyelim?', 'Shall we watch a horror film?', 'Na, em fîlmê tirsnak temaşe nekin, Rojîn ditirse.', 'Hayır, korku filmi izlemeyelim, Rojîn korkuyor.', "No, let's not watch a horror film, Rojîn gets scared."],
  bixwin: ['Em biçin xwaringehê û li wir bixwin?', 'Lokantaya gidip orada mı yiyelim?', 'Shall we go to a restaurant and eat there?', 'Na, em li derve nexwin, Mazlûm xwarinê çêdike.', 'Hayır, dışarıda yemeyelim, Mazlûm yemek yapıyor.', "No, let's not eat out, Mazlûm is cooking."],
  bila: ['Bila Bapîr Xelîl jî were?', 'Xelîl dede de gelsin mi?', 'Should Grandpa Xelîl come too?', 'Na, bila ew neyê, ew westiyayî ye.', 'Hayır, o gelmesin, yorgun.', "No, he shouldn't come, he's tired."],
  werin: ['Bila zarokên cîran jî werin?', 'Komşunun çocukları da gelsin mi?', "Should the neighbour's children come too?", 'Na, bila ew neyên, mal piçûk e.', 'Hayır, onlar gelmesin, ev küçük.', "No, they shouldn't come, the house is small."],
  bine2: ['Bila Avesta jî gîtara xwe bîne?', 'Avesta da gitarını getirsin mi?', 'Should Avesta bring her guitar too?', 'Na, ne hewce ye, îro ew tenê stranan dibêje.', 'Hayır, gerek yok, bugün sadece şarkı söyleyecek.', "No, there's no need, today she's only singing."],
  // Ez dizanim
  dizane: ['Rojîn jî dizane li tembûrê bide?', 'Rojîn de tembur çalmayı biliyor mu?', 'Does Rojîn know how to play the tembûr too?', 'Na, ew nizane li tembûrê bide, lê ew dizane stranan bibêje.', 'Hayır, tembur çalmayı bilmiyor, ama şarkı söylemeyi biliyor.', "No, she doesn't know how to play the tembûr, but she knows how to sing."],
  dizani: ['Tu dizanî bi Soranî binivîsî?', 'Soranca yazmayı biliyor musun?', 'Do you know how to write in Sorani?', 'Na, ez nizanim bi Soranî binivîsim.', 'Hayır, Soranca yazmayı bilmiyorum.', "No, I don't know how to write in Sorani."],
  nizanim: ['Tu û Welat dizanin avjenîyê bikin?', 'Sen ve Welat yüzmeyi biliyor musunuz?', 'Do you and Welat know how to swim?', 'Na, ez nizanim, Welat jî nizane.', 'Hayır, ben bilmiyorum, Welat da bilmiyor.', "No, I don't, and Welat doesn't either."],
  dizanin: ['Ew dizanin heta sedan bijmêrin?', 'Yüze kadar saymayı biliyorlar mı?', 'Do they know how to count to a hundred?', 'Na, ew hê nizanin heta sedan bijmêrin.', 'Hayır, henüz yüze kadar saymayı bilmiyorlar.', "No, they don't know how to count to a hundred yet."],
  biajom: ['Tu dizanî kamyonê jî biajoyî?', 'Kamyon da kullanmayı biliyor musun?', 'Do you know how to drive a truck too?', 'Na, ez nizanim kamyonê biajom, lê Bapîr Xelîl dizane.', 'Hayır, kamyon kullanmayı bilmiyorum, ama Xelîl dede biliyor.', "No, I don't know how to drive a truck, but Grandpa Xelîl does."],
  // Ez dikarim
  dikarim: ['Tu dikarî sibê jî alîkarîya min bikî?', 'Yarın da bana yardım edebilir misin?', 'Can you help me tomorrow too?', 'Na, sibê ez nikarim, lê roja şemîyê ez dikarim.', 'Hayır, yarın yapamam, ama cumartesi yapabilirim.', "No, I can't tomorrow, but I can on Saturday."],
  dikari: ['Tu dikarî vê maseyê bi tenê hilgirî?', 'Bu masayı tek başına taşıyabilir misin?', 'Can you carry this table on your own?', 'Na, ez nikarim wê bi tenê hilgirim, ew pir giran e.', 'Hayır, onu tek başıma taşıyamam, çok ağır.', "No, I can't carry it on my own, it's very heavy."],
  nikare: ['Dapîr dikare bi me re biçe parkê?', 'Nine bizimle parka gidebilir mi?', 'Can Grandma go to the park with us?', 'Na, ew îro nikare biçe parkê, lingên wê diêşin.', 'Hayır, bugün parka gidemez, bacakları ağrıyor.', "No, she can't go to the park today, her legs hurt."],
  nikarin: ['Hûn sibê dikarin werin?', 'Yarın gelebilir misiniz?', 'Can you come tomorrow?', 'Na, em sibê jî nikarin werin, em diçin Mêrdînê.', "Hayır, yarın da gelemeyiz, Mêrdîn'e gidiyoruz.", "No, we can't come tomorrow either, we're going to Mêrdîn."],
  // Divê
  dive: ['Divê tu îro biçî nexweşxaneyê?', 'Bugün hastaneye gitmen gerekiyor mu?', 'Do you have to go to the hospital today?', 'Na, îro ez naçim nexweşxaneyê, ez li malê dixwînim.', 'Hayır, bugün hastaneye gitmiyorum, evde ders çalışıyorum.', "No, I'm not going to the hospital today, I'm studying at home."],
  bixwi: ['Ez dikarim îsotên tûj bixwim?', 'Acı biber yiyebilir miyim?', 'Can I eat hot peppers?', 'Na, divê tu îsotên tûj nexwî, tenê şorbeyê bixwî.', 'Hayır, acı biber yememelisin, sadece çorba içmelisin.', "No, you shouldn't eat hot peppers, you should only have soup."],
  rakevi: ['Divê Bapîr jî zû rakeve?', 'Dede de erken yatmalı mı?', 'Should Grandpa go to bed early too?', 'Na, ew ne westiyayî ye, lê divê tu zû rakevî.', 'Hayır, o yorgun değil, ama sen erken yatmalısın.', "No, he isn't tired, but you should go to bed early."],
  biaxivin: ['Zarok dikarin di polê de biaxivin?', 'Çocuklar sınıfta konuşabilir mi?', 'Can the children talk in class?', 'Na, divê zarok di polê de neaxivin.', 'Hayır, çocuklar sınıfta konuşmamalı.', "No, the children shouldn't talk in class."],
  bixebite: ['Divê Roza jî zêdetir bixebite?', 'Roza da daha çok çalışmalı mı?', 'Should Roza work harder too?', 'Na, ne hewce ye, Roza her roj dixebite.', 'Hayır, gerek yok, Roza her gün çalışıyor.', "No, there's no need, Roza works every day."],
  pewist: ['Ji me re şîr jî pêwîst e?', 'Bize süt de lazım mı?', 'Do we need milk too?', 'Na, şîr ne pêwîst e, li malê şîr heye.', 'Hayır, süt lazım değil, evde süt var.', "No, we don't need milk, there's milk at home."],
  nabe: ['Li hewşê cixare kişandin dibe?', 'Bahçede sigara içmek olur mu?', 'Is smoking allowed in the yard?', 'Na, li hewşê jî nabe.', 'Hayır, bahçede de olmaz.', "No, it isn't allowed in the yard either."],
  dibe: ['Dibe Mazlûm jî li vir rûne?', 'Mazlûm da buraya oturabilir mi?', 'Can Mazlûm sit here too?', 'Na, nabe, li vir cih tune ye.', 'Hayır, olmaz, burada yer yok.', "No, he can't, there's no room here."],
};

export default MORE;
// UNSURE: runin "rûnenin" (negative plural imperative of rûniştin); rabe "bila ew ranebe"; biajom "biajoyî" (2sg subjunctive of ajotin; "bajoyî" may be more usual); hevi "bêhna xwe vedî" (rest, 2sg subjunctive); biaxivin "neaxivin" (negative subjunctive plural of axaftin); biso "neşo" (negative imperative of şûştin).
