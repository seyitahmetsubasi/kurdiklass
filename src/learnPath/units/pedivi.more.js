// UNÎTE 7 Pêdivî: ji bo her peyvê pirsek û hevokeke neyînî (pêşdîtin, 2026-12-24).
// Di danasîna peyvê de axaftinek sê rêzî çêdibe: hevoka tabloyê (axaftvanê yekem),
// pirs (axaftvanê din) û bersiva neyînî (axaftvanê yekem).
// Gelek hevok bi "tu" û "hûn" di kirînê de ne (valahiya unîteyê).
// Rêzikên Seyit Ahmet: nav û karên malbata Barînê, tenê bajarên Kurdistanê, Panot,
// Kîvroşk, Werziş, Îsot.
// [pirs, pirs TR, pirs EN, neyînî, neyînî TR, neyînî EN]
const MORE = {
  // Fêkî
  sev: ['Tu du kîlo sêv dixwazî?', 'İki kilo elma mı istiyorsun?', 'Do you want two kilos of apples?', 'Na, ez du kîlo sêv naxwazim, kîloyek bes e.', 'Hayır, iki kilo elma istemiyorum, bir kilo yeter.', "No, I don't want two kilos of apples, one kilo is enough."],
  hirmi: ['Tu hirmî jî dikirî?', 'Armut da alıyor musun?', 'Are you buying pears too?', 'Na, ez îro hirmî nakirim.', 'Hayır, bugün armut almıyorum.', "No, I'm not buying pears today."],
  tiri: ['Tu tirîyê reş dikirî?', 'Siyah üzüm mü alıyorsun?', 'Are you buying black grapes?', 'Na, ez tirîyê reş nakirim, ez tirîyê spî dikirim.', 'Hayır, siyah üzüm almıyorum, beyaz üzüm alıyorum.', "No, I'm not buying black grapes, I'm buying white grapes."],
  muz: ['Tu mûzan dixwazî?', 'Muz istiyor musun?', 'Do you want bananas?', 'Na, ez mûzan naxwazim, ez sêvan dixwazim.', 'Hayır, muz istemiyorum, elma istiyorum.', "No, I don't want bananas, I want apples."],
  porteqal: ['Tu ava porteqalê her roj vedixwî?', 'Portakal suyunu her gün içiyor musun?', 'Do you drink orange juice every day?', 'Na, ez ava porteqalê her roj venaxwim.', 'Hayır, portakal suyunu her gün içmiyorum.', "No, I don't drink orange juice every day."],
  // Fêkîyên havînê
  hinar: ['Hinar îro erzan in?', 'Narlar bugün ucuz mu?', 'Are pomegranates cheap today?', 'Na, hinar îro ne erzan in, pir biha ne.', 'Hayır, narlar bugün ucuz değil, çok pahalı.', "No, pomegranates aren't cheap today, they're very expensive."],
  xox: ['Tu kîloyek xox dixwazî?', 'Bir kilo şeftali istiyor musun?', 'Do you want a kilo of peaches?', 'Na, ez îro xox naxwazim.', 'Hayır, bugün şeftali istemiyorum.', "No, I don't want peaches today."],
  mismis: ['Tu zivistanê jî mişmişan dikirî?', 'Kışın da kayısı alıyor musun?', 'Do you buy apricots in winter too?', 'Na, zivistanê ez mişmişan nakirim.', 'Hayır, kışın kayısı almıyorum.', "No, I don't buy apricots in winter."],
  hejir: ['Tu jî ji hêjîran hez dikî?', 'Sen de inciri sever misin?', 'Do you like figs too?', 'Na, ez ji hêjîran hez nakim.', 'Hayır, inciri sevmem.', "No, I don't like figs."],
  zebes: ['Hûn zivistanê jî zebeş dixwin?', 'Kışın da karpuz yiyor musunuz?', 'Do you eat watermelon in winter too?', 'Na, zivistanê em zebeş naxwin.', 'Hayır, kışın karpuz yemiyoruz.', "No, we don't eat watermelon in winter."],
  // Sebze
  kartol: ['Hûn sê kîlo kartol dixwazin?', 'Üç kilo patates mi istiyorsunuz?', 'Do you want three kilos of potatoes?', 'Na, em sê kîlo kartol naxwazin, du kîlo bes e.', 'Hayır, üç kilo patates istemiyoruz, iki kilo yeter.', "No, we don't want three kilos of potatoes, two kilos is enough."],
  firingi: ['Tu firingîyên kesk dikirî?', 'Yeşil domates mi alıyorsun?', 'Are you buying green tomatoes?', 'Na, ez firingîyên kesk nakirim, ez yên sor dikirim.', 'Hayır, yeşil domates almıyorum, kırmızılarını alıyorum.', "No, I'm not buying green tomatoes, I'm buying red ones."],
  xiyar: ['Xiyar îro biha ye?', 'Salatalık bugün pahalı mı?', 'Are cucumbers expensive today?', 'Na, xiyar îro ne biha ye, erzan e.', 'Hayır, salatalık bugün pahalı değil, ucuz.', "No, cucumbers aren't expensive today, they're cheap."],
  pivaz: ['Tu pîvazê dixî nav seleteyê?', 'Salataya soğan koyuyor musun?', 'Do you put onion in the salad?', 'Na, ez pîvazê naxim nav seleteyê.', 'Hayır, salataya soğan koymuyorum.', "No, I don't put onion in the salad."],
  sir: ['Tu sîr jî dixwazî?', 'Sarımsak da istiyor musun?', 'Do you want garlic too?', 'Na, ez sîr naxwazim, li malê sîr heye.', 'Hayır, sarımsak istemiyorum, evde sarımsak var.', "No, I don't want garlic, there's garlic at home."],
  gizer: ['Kîvroşk goşt jî dixwe?', 'Tavşan et de yer mi?', 'Does the rabbit eat meat too?', 'Na, ew goşt naxwe, ew gizêran dixwe.', 'Hayır, et yemez, havuç yer.', "No, it doesn't eat meat, it eats carrots."],
  isot: ['Tu îsotên tûj dikirî?', 'Acı biber mi alıyorsun?', 'Are you buying hot peppers?', 'Na, ez îsotên tûj nakirim.', 'Hayır, acı biber almıyorum.', "No, I'm not buying hot peppers."],
  // Nan û şîr
  nan: ['Hûn her roj nan li malê dipêjin?', 'Her gün evde ekmek pişiriyor musunuz?', 'Do you bake bread at home every day?', 'Na, em her roj nan li malê napêjin.', 'Hayır, her gün evde ekmek pişirmiyoruz.', "No, we don't bake bread at home every day."],
  shir: ['Tu ji bo pisîkê şîr dikirî?', 'Kedi için süt mü alıyorsun?', 'Are you buying milk for the cat?', 'Na, ez ji bo pisîkê şîr nakirim, li malê şîr heye.', 'Hayır, kedi için süt almıyorum, evde süt var.', "No, I'm not buying milk for the cat, there's milk at home."],
  pener: ['Tu penêr ji sûkê dikirî?', 'Peyniri çarşıdan mı alıyorsun?', 'Do you buy cheese at the market?', 'Na, ez penêr ji sûkê nakirim, ew ji gund tê.', 'Hayır, peyniri çarşıdan almıyorum, köyden geliyor.', "No, I don't buy cheese at the market, it comes from the village."],
  hek: ['Hûn hêkan ji sûkê dikirin?', 'Yumurtaları çarşıdan mı alıyorsunuz?', 'Do you buy eggs at the market?', 'Na, em hêkan nakirin, mirîşkên me hene.', 'Hayır, yumurta almıyoruz, tavuklarımız var.', "No, we don't buy eggs, we have hens."],
  gost: ['Tu goştê mirîşkê dixwazî?', 'Tavuk eti mi istiyorsun?', 'Do you want chicken?', 'Na, ez goştê mirîşkê naxwazim, ez goştê pez dixwazim.', 'Hayır, tavuk eti istemiyorum, koyun eti istiyorum.', "No, I don't want chicken, I want mutton."],
  // Mast û birinc
  mast: ['Tu mast bi şekir dixwî?', 'Yoğurdu şekerle mi yiyorsun?', 'Do you eat yoghurt with sugar?', 'Na, ez mast bi şekir naxwim.', 'Hayır, yoğurdu şekerle yemem.', "No, I don't eat yoghurt with sugar."],
  birinc: ['Tu jî birincê çêdikî?', 'Sen de pilav yapıyor musun?', 'Do you cook rice too?', 'Na, ez birincê çênakim.', 'Hayır, pilav yapmıyorum.', "No, I don't cook rice."],
  sekir: ['Tu qehweyê bi şekir vedixwî?', 'Kahveyi şekerli mi içiyorsun?', 'Do you drink coffee with sugar?', 'Na, ez qehweyê jî bi şekir venaxwim.', 'Hayır, kahveyi de şekerli içmiyorum.', "No, I don't drink coffee with sugar either."],
  xwe: ['Tu xwê dixwazî?', 'Tuz istiyor musun?', 'Do you want salt?', 'Na, ez xwê naxwazim, ez xwarinê bê xwê dixwim.', 'Hayır, tuz istemiyorum, yemeği tuzsuz yerim.', "No, I don't want salt, I eat my food without salt."],
  zeytun: ['Tu zeytûnên kesk dixwazî?', 'Yeşil zeytin istiyor musun?', 'Do you want green olives?', 'Na, ez zeytûnên kesk naxwazim, ez yên reş dixwazim.', 'Hayır, yeşil zeytin istemiyorum, siyahlarını istiyorum.', "No, I don't want green olives, I want the black ones."],
  // Biha an erzan?
  biha: ['Tu bi sed panotan zebeş dikirî?', "Yüz Panot'a karpuz alıyor musun?", 'Are you buying a watermelon for a hundred Panot?', 'Na, zebeş pir biha ye, ez nakirim.', 'Hayır, karpuz çok pahalı, almıyorum.', "No, the watermelon is very expensive, I'm not buying it."],
  erzan: ['Firingî jî erzan in?', 'Domatesler de ucuz mu?', 'Are tomatoes cheap too?', 'Na, firingî ne erzan in, biha ne.', 'Hayır, domatesler ucuz değil, pahalı.', "No, tomatoes aren't cheap, they're expensive."],
  biha2: ['Tu vê sêvê dikirî?', 'Bu elmayı alıyor musun?', 'Are you buying this apple?', 'Na, ez vê sêvê nakirim, bihayê wê zêde ye.', 'Hayır, bu elmayı almıyorum, fiyatı fazla.', "No, I'm not buying this apple, its price is too high."],
  pere: ['Tu ji min pere dixwazî?', 'Benden para istiyor musun?', 'Do you want money from me?', 'Na, spas, ez pere naxwazim, ez kêmtir dikirim.', 'Hayır, sağ ol, para istemiyorum, daha az alırım.', "No, thanks, I don't want money, I'll buy less."],
  firoskar: ['Firoşkar hirmîyan jî difiroşe?', 'Satıcı armut da satıyor mu?', 'Does the seller sell pears too?', 'Na, firoşkar hirmîyan nafiroşe.', 'Hayır, satıcı armut satmıyor.', "No, the seller doesn't sell pears."],
  panot: ['Hûn bi pênc panotan jî difiroşin?', "Beş Panot'a da satıyor musunuz?", 'Do you sell it for five Panot too?', 'Na, em bi pênc panotan nafiroşin.', "Hayır, beş Panot'a satmıyoruz.", "No, we don't sell it for five Panot."],
  // Çiqas e?
  kiloyek: ['Tu kîloyek hirmî jî dixwazî?', 'Bir kilo armut da istiyor musun?', 'Do you want a kilo of pears too?', 'Na, ez hirmî naxwazim, kîloyek sêv bes e.', 'Hayır, armut istemiyorum, bir kilo elma yeter.', "No, I don't want pears, a kilo of apples is enough."],
  ciqas: ['Tu dizanî ev çiqas e?', 'Bunun ne kadar olduğunu biliyor musun?', 'Do you know how much this is?', 'Na, ez nizanim ev çiqas e, ez ji firoşkarî dipirsim.', 'Hayır, bunun ne kadar olduğunu bilmiyorum, satıcıya soruyorum.', "No, I don't know how much this is, I'm asking the seller."],
  dikirim: ['Tu penêr jî dikirî?', 'Peynir de alıyor musun?', 'Are you buying cheese too?', 'Na, ez penêr nakirim, ez tenê nan dikirim.', 'Hayır, peynir almıyorum, sadece ekmek alıyorum.', "No, I'm not buying cheese, I'm only buying bread."],
  difirose: ['Ew fêkîyan jî difiroşe?', 'Meyve de satıyor mu?', 'Does he sell fruit too?', 'Na, ew fêkîyan nafiroşe, tenê sebzeyan difiroşe.', 'Hayır, meyve satmıyor, sadece sebze satıyor.', "No, he doesn't sell fruit, he only sells vegetables."],
  liste: ['Tu goşt jî di lîsteyê de dinivîsî?', 'Eti de listeye yazıyor musun?', 'Are you writing meat on the list too?', 'Na, ez goşt di lîsteyê de nanivîsim.', 'Hayır, eti listeye yazmıyorum.', "No, I'm not writing meat on the list."],
  // Amûrên malê
  sarinc: ['Hûn sarinceke nû dikirin?', 'Yeni bir buzdolabı mı alıyorsunuz?', 'Are you buying a new fridge?', 'Na, em sarinceke nû nakirin, ya me hîn baş e.', 'Hayır, yeni buzdolabı almıyoruz, bizimki hâlâ iyi.', "No, we aren't buying a new fridge, ours is still good."],
  cilso: ['Tu jî cilan bi destan dişoyî?', 'Sen de çamaşırları elde mi yıkıyorsun?', 'Do you wash clothes by hand too?', 'Na, ez cilan bi destan naşom, ez wan di cilşoyê de dişom.', 'Hayır, çamaşırları elde yıkamıyorum, çamaşır makinesinde yıkıyorum.', "No, I don't wash clothes by hand, I wash them in the washing machine."],
  firaqso: ['Firaqşo niha dixebite?', 'Bulaşık makinesi şimdi çalışıyor mu?', 'Is the dishwasher working now?', 'Na, firaqşo niha naxebite, xera bûye.', 'Hayır, bulaşık makinesi şimdi çalışmıyor, bozuldu.', "No, the dishwasher isn't working now, it's broken."],
  firin: ['Tu jî goşt di firinê de dipêjî?', 'Sen de eti fırında mı pişiriyorsun?', 'Do you cook meat in the oven too?', 'Na, ez goşt di firinê de napêjim.', 'Hayır, eti fırında pişirmiyorum.', "No, I don't cook meat in the oven."],
  tozmij: ['Tu jî bi tozmijê malê paqij dikî?', 'Sen de evi elektrikli süpürgeyle mi temizliyorsun?', 'Do you clean the house with the vacuum cleaner too?', 'Na, ez îro malê paqij nakim.', 'Hayır, bugün evi temizlemiyorum.', "No, I'm not cleaning the house today."],
  sobe: ['Sobe niha vêketî ye?', 'Soba şimdi yanıyor mu?', 'Is the stove lit now?', 'Na, sobe niha ne vêketî ye, mal sar e.', 'Hayır, soba şimdi yanmıyor, ev soğuk.', "No, the stove isn't lit now, the house is cold."],
  // Têkberên malê
  televizyon: ['Hûn sibehan jî li televîzyonê temaşe dikin?', 'Sabahları da televizyon izliyor musunuz?', 'Do you watch TV in the mornings too?', 'Na, sibehan em li televîzyonê temaşe nakin.', 'Hayır, sabahları televizyon izlemiyoruz.', "No, we don't watch TV in the mornings."],
  komputur: ['Tu jî kompîtureke nû dikirî?', 'Sen de yeni bir bilgisayar mı alıyorsun?', 'Are you buying a new computer too?', 'Na, ez kompîtureke nû nakirim, pir biha ye.', 'Hayır, yeni bilgisayar almıyorum, çok pahalı.', "No, I'm not buying a new computer, it's very expensive."],
  telefon: ['Telefona te di çenteyê te de ye?', 'Telefonun çantanda mı?', 'Is your phone in your bag?', 'Na, telefona min ne di çenteyê min de ye.', 'Hayır, telefonum çantamda değil.', "No, my phone isn't in my bag."],
  lembe: ['Hûn lembeyeke nû dikirin?', 'Yeni bir lamba mı alıyorsunuz?', 'Are you buying a new lamp?', 'Na, em lembeyeke nû nakirin, ev lembe hîn dixebite.', 'Hayır, yeni lamba almıyoruz, bu lamba hâlâ çalışıyor.', "No, we aren't buying a new lamp, this lamp still works."],
  radyo: ['Tu jî li radyoyê guhdarî dikî?', 'Sen de radyo dinliyor musun?', 'Do you listen to the radio too?', 'Na, ez li radyoyê guhdarî nakim.', 'Hayır, radyo dinlemiyorum.', "No, I don't listen to the radio."],
  // Cil û berg
  fistan: ['Tu jî fîstanekî nû dikirî?', 'Sen de yeni bir elbise mi alıyorsun?', 'Are you buying a new dress too?', 'Na, ez fîstanekî nû nakirim.', 'Hayır, yeni elbise almıyorum.', "No, I'm not buying a new dress."],
  kurtek: ['Bav kurtekên xwe ji sûkê dikire?', 'Babam gömleklerini çarşıdan mı alıyor?', 'Does Dad buy his shirts at the market?', 'Na, bav kurtekan ji sûkê nakire, Dapîr ji wî re didirû.', 'Hayır, babam gömlekleri çarşıdan almıyor, ninem ona dikiyor.', "No, Dad doesn't buy shirts at the market, Grandma sews them for him."],
  pantol: ['Ev pantol ji te re mezin e?', 'Bu pantolon sana büyük mü?', 'Are these trousers too big for you?', 'Na, ev pantol ji min re ne mezin e, tenê dirêj e.', 'Hayır, bu pantolon bana büyük değil, sadece uzun.', "No, these trousers aren't too big for me, they're just long."],
  tisort: ['Tu zivistanê jî tîşortan li xwe dikî?', 'Kışın da tişört giyiyor musun?', 'Do you wear T-shirts in winter too?', 'Na, zivistanê ez tîşortan li xwe nakim.', 'Hayır, kışın tişört giymiyorum.', "No, I don't wear T-shirts in winter."],
  qazax: ['Ev qazax biha ye?', 'Bu kazak pahalı mı?', 'Is this jumper expensive?', 'Na, ev qazax ne biha ye, erzan e.', 'Hayır, bu kazak pahalı değil, ucuz.', "No, this jumper isn't expensive, it's cheap."],
  sako: ['Tu jî bi sakoyî diçî zanîngehê?', 'Sen de üniversiteye ceketle mi gidiyorsun?', 'Do you go to university in a jacket too?', 'Na, ez bi sakoyî naçim zanîngehê, ez bi kurtekî diçim.', 'Hayır, üniversiteye ceketle gitmiyorum, gömlekle gidiyorum.', "No, I don't go to university in a jacket, I go in a shirt."],
  palto: ['Tu ji bo min paltoyekî nû dikirî?', 'Bana yeni bir palto mu alıyorsun?', 'Are you buying me a new coat?', 'Na, ez paltoyekî nû nakirim, yê te hîn baş e.', 'Hayır, yeni palto almıyorum, seninki hâlâ iyi.', "No, I'm not buying a new coat, yours is still good."],
  // Cilên zivistanê
  sal: ['Tu havînê jî şal li xwe dikî?', 'Yazın da atkı takıyor musun?', 'Do you wear a scarf in summer too?', 'Na, havînê ez şal li xwe nakim.', 'Hayır, yazın atkı takmıyorum.', "No, I don't wear a scarf in summer."],
  lepik: ['Lepikên te di çenteyê te de ne?', 'Eldivenlerin çantanda mı?', 'Are your gloves in your bag?', 'Na, lepikên min ne di çenteyê min de ne.', 'Hayır, eldivenlerim çantamda değil.', "No, my gloves aren't in my bag."],
  kum: ['Kumê min li ser maseyê ye?', 'Şapkam masanın üstünde mi?', 'Is my hat on the table?', 'Na, kumê te ne li ser maseyê ye, li ber derî ye.', 'Hayır, şapkan masanın üstünde değil, kapının önünde.', "No, your hat isn't on the table, it's by the door."],
  gore: ['Tu goreyên nû dixwazî?', 'Yeni çorap istiyor musun?', 'Do you want new socks?', 'Na, ez goreyên nû naxwazim, ez wan li ber sobeyê zuwa dikim.', 'Hayır, yeni çorap istemiyorum, onları sobanın önünde kurutuyorum.', "No, I don't want new socks, I'm drying them by the stove."],
  sol: ['Tu solên mezintir dixwazî?', 'Daha büyük ayakkabı istiyor musun?', 'Do you want bigger shoes?', 'Na, ez îro sol nakirim.', 'Hayır, bugün ayakkabı almıyorum.', "No, I'm not buying shoes today."],
  simik: ['Tu li derve jî şimikan li xwe dikî?', 'Dışarıda da terlik giyiyor musun?', 'Do you wear slippers outside too?', 'Na, li derve ez şimikan li xwe nakim.', 'Hayır, dışarıda terlik giymiyorum.', "No, I don't wear slippers outside."],
  // Reng
  sor: ['Tu sêvên sor dixwazî?', 'Kırmızı elma istiyor musun?', 'Do you want red apples?', 'Na, ez sêvên sor naxwazim, ez sêvên kesk dixwazim.', 'Hayır, kırmızı elma istemiyorum, yeşil elma istiyorum.', "No, I don't want red apples, I want green apples."],
  sin: ['Fîstanê te jî şîn e?', 'Senin elbisen de mavi mi?', 'Is your dress blue too?', 'Na, fîstanê min ne şîn e, sor e.', 'Hayır, elbisem mavi değil, kırmızı.', "No, my dress isn't blue, it's red."],
  kesk: ['Tu kumê kesk dixwazî?', 'Yeşil şapkayı istiyor musun?', 'Do you want the green hat?', 'Na, ez kumê kesk naxwazim, ez yê reş dixwazim.', 'Hayır, yeşil şapkayı istemiyorum, siyahını istiyorum.', "No, I don't want the green hat, I want the black one."],
  zer: ['Mûzên kesk jî hene?', 'Yeşil muz da var mı?', 'Are there green bananas too?', 'Na, mûzên kesk tune ne, hemû zer in.', 'Hayır, yeşil muz yok, hepsi sarı.', "No, there are no green bananas, they're all yellow."],
  res: ['Tu paltoyê reş li xwe dikî?', 'Siyah paltoyu mu giyiyorsun?', 'Are you wearing the black coat?', 'Na, ez paltoyê reş li xwe nakim, ez yê spî li xwe dikim.', 'Hayır, siyah paltoyu giymiyorum, beyazını giyiyorum.', "No, I'm not wearing the black coat, I'm wearing the white one."],
  spi: ['Tu lepikên spî dikirî?', 'Beyaz eldiven mi alıyorsun?', 'Are you buying white gloves?', 'Na, ez lepikên spî nakirim, ew zû qirêj dibin.', 'Hayır, beyaz eldiven almıyorum, çabuk kirlenir.', "No, I'm not buying white gloves, they get dirty quickly."],
  // Mezintir, biçûktir
  mezintir: ['Mêrdîn ji Amedê mezintir e?', "Mêrdîn Amed'den büyük mü?", 'Is Mêrdîn bigger than Amed?', 'Na, Mêrdîn ji Amedê ne mezintir e, biçûktir e.', "Hayır, Mêrdîn Amed'den büyük değil, daha küçük.", "No, Mêrdîn isn't bigger than Amed, it's smaller."],
  bicuktir: ['Rojîn ji te biçûktir e?', 'Rojîn senden küçük mü?', 'Is Rojîn younger than you?', 'Na, Rojîn ji min ne biçûktir e, ew xwişka min a mezin e. Ew bîst salî ye.', 'Hayır, Rojîn benden küçük değil, o benim ablam. Yirmi yaşında.', 'No, Rojîn isn’t younger than me, she’s my older sister. She’s twenty.'],
  direjtir: ['Tu jî ji min dirêjtir î?', 'Sen de benden uzun musun?', 'Are you taller than me too?', 'Na, ez ji te ne dirêjtir im.', 'Hayır, ben senden uzun değilim.', "No, I'm not taller than you."],
  kintir: ['Tu kurtekê kintir dikirî?', 'Daha kısa gömleği mi alıyorsun?', 'Are you buying the shorter shirt?', 'Na, ez kurtekê kintir nakirim, ez yê dirêjtir dikirim.', 'Hayır, kısa gömleği almıyorum, uzun olanı alıyorum.', "No, I'm not buying the shorter shirt, I'm buying the longer one."],
  germtir: ['Li Wanê havîn ji Amedê germtir e?', "Wan'da yaz Amed'den daha sıcak mı?", 'Is summer in Wan hotter than in Amed?', 'Na, li Wanê havîn ji Amedê ne germtir e.', "Hayır, Wan'da yaz Amed'den daha sıcak değil.", "No, summer in Wan isn't hotter than in Amed."],
  sartir: ['Îro ji duh sartir e?', 'Bugün dünden daha mı soğuk?', 'Is today colder than yesterday?', 'Na, îro ji duh ne sartir e.', 'Hayır, bugün dünden daha soğuk değil.', "No, today isn't colder than yesterday."],
  bihatir: ['Şal jî ji kurtekî bihatir e?', 'Atkı da gömlekten pahalı mı?', 'Is the scarf more expensive than the shirt too?', 'Na, şal ji kurtekî ne bihatir e, erzantir e.', 'Hayır, atkı gömlekten pahalı değil, daha ucuz.', "No, the scarf isn't more expensive than the shirt, it's cheaper."],
  // Ya herî baş
  heri: ['Tu di malbatê de herî mezin î?', 'Ailede en büyük sen misin?', 'Are you the oldest in the family?', 'Na, ez ne herî mezin im, dapîr û bapîr ji min mezintir in.', 'Hayır, en büyük ben değilim, ninem ve dedem benden büyük.', "No, I'm not the oldest, Grandma and Grandpa are older than me."],
  erzantirin: ['Tu erzantirîn fîstan dixwazî?', 'En ucuz elbiseyi mi istiyorsun?', 'Do you want the cheapest dress?', 'Na, ez erzantirîn fîstan naxwazim, ez fîstanê şîn dixwazim.', 'Hayır, en ucuz elbiseyi istemiyorum, mavi elbiseyi istiyorum.', "No, I don't want the cheapest dress, I want the blue dress."],
  xwestirin: ['Ev xweştirîn strana Avestayê ye?', "Bu Avesta'nın en güzel şarkısı mı?", "Is this Avesta's most beautiful song?", 'Na, ev ne xweştirîn strana wê ye.', 'Hayır, bu onun en güzel şarkısı değil.', "No, this isn't her most beautiful song."],
  bastirin: ['Tu ji bo baştirîn hevalê xwe diyarîyekê dikirî?', 'En iyi arkadaşın için bir hediye mi alıyorsun?', 'Are you buying a present for your best friend?', 'Na, ez îro jê re diyarî nakirim.', 'Hayır, bugün ona hediye almıyorum.', "No, I'm not buying them a present today."]
};

export default MORE;
// UNSURE: tiri "tirîyê reş / tirîyê spî" (tirî taken as masculine); sarinc "sarinceke nû, ya me" and
// komputur "kompîtureke nû" (taken as feminine from "di sarincê de", "li ser kompîturê");
// lembe "lembeyeke nû" (feminine assumed; the site has no ezafe form of lembe);
// pivaz "dixî / naxim nav seleteyê" (xistin); kurtek "kurtekên xwe … nakire" (masc., as on the site);
// erzantirin "erzantirîn fîstan" as object without oblique ending; xwestirin "strana Avestayê" (oblique of Avesta);
// direjtir "ez ji te ne dirêjtir im"; heri "ez ne herî mezin im"; firaqso "xera bûye" (= broken).
