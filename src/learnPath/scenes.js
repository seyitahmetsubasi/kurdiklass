// Diyalogên kurt ên destpêka dersan (belgeya "KurdiKlass diyalog sahneleri", Seyit Ahmet, 2026-12-26).
// Her ders: rêzên axaftinê bi rêz. Diyalog berî rahênana yekem tê nîşandan; rêzên rahênanên din naguherin.
// ALFABE, SILAVDAN û UNÎTE 1 dersên 1–3: diyalogên Seyit Ahmet. Yên din: li ser bingeha wan, ji aliyê wî ve hatine kontrolkirin.
const SCENES = {
  "alfabe-1": [
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev agir e. Agir germ e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev bilbil e. Bilbil xweşik e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev cemed e. Cemed sar e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev çay e. Çay germ e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev dar e. Dar dirêj e." }
  ],
  "alfabe-2": [
    { who: "ciyager", text: "Ev kî ye?" },
    { who: "bapir", text: "Ev ez im. Ez ajokar im." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev êlek e. Êlek xweşik e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev ferheng e. Ferheng qehweyî ye." },
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev gore ne. Gore rengorengo ne." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev hesp e. Hesp spî ye." }
  ],
  "alfabe-3": [
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev tivir e. Tivir gilover e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev îsot e. Îsot tûj e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev jûjî ye. Jûjî reş e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev ker e. Ker biçûk e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev lembe ye. Lembe zer e." }
  ],
  "alfabe-4": [
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev masî ne." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev nan e. Nan germ e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev roj e. Roj zer e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev pisîk e. Pisîk spî ye." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev qaz e. Qaz gewr e." }
  ],
  "alfabe-5": [
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev rovî ye. Rovî fêlbaz e." },
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev stêrk in. Stêrk xweşik in." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev şêr e. Şêr xurt e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev telefon e. Telefon reş e." },
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev guh in." }
  ],
  "alfabe-6": [
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev gûz in. Gûz hişk in." },
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev nivîn in. Nivîn nerm in." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev werdek e. Werdek şîrîn e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev xiyar e. Xiyar kesk e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev heyv e. Heyv xweşik e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev zebeş e. Zebeş sor e." }
  ],
  "alfabe-7": [
    { who: "ciyager", text: "Ev kî ye?" },
    { who: "barin", text: "Ev bapîrê min e." },
    { who: "ciyager", text: "Ev kî ye?" },
    { who: "barin", text: "Ev dapîra min e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev agir e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev hesp e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev roj e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev zebeş e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev çay e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev ker e." },
    { who: "ciyager", text: "Ev çi ye?" },
    { who: "barin", text: "Ev heyv e." },
    { who: "ciyager", text: "Ev çi ne?" },
    { who: "barin", text: "Ev masî ne." }
  ],
  "silavdan-1": [
    { who: "barin", text: "Beyanîbaş Çiyager." },
    { who: "ciyager", text: "Beyanîbaş Barîn." },
    { who: "barin", text: "Rojbaş mamoste." },
    { who: "ogretmen", text: "Rojbaş Barîn. Tu birçî yî?" },
    { who: "barin", text: "Na, ez ne birçî me." }
  ],
  "silavdan-2": [
    { who: "barin", text: "Êvarbaş Çiyager." },
    { who: "ciyager", text: "Êvarbaş Barîn. Bi xatirê te." },
    { who: "barin", text: "Oxir be." },
    { who: "barin", text: "Şevbaş Roza." },
    { who: "roza", text: "Şevbaş Barîn." },
    { who: "barin", text: "Roza, dereng e. Ez westiyayî me. Bi xatirê te." },
    { who: "roza", text: "Oxir be." }
  ],
  "silavdan-3": [
    { who: "nine", text: "Êvarbaş, Barîn! Tu çawa yî?" },
    { who: "barin", text: "(Dikene) Na, ne êvar e, Dapîr! Saet heftê sibehê ye." },
    { who: "nine", text: "Eyy, min şaş kir! Ne nîvro ye?" },
    { who: "barin", text: "Na, nîvro ji bo saetên piştî nîvro ye; niha sibeh e, ne êvar e." },
    { who: "nine", text: "Rast e, êvar û şev paşê tên; sibeha te bi xêr be!" },
    { who: "barin", text: "Spas, Dapîr! Sibeha te jî bi xêr be." }
  ],
  "silavdan-4": [
    { who: "barin", text: "Beyanîbaş Zerya." },
    { who: "zerya", text: "Beyanîbaş Barîn." },
    { who: "ciyager", text: "Rojbaş mamoste." },
    { who: "ogretmen", text: "Rojbaş Çiyager." },
    { who: "barin", text: "Êvarbaş Çiyager." },
    { who: "ciyager", text: "Êvarbaş Barîn." },
    { who: "barin", text: "Şevbaş Zerya." },
    { who: "zerya", text: "Şevbaş Barîn." }
  ],
  "silavdan-5": [
    { who: "ogretmen", text: "Êvarbaş hevalino." },
    { who: "barin", text: "Çiyager, tu westiyayî yî?" },
    { who: "ciyager", text: "Erê, ez westiyayî me." },
    { who: "barin", text: "Bi xatirê te." },
    { who: "ciyager", text: "Oxir be." }
  ],
  "hevnasin-1": [
    { who: "delal", text: "Merheba." },
    { who: "barin", text: "Merheba." },
    { who: "delal", text: "Navê te çi ye?" },
    { who: "barin", text: "Navê min Barîn e. Navê te çi ye?" },
    { who: "delal", text: "Navê min Delal e. Tu ji ku yî?" },
    { who: "barin", text: "Ez ji Semsûrê me. Tu ji ku yî?" },
    { who: "delal", text: "Ez ji Amedê me. Ez bi nasîna te kêfxweş bûm." },
    { who: "barin", text: "Ez jî kêfxweş bûm." }
  ],
  "hevnasin-2": [
    { who: "barin", text: "Kerem bike Çiyager, ev çaya te ye." },
    { who: "ciyager", text: "Gelek spas." },
    { who: "barin", text: "Spasxweş. Hevala min Zerya li vir e. Ev Zerya ye." },
    { who: "ciyager", text: "Merheba Zerya." },
    { who: "zerya", text: "Merheba Çiyager. Tu çawa yî?" },
    { who: "ciyager", text: "Ez baş im. Tu çawa yî?" },
    { who: "zerya", text: "Ez jî baş im. Ez bi nasîna te kêfxweş bûm." },
    { who: "ciyager", text: "Ez jî kêfxweş bûm." }
  ],
  "hevnasin-3": [
    { who: "ogretmen", text: "Rojbaş hevalino." },
    { who: "delal", text: "Ev kî ye?" },
    { who: "barin", text: "Ew mamosteya me ye." },
    { who: "ogretmen", text: "Ev pirtûka we ye." },
    { who: "ciyager", text: "Barîn, pênûsa min tune ye." },
    { who: "barin", text: "Ev pênûsa min zêde ye." },
    { who: "ciyager", text: "Pênûsa te sor û kevn e." }
  ],
  "hevnasin-5": [
    { who: "zerya", text: "Silav hevalino! Hûn çawa ne?" },
    { who: "barin", text: "Em baş in, spas. Tu çawa yî?" },
    { who: "zerya", text: "Ez jî baş im. Mamosteya we kî ye?" },
    { who: "ciyager", text: "Ew mamosteyeke baş e. Navê wê Nûdem e." },
    { who: "zerya", text: "Ev pirtûka we ye?" },
    { who: "barin", text: "Erê, ev pirtûka me ye. Pirtûk nû ye, pênûs jî nû ne." },
    { who: "ciyager", text: "Amed bajarekî mezin û xweş e." },
    { who: "zerya", text: "Rast e. Em li vir kêfxweş in." }
  ],
  "karupise-1": [
    { who: "firoskar", text: "Êvarbaş! Hûn çi dixwazin?" },
    { who: "barin", text: "Êvarbaş! Ez sêvan dixwazim." },
    { who: "firoskar", text: "Tu çend sêvan dixwazî? Du sêvan?" },
    { who: "barin", text: "Na, ez du sêvan naxwazim. Ez sê sêvan dixwazim." },
    { who: "zerya", text: "Ez tenê sêvekê dixwazim." },
    { who: "firoskar", text: "Baş e. Kerem bikin." }
  ],
  "karupise-deh": [
    { who: "ciyager", text: "Barîn, îro em çend kes in?" },
    { who: "barin", text: "Em heşt kes in." },
    { who: "ciyager", text: "Li vir çend kursî hene?" },
    { who: "barin", text: "Yek, du, sê, çar, pênc, şeş, heft. Heft kursî hene." },
    { who: "ciyager", text: "Na, ne heft, şeş kursî hene. Ev kursî şikestî ye." },
    { who: "barin", text: "Wê demê du kursî kêm in." }
  ],
  "karupise-sed": [
    { who: "ogretmen", text: "Hevalino, di vê polê de çend xwendekar hene?" },
    { who: "ciyager", text: "Bîst xwendekar hene." },
    { who: "ogretmen", text: "Li beşa hevala te Zerya çend xwendekar hene, Barîn?" },
    { who: "barin", text: "Li beşa wê heftê xwendekar hene." },
    { who: "ciyager", text: "Li beşa me sed û pêncî xwendekar hene!" },
    { who: "ogretmen", text: "Gelek in!" }
  ],
  "karupise-2": [
    { who: "zerya", text: "Barîn, ev kî ye?" },
    { who: "barin", text: "Ev bavê min e. Navê wî Emîn e." },
    { who: "zerya", text: "Ew çi karî dike?" },
    { who: "barin", text: "Ew endazyar e." },
    { who: "zerya", text: "Ev jî xwişka te ye?" },
    { who: "barin", text: "Erê, ev Rojîn e. Ew karker e." },
    { who: "zerya", text: "Lê tu?" },
    { who: "barin", text: "Ez xwendekar im. Ez dixwînim." }
  ],
  "karupise-3": [
    { who: "ciyager", text: "Barîn, ev dibistan e. Xwişka min diçe vê dibistanê." },
    { who: "barin", text: "Dibistan nû ye. Ev jî nexweşxane ye." },
    { who: "ciyager", text: "Nexweşxane pir mezin e. Em li vê nexweşxaneyê dersan dixwînin?" },
    { who: "barin", text: "Erê, hin dersên me li vir in." },
    { who: "ciyager", text: "Ev dikan vekirî ye?" },
    { who: "barin", text: "Erê, dikan vekirî ye. Ez birçî me!" }
  ],
  "karupise-4": [
    { who: "zerya", text: "Barîn, li vir çi heye?" },
    { who: "barin", text: "Li vir maseyek heye." },
    { who: "zerya", text: "Kursî jî hene?" },
    { who: "barin", text: "Erê, du kursî hene." },
    { who: "zerya", text: "Li vir av heye?" },
    { who: "barin", text: "Na, av tune ye. Nan jî tune ye. Ez diçim dikanê." }
  ],
  "karupise-6": [
    { who: "barin", text: "Çiyager, ev xwişka min Rojîn e." },
    { who: "ciyager", text: "Merheba Rojîn. Tu çi karî dikî?" },
    { who: "rojin", text: "Ez karker im. Ez li Semsûrê li kargehekê dixebitim." },
    { who: "ciyager", text: "Li kargeha we çend karker hene?" },
    { who: "rojin", text: "Sî û pênc karker hene. Tu jî karker î?" },
    { who: "ciyager", text: "Na, ez ne karker im. Ez xwendekar im." },
    { who: "rojin", text: "Li zanîngeha we çend xwendekar hene?" },
    { who: "ciyager", text: "Gelek xwendekar hene!" }
  ],
  "malbat-1": [
    { who: "barin", text: "Dayê, ev hevalên min in: Zerya û Çiyager." },
    { who: "dayik", text: "Hûn bi xêr hatin!" },
    { who: "zerya", text: "Spas. Ev bavê te ye?" },
    { who: "barin", text: "Erê, ev bavê min e. Rojîn li vir e, ev jî birayê min Welat e." },
    { who: "ciyager", text: "Malbata te mezin e!" },
    { who: "bav", text: "Kerem bikin, werin hundir." }
  ],
  "malbat-2": [
    { who: "barin", text: "Ev dapîra min e. Ew diya bavê min e." },
    { who: "ciyager", text: "Ev jî bapîrê te ye?" },
    { who: "barin", text: "Erê, ev bapîrê min e. Ew bavê bavê min e." },
    { who: "zerya", text: "Dapîr, ev çi ye?" },
    { who: "nine", text: "Ev fîstanek e, ji bo zaroka cîranê me." },
    { who: "zerya", text: "Zarok kur e an keç e?" },
    { who: "nine", text: "Ew keç e." }
  ],
  "malbat-3": [
    { who: "ciyager", text: "Barîn, ev kî ye?" },
    { who: "barin", text: "Ev apê min Egîd e. Ew birayê bavê min e." },
    { who: "zerya", text: "Ev kî ye?" },
    { who: "barin", text: "Ev meta min Sozdar e. Ew xwişka bavê min e." },
    { who: "ciyager", text: "Ev xalê te ye?" },
    { who: "barin", text: "Erê, ev xalê min Hogir e. Ev jî xaltîya min Avesta ye. Ew xwişk û birayên diya min in." }
  ],
  "malbat-4": [
    { who: "zerya", text: "Ev kur kî ye?" },
    { who: "barin", text: "Ew pismamê min Mazlûm e. Ew kurê apê min e." },
    { who: "zerya", text: "Mazlûm aşpêj e?" },
    { who: "barin", text: "Erê, ew aşpêj e. Ev jî dotmama min Roza ye. Ew keça apê min e." },
    { who: "roza", text: "Silav! Ez bi nasîna te kêfxweş bûm." },
    { who: "zerya", text: "Ez jî kêfxweş bûm." }
  ],
  "malbat-5": [
    { who: "ciyager", text: "Porê wê reş û dirêj e. Çavên wê şîn in. Ew kî ye?" },
    { who: "zerya", text: "Ew Rojîn e!" },
    { who: "ciyager", text: "Erê. Niha tu." },
    { who: "zerya", text: "Ew dirêj e. Porê wî kurt e. Ew kî ye?" },
    { who: "barin", text: "Ew Welat e!" },
    { who: "barin", text: "Porê min çi reng e?" },
    { who: "ciyager", text: "Porê te qehweyî ye." }
  ],
  "malbat-7": [
    { who: "ciyager", text: "Barîn, ez navan dizanim! Diya te Esmer e, bavê te Emîn e." },
    { who: "barin", text: "Rast e." },
    { who: "ciyager", text: "Xalê te Egîd e." },
    { who: "barin", text: "Na, Egîd apê min e. Xalê min Hogir e." },
    { who: "zerya", text: "Roza û Mazlûm pismam û dotmama te ne." },
    { who: "barin", text: "Erê. Navên dapîr û bapîrê min jî Zînê û Xelîl in." },
    { who: "ciyager", text: "Malbata te kesên baş in!" }
  ],
  "jiyana-1": [
    { who: "ogretmen", text: "Barîn, tu çi dixwazî?" },
    { who: "barin", text: "Ez avê dixwazim." },
    { who: "ogretmen", text: "Çiyager, tu diçî ku derê?" },
    { who: "ciyager", text: "Ez diçim pirtûkxaneyê. Pirtûkek min heye." },
    { who: "ogretmen", text: "Barîn, tu çi dixwî?" },
    { who: "barin", text: "Ez taştê dixwim û çayê vedixwim." },
    { who: "ogretmen", text: "Hûn îngilizî dizanin?" },
    { who: "herdu", text: "Erê, em îngilizî dizanin!" }
  ],
  "jiyana-2": [
    { who: "zerya", text: "Barîn, tu zû radibî!" },
    { who: "barin", text: "Erê, ez her sibeh zû radibim. Ez serçavên xwe dişom û taştê dixwim." },
    { who: "zerya", text: "Dapîr çi dike?" },
    { who: "barin", text: "Dapîr çayê vedixwe." },
    { who: "ciyager", text: "Beyanîbaş Barîn! Tu kengî tê zanîngehê?" },
    { who: "barin", text: "Ez û Zerya saet di heştan de bi hev re tên." }
  ],
  "jiyana-3": [
    { who: "barin", text: "Silav Rojîn! Hûn çi dikin?" },
    { who: "rojin", text: "Ez pirtûkê dixwînim. Welat dinivîse." },
    { who: "barin", text: "Bavê me çi dike?" },
    { who: "rojin", text: "Bavê me xwarinê çêdike. Dayik û bapîr li televîzyonê temaşe dikin." },
    { who: "barin", text: "Zarok çi dikin?" },
    { who: "rojin", text: "Zarok li hewşê dilîzin." }
  ],
  "jiyana-4": [
    { who: "barin", text: "Ez nan dikirim. Tu jî nan dikirî?" },
    { who: "ciyager", text: "Na, ez îro nan nakirim. Ez şîr dikirim." },
    { who: "firoskar", text: "Kerem bike, ev nanê te ye." },
    { who: "barin", text: "Spas. Çiyager, tu êvarê çi dikî?" },
    { who: "ciyager", text: "Ez dimeşim, şîvê çêdikim, paşê rûdinim û dixwînim." },
    { who: "barin", text: "Ez jî zû radikevim, ez westiyayî me." }
  ],
  "jiyana-5": [
    { who: "zerya", text: "Barîn, tu îro naçî zanîngehê?" },
    { who: "barin", text: "Na, ez naçim. Ez nexweş im." },
    { who: "zerya", text: "Tu çayê vedixwî?" },
    { who: "barin", text: "Erê, ez çayê vedixwim, lê qehweyê venaxwim." },
    { who: "ciyager", text: "Barîn, mamoste îro nayê. Îro ders tune ye." },
    { who: "barin", text: "Baş e, ez jî îro nayêm." }
  ],
  "jiyana-6": [
    { who: "ciyager", text: "Ez lênûskekê û du pênûsan dixwazim." },
    { who: "firoskar", text: "Tu jêbir jî dixwazî?" },
    { who: "ciyager", text: "Erê, jêbirek û rastkêşek jî." },
    { who: "barin", text: "Tu bi pênûsê dinivîsî?" },
    { who: "ciyager", text: "Erê, ez bi pênûsê dinivîsim. Tu?" },
    { who: "barin", text: "Ez bi pênûsê dinivîsim. Pênûstiraş heye?" },
    { who: "firoskar", text: "Na, pênûstiraş tune ye." }
  ],
  "jiyana-7": [
    { who: "ciyager", text: "Barîn, nexşe li ku ye?" },
    { who: "barin", text: "Nexşe li ser dîwarî ye." },
    { who: "ciyager", text: "Çend xwendekar li polê ne?" },
    { who: "barin", text: "Bîst xwendekar li polê ne. Kursîyek vala heye." },
    { who: "ogretmen", text: "Ez bi tebeşîrê li ser texteyî dinivîsim." },
    { who: "ciyager", text: "Zengil e! Ders xelas." }
  ],
  "jiyana-8": [
    { who: "zerya", text: "Çiyager, tu Barînê dibînî?" },
    { who: "ciyager", text: "Na, ez Barînê nabînim." },
    { who: "zerya", text: "Ez hevalan dibînim, lê Barîn ne li wir e." },
    { who: "ciyager", text: "Ha, ez Barînê dibînim! Ew nanî û sêvê dikire." },
    { who: "barin", text: "Silav! Hûn min dibînin?" },
    { who: "zerya", text: "Erê! Em zarokan jî dibînin, ew li parkê dilîzin." }
  ],
  "jiyana-9": [
    { who: "barin", text: "Îro yekşem e. Sibê duşem e, dersên min hene." },
    { who: "ciyager", text: "Duşem û sêşem dersên min jî hene. Tu çarşemê vala yî?" },
    { who: "barin", text: "Na, çarşemê dersa me ya anatomîyê heye. Pêncşemê ez vala me." },
    { who: "ciyager", text: "Ez jî pêncşemê vala me." },
    { who: "barin", text: "Pêncşemê em bi Zeryayê re diçin Mala Dengbêjan?" },
    { who: "ciyager", text: "Erê, dibe, fikreke baş e!" }
  ],
  "jiyana-10": [
    { who: "barin", text: "Dayê, tu îro dixebitî?" },
    { who: "dayik", text: "Erê, berbangê ez bi balafirê diçim Hewlêrê." },
    { who: "barin", text: "Tu kengî tê?" },
    { who: "dayik", text: "Nîvro ez têm Amedê. Berêvarê ez bêhna xwe vedidim." },
    { who: "barin", text: "Êvarê em bi hev re şîvê dixwin?" },
    { who: "dayik", text: "Erê. Şevê jî ez diçim Semsûrê." }
  ],
  "jiyana-11": [
    { who: "roza", text: "Îro bîst û yekê Adarê ye. Newroz pîroz be!" },
    { who: "barin", text: "Newroz li te jî pîroz be! Di biharê de kulîlk vedibin." },
    { who: "ciyager", text: "Adar, Nîsan û Gulan mehên biharê ne." },
    { who: "roza", text: "Di havînê de em diçin Wanê?" },
    { who: "barin", text: "Erê, di Tîrmehê de. Di havînê de hewa germ e." },
    { who: "ciyager", text: "Tebax jî pir germ e!" }
  ],
  "jiyana-12": [
    { who: "barin", text: "Di payîzê de pel zer dibin. Îro baran dibare." },
    { who: "welat", text: "Îlon, Cotmeh û Mijdar mehên payîzê ne." },
    { who: "nine", text: "Di zivistanê de hewa sar e. Ez ji we re cilên germ didirûm." },
    { who: "barin", text: "Di Rêbendanê de berf dibare?" },
    { who: "welat", text: "Erê, li Semsûrê carinan berf dibare." },
    { who: "nine", text: "Berfanbar, Rêbendan û Sibat mehên zivistanê ne." }
  ],
  "jiyana-13": [
    { who: "barin", text: "Çiyager, tu dereng mayî!" },
    { who: "ciyager", text: "Saet çend e?" },
    { who: "barin", text: "Saet neh kêm çaryek e." },
    { who: "ciyager", text: "Ders saet di nehan de dest pê dike. Ne dereng e!" },
    { who: "barin", text: "Rast e. Hê panzdeh deqe hene." }
  ],
  "jiyana-15": [
    { who: "zerya", text: "Barîn, sibê tu saet di çendan de radibî?" },
    { who: "barin", text: "Ez saet di şeşan de radibim. Duşem e, dersên min hene." },
    { who: "zerya", text: "Ez sibê naçim zanîngehê. Ez li malê dimînim." },
    { who: "barin", text: "Îro hewa sar e. Zivistan tê." },
    { who: "zerya", text: "Erê, niha Berfanbar e. Em di Rêbendanê de diçin Semsûrê?" },
    { who: "barin", text: "Erê! Dapîr ji me re cilên germ didirû." }
  ],
  "hobi-1": [
    { who: "barin", text: "Zerya, ez ji stranên kurdî pir hez dikim." },
    { who: "zerya", text: "Ez jî. Ev mêr kî ye?" },
    { who: "barin", text: "Ew dengbêj e. Dengê wî xweş e." },
    { who: "zerya", text: "Xaltîya te jî stranbêj e, ne wisa?" },
    { who: "barin", text: "Erê, xaltîya min Avesta stranbêj e. Şemîyê konsera wê heye." },
    { who: "zerya", text: "Di konserê de govend jî heye?" },
    { who: "barin", text: "Erê, govend jî heye!" }
  ],
  "hobi-2": [
    { who: "xalti", text: "Çiyager, tu li çi didî?" },
    { who: "ciyager", text: "Ez li tembûrê didim." },
    { who: "xalti", text: "Rojîn, tu jî?" },
    { who: "rojin", text: "Ez li piyanoyê didim. Welat li defê dide." },
    { who: "xalti", text: "Ez jî li gîtarê didim. Kî bilûrê bi kar tîne?" },
    { who: "ciyager", text: "Kes bilûrê bi kar naîne." }
  ],
  "hobi-3": [
    { who: "mazlum", text: "Em her yekşem futbolê dilîzin." },
    { who: "barin", text: "Hûn basketbolê jî dilîzin?" },
    { who: "ciyager", text: "Na, em basketbolê nalîzin. Gog li ku ye?" },
    { who: "mazlum", text: "Gog li wir e, li ber darê." },
    { who: "barin", text: "Ez ji voleybolê hez dikim. Zerya jî tenîsê dilîze." },
    { who: "ciyager", text: "Baş e. Maç dest pê dike!" }
  ],
  "hobi-4": [
    { who: "roza", text: "Ez her sibeh dibezim, hefteyê carekê jî avjenîyê dikim." },
    { who: "barin", text: "Tu werzişvan î?" },
    { who: "roza", text: "Na, ez nivîskar im. Lê ez ji werzişê hez dikim." },
    { who: "barin", text: "Ez bi duçerxeyê diçim zanîngehê." },
    { who: "roza", text: "Ew jî werziş e! Tu avjenîyê nakî?" },
    { who: "barin", text: "Na, ez avjenîyê nizanim." }
  ],
  "hobi-5": [
    { who: "rojin", text: "Ez îro diçim şanoyê. Tu jî tê?" },
    { who: "barin", text: "Ez diçim sînemayê. Fîlmekî baş heye." },
    { who: "rojin", text: "Li muzeyê jî pêşangehek heye." },
    { who: "barin", text: "Dans jî heye?" },
    { who: "rojin", text: "Erê, piştî şanoyê dans heye." },
    { who: "barin", text: "Baş e, em bi hev re diçin şanoyê!" }
  ],
  "hobi-6": [
    { who: "delal", text: "Barîn, tu çi dikî?" },
    { who: "barin", text: "Ez wêneyekî xêz dikim." },
    { who: "delal", text: "Tu wênesaz î!" },
    { who: "barin", text: "Na, ez ne wênesaz im. Tu çi dinivîsî?" },
    { who: "delal", text: "Ez helbestekê dinivîsim. Ez çîrokan jî dinivîsim." },
    { who: "barin", text: "Tu helbestvan î!" },
    { who: "delal", text: "Erê, ez nivîskar û helbestvan im." }
  ],
  "hobi-7": [
    { who: "xal", text: "Roza, tu çi dixwînî?" },
    { who: "roza", text: "Ez romanê dixwînim." },
    { who: "xal", text: "Ev kovara nû ye. Nivîsa min di vê kovarê de ye." },
    { who: "roza", text: "Pîroz be, keko! Çîroka min jî di kovarê de ye?" },
    { who: "xal", text: "Erê, li rûpela dawî ye." },
    { who: "roza", text: "Ez ji pirtûkxaneya Semsûrê jî hez dikim." }
  ],
  "hobi-8": [
    { who: "mazlum", text: "Hobîya te çi ye, Zerya?" },
    { who: "zerya", text: "Ez ji muzîkê hez dikim." },
    { who: "mazlum", text: "Çiyager, kêfa te ji çi re tê?" },
    { who: "ciyager", text: "Futbol bala min dikişîne." },
    { who: "barin", text: "Mazlûm, hobîya te çêkirina xwarinê ye!" },
    { who: "ciyager", text: "Xwarin pir xweş e, lê ez ji îsotê hez nakim!" }
  ],
  "hobi-9": [
    { who: "ciyager", text: "Şemîyê em futbolê dilîzin an voleybolê?" },
    { who: "barin", text: "Ez ji voleybolê hez dikim, lê şemîyê konsera xaltîya min heye." },
    { who: "ciyager", text: "Yekşemê çawa ye? Zerya û Delal jî tên." },
    { who: "barin", text: "Lê belê Zerya ji futbolê hez nake." },
    { who: "ciyager", text: "Baş e, em voleybolê dilîzin." },
    { who: "barin", text: "Paşê em çayê vedixwin!" }
  ],
  "hobi-10": [
    { who: "zerya", text: "Çiyager nayê?" },
    { who: "barin", text: "Na, ew nayê, ji ber ku ezmûna wî heye." },
    { who: "zerya", text: "Ez jî westiyayî me." },
    { who: "barin", text: "Lewma jî em îro naçin sînemayê." },
    { who: "zerya", text: "Ji ber vê yekê em bilêtên konsera Xaltîya Avestayê dikirin?" },
    { who: "barin", text: "Erê! Her wiha em ji Delalê re jî bilêtekê dikirin." }
  ],
  "hobi-12": [
    { who: "barin", text: "Xaltî, konser pir xweş bû!" },
    { who: "xalti", text: "Spas, Barîn. Hûn ji kîjan stranê hez dikin?" },
    { who: "zerya", text: "Ez ji strana serhildanê hez dikim." },
    { who: "ciyager", text: "Ez ji tembûrê hez dikim, ji ber ku dengê wê xweş e." },
    { who: "rojin", text: "Ez jî ji piyanoyê hez dikim!" },
    { who: "xalti", text: "Hefteya bê hûn diçin şanoyê an sînemayê?" },
    { who: "barin", text: "Em diçin şanoyê, lê belê Çiyager diçe maça futbolê!" }
  ],
  "hevi-1": [
    { who: "barin", text: "Were Çiyager, li vir rûne." },
    { who: "ciyager", text: "Ez li ser vê kursîyê rûnim?" },
    { who: "zerya", text: "Na, li ser wê kursîyê rûnene, ew şikestî ye! Rabe!" },
    { who: "ciyager", text: "Baş e, ez radibim." },
    { who: "barin", text: "Zerya, tu jî were, li vir rûne." },
    { who: "zerya", text: "Çiyager, here pêjgehê û çayê bîne." }
  ],
  "hevi-2": [
    { who: "ogretmen", text: "Çiyager, ji kerema xwe derî bigire." },
    { who: "ciyager", text: "Ez paceyê jî bigirim?" },
    { who: "ogretmen", text: "Na, paceyê negire. Hevalino, pirtûkên xwe vekin." },
    { who: "ogretmen", text: "Barîn, li texteyî binêre û hevokê bixwîne." },
    { who: "barin", text: "Baş e, mamoste." },
    { who: "ogretmen", text: "Niha hevokê binivîsin û guhdarî bikin." }
  ],
  "hevi-3": [
    { who: "mazlum", text: "Barîn, firingîyan bişo." },
    { who: "barin", text: "Baş e. Ez kêrê jî bidim te?" },
    { who: "mazlum", text: "Na, kêrê nede, ya min heye." },
    { who: "mazlum", text: "Rojîn, ji kerema xwe firaqan bîne." },
    { who: "rojin", text: "Kerem bike." },
    { who: "mazlum", text: "Niha bisekinin, xwarin hê ne amade ye." }
  ],
  "hevi-4": [
    { who: "barin", text: "Welat, deng neke! Dapîr radizê." },
    { who: "welat", text: "Ez dikarim li vir muzîkê guhdarî bikim?" },
    { who: "barin", text: "Na, li vir bi dengekî bilind guhdarî neke! Here hewşê." },
    { who: "ciyager", text: "Ez dikarim ji vî kekî bixwim?" },
    { who: "barin", text: "Na, kekê nexwe, ew ji bo Dapîrê ye." },
    { who: "welat", text: "Baş e, ez diçim hewşê. Tu neçe, li cem Dapîrê bimîne." }
  ],
  "hevi-5": [
    { who: "rojin", text: "Barîn, ez jî dixwazim li zanîngehê bixwînim." },
    { who: "barin", text: "Çi xweş e! Tu dixwazî çi bixwînî?" },
    { who: "rojin", text: "Ez dixwazim dîrokê bixwînim." },
    { who: "barin", text: "Tu dixwazî li Amedê bixwînî?" },
    { who: "rojin", text: "Na, ez naxwazim li Amedê bixwînim. Ez dixwazim li Wanê bixwînim." },
    { who: "barin", text: "Baş e. Ez dixwazim te li Wanê bibînim!" }
  ],
  "hevi-6": [
    { who: "zerya", text: "Newroz pîroz be! Hêvîya te çi ye, Çiyager?" },
    { who: "ciyager", text: "Ez dixwazim îspanyolî baştir hîn bibim." },
    { who: "roza", text: "Ez dixwazim pirtûkeke nû binivîsim." },
    { who: "barin", text: "Ez dixwazim çend rojan li cem Dapîrê bimînim." },
    { who: "zerya", text: "Ez jî dixwazim em hemû bi hev re li Kurdistanê bigerin!" },
    { who: "roza", text: "Hêvîyên xweş in!" }
  ],
  "hevi-7": [
    { who: "barin", text: "Îro hewa xweş e. Em biçin parkê?" },
    { who: "zerya", text: "Erê! Em ji Çiyagerî re jî bibêjin." },
    { who: "ciyager", text: "Baş e! Em voleybolê bilîzin." },
    { who: "barin", text: "Bila Delal jî were." },
    { who: "zerya", text: "Mazlûm jî tê?" },
    { who: "barin", text: "Na, ew li kar e. Çiyager, gogê bîne!" },
    { who: "ciyager", text: "Baş e. Werin, em biçin!" }
  ],
  "hevi-8": [
    { who: "zerya", text: "Bapîr, tu dizanî erebeyê biajoyî?" },
    { who: "bapir", text: "Erê, ez ajokar im. Ez dizanim biajom." },
    { who: "zerya", text: "Ez nizanim biajom, lê ez dizanim li piyanoyê bidim." },
    { who: "barin", text: "Bapîr, tu min hîn dikî?" },
    { who: "bapir", text: "Erê, sibê em biçin!" },
    { who: "barin", text: "Spas, Bapîr!" }
  ],
  "hevi-9": [
    { who: "barin", text: "Ez nikarim vê pirtûkê fêm bikim." },
    { who: "ciyager", text: "Ez dikarim alîkarîya te bikim." },
    { who: "barin", text: "Tu dikarî sibê werî?" },
    { who: "ciyager", text: "Na, sibê ez nikarim. Lê roja şemîyê ez dikarim." },
    { who: "barin", text: "Zerya jî dikare were." },
    { who: "ciyager", text: "Lê yekşemê pirtûkxane girtî ye, em nikarin werin." }
  ],
  "hevi-10": [
    { who: "barin", text: "Dayê, sibê ezmûna min heye. Divê ez îşev bixebitim." },
    { who: "dayik", text: "Baş e, lê divê tu şîvê jî bixwî." },
    { who: "barin", text: "Erê, ez niha dixwim." },
    { who: "dayik", text: "Divê tu zû rakevî. Xew pêwîst e, bê xew nabe!" },
    { who: "barin", text: "Ez saet di yazdehan de radikevim. Dibe?" },
    { who: "dayik", text: "Dibe. Şevbaş, keça min!" }
  ],
  "hevi-12": [
    { who: "nine", text: "Werin, werin! Rûnin." },
    { who: "barin", text: "Dapîr, em dikarin li vir rûnin?" },
    { who: "nine", text: "Erê. Solên xwe derxin û çayê vexwin." },
    { who: "ciyager", text: "Dapîr, ez dixwazim li gund bigerim." },
    { who: "nine", text: "Bila Rojîn jî bi te re were. Lê dereng nemînin!" },
    { who: "rojin", text: "Baş e, Dapîr. Divê em berî êvarê werin." },
    { who: "nine", text: "Here, keça min. Ez jî şîvê çêdikim." }
  ],
  "pedivi-1": [
    { who: "barin", text: "Rojbaş! Kîloya sêvan bi çiqasî ye?" },
    { who: "firoskar", text: "Bi şêst panotan e." },
    { who: "zerya", text: "Em du kîlo sêv dixwazin." },
    { who: "barin", text: "Na, em du kîlo naxwazin, kîloyek bes e." },
    { who: "zerya", text: "Mûz û porteqal jî hene?" },
    { who: "firoskar", text: "Erê, tirî û hirmî jî hene." },
    { who: "barin", text: "Ji kerema xwe kîloyek tirî jî bide." }
  ],
  "pedivi-2": [
    { who: "ciyager", text: "Binêre, zebeşên Amedê pir mezin in!" },
    { who: "barin", text: "Erê, zebeşên Amedê navdar in." },
    { who: "ciyager", text: "Hinar îro erzan in?" },
    { who: "firoskar", text: "Na, hinar îro biha ne. Mişmiş erzan in." },
    { who: "barin", text: "Em hêjîr û xox dikirin. Dapîr ji hêjîran hez dike." },
    { who: "ciyager", text: "Ez jî mişmişan dikirim." }
  ],
  "pedivi-3": [
    { who: "mazlum", text: "Ji bo dolmeyê divê em kartol, firingî û pîvaz bikirin." },
    { who: "barin", text: "Sîr û îsot jî?" },
    { who: "mazlum", text: "Erê, îsota tûj jî." },
    { who: "barin", text: "Em gizêr jî dikirin?" },
    { who: "mazlum", text: "Na, gizêr ji bo Kîvroşkê ye!" },
    { who: "barin", text: "Ha ha! Em xiyar jî dikirin, ji bo seleteyê." }
  ],
  "pedivi-4": [
    { who: "nine", text: "Em ji firinê nan dikirin." },
    { who: "barin", text: "Dapîr, hûn nanî li malê napêjin?" },
    { who: "nine", text: "Na, em niha nanî napêjin. Em penêr û hêkan jî dikirin." },
    { who: "barin", text: "Şîr jî dikirin?" },
    { who: "nine", text: "Erê, şîr jî." },
    { who: "barin", text: "Goşt?" },
    { who: "nine", text: "Na, em goşt nakirin. Li malê heye." }
  ],
  "pedivi-5": [
    { who: "mazlum", text: "Kerem bikin, birinc û mast." },
    { who: "ciyager", text: "Ez mast bi şekir dixwim." },
    { who: "barin", text: "Bi şekir? Ez mast bi şekir naxwim!" },
    { who: "mazlum", text: "Xwê jî li ser maseyê ye." },
    { who: "barin", text: "Zeytûn jî hene?" },
    { who: "mazlum", text: "Erê, zeytûn û nan jî hene." }
  ],
  "pedivi-6": [
    { who: "ciyager", text: "Ev zebeş bi çiqasî ye?" },
    { who: "firoskar", text: "Bi sed panotan e." },
    { who: "ciyager", text: "Ev pir biha ye! Zebeşê biçûk erzan e?" },
    { who: "firoskar", text: "Erê, zebeşê biçûk bi şêst panotan e." },
    { who: "ciyager", text: "Baş e, ez zebeşê biçûk dikirim. Kerem bike, pere." },
    { who: "firoskar", text: "Spas." }
  ],
  "pedivi-7": [
    { who: "zerya", text: "Lîsteya min ev e: kîloyek sêv, kîloyek kartol û nan." },
    { who: "dikandar", text: "Kerem bike." },
    { who: "zerya", text: "Sêv çiqas e?" },
    { who: "dikandar", text: "Kîloya sêvan bi şêst panotan e. Kartol bi sî panotan e." },
    { who: "zerya", text: "Tu penêr jî difiroşî?" },
    { who: "dikandar", text: "Na, penêr tune ye." },
    { who: "zerya", text: "Hemû bi hev re çiqas dike?" },
    { who: "dikandar", text: "Bi nan re sed û deh panot." }
  ],
  "pedivi-8": [
    { who: "welat", text: "Sarinc li vir e, firin jî li wir e." },
    { who: "zerya", text: "Cilşo li ku ye?" },
    { who: "welat", text: "Cilşo li serşokê ye. Firaqşo tune ye." },
    { who: "barin", text: "Em firaqşoyekê dikirin?" },
    { who: "zerya", text: "Na, em nakirin. Pereyê me kêm e!" },
    { who: "welat", text: "Lê sobe û tozmij hene." }
  ],
  "pedivi-9": [
    { who: "zerya", text: "Em televîzyonekê dikirin?" },
    { who: "barin", text: "Na, em kêm li televîzyonê temaşe dikin. Em guh didin radyoyê." },
    { who: "zerya", text: "Kompîtura min kevn e." },
    { who: "barin", text: "Lembeyek jî divê." },
    { who: "firoskar", text: "Ev lembe nû û erzan e." },
    { who: "zerya", text: "Baş e, em vê lembeyê dikirin." }
  ],
  "pedivi-10": [
    { who: "nine", text: "Barîn, vî fîstanî li xwe bike." },
    { who: "barin", text: "Fîstan şîn û xweşik e!" },
    { who: "rojin", text: "Dapîr, ez kurtek û pantolekî dixwazim." },
    { who: "nine", text: "Baş e. Ez ji bo bapîrê we jî paltoyekî didirûm." },
    { who: "rojin", text: "Sakoyê bavê min jî amade ye?" },
    { who: "nine", text: "Erê, sako û qazax amade ne." }
  ],
  "pedivi-11": [
    { who: "zerya", text: "Li Wanê berf heye. Divê em şal û lepikan bibin." },
    { who: "barin", text: "Ez kum û goreyan jî dibim." },
    { who: "zerya", text: "Sol jî divê." },
    { who: "barin", text: "Ez şimikan jî dibim." },
    { who: "zerya", text: "Şimik? Li Wanê? Hewa pir sar e!" },
    { who: "barin", text: "Ji bo otelê ne!" }
  ],
  "pedivi-12": [
    { who: "zerya", text: "Em dîwaran bi çi rengî boyax dikin?" },
    { who: "barin", text: "Ez rengê şîn dixwazim." },
    { who: "welat", text: "Spî baştir e." },
    { who: "zerya", text: "Ez kesk dixwazim!" },
    { who: "welat", text: "Baş e. Ode spî, pêjgeh kesk, serşok şîn." },
    { who: "barin", text: "Lê sor û reş na!" }
  ],
  "pedivi-13": [
    { who: "ciyager", text: "Amed ji Mêrdînê mezintir e." },
    { who: "zerya", text: "Wan ji Amedê sartir e?" },
    { who: "barin", text: "Erê, Wan sartir e. Amed germtir e." },
    { who: "ciyager", text: "Gola Wanê pir dirêj e!" },
    { who: "zerya", text: "Bilêta min ji ya te bihatir e, Çiyager." },
    { who: "ciyager", text: "Ji ber ku cihê te li pêş e!" }
  ],
  "pedivi-14": [
    { who: "bapir", text: "Di vê malê de kî herî biçûk e?" },
    { who: "barin", text: "Ez herî biçûk im." },
    { who: "rojin", text: "Bapîr herî mezin e!" },
    { who: "bapir", text: "Erê. Xwarina kê xweştirîn e?" },
    { who: "barin", text: "Xwarina Mazlûmî. Ew aşpêjê herî baş e." },
    { who: "rojin", text: "Sûka herî erzan sûka Semsûrê ye!" },
    { who: "bapir", text: "Rast e." }
  ],
  "pedivi-17": [
    { who: "rojin", text: "Mala we pîroz be! Ev sêv û hirmî ji bo we ne." },
    { who: "welat", text: "Ev lembe jî ji bo we ye." },
    { who: "zerya", text: "Spas! Pêjgeha kesk ji serşoka şîn xweşiktir e?" },
    { who: "barin", text: "Na, serşoka şîn herî xweşik e!" },
    { who: "welat", text: "Na, odeya spî baştirîn e!" },
    { who: "rojin", text: "Hemû xweşik in!" }
  ],
  "levegerin-1": [
    { who: "bav", text: "Ez rojnameyê dixwînim. Nivîsa xalê te Hogir di rojnameyê de ye." },
    { who: "barin", text: "Nivîs dirêj e?" },
    { who: "bav", text: "Na, kurt e." },
    { who: "barin", text: "Ez ji Dayê re nameyekê dinivîsim. Ew îro li Hewlêrê ye." },
    { who: "roza", text: "Nameya te xweş e! Ez nivîskar im, ez dizanim." },
    { who: "barin", text: "Spas, Roza!" }
  ],
  "levegerin-2": [
    { who: "zerya", text: "Barîn, sibê ez li dibistanê dersa xwe ya dawî didim. Îşev tu xwendekara min î?" },
    { who: "barin", text: "Erê, mamoste Zerya!" },
    { who: "zerya", text: "Alfabeya kurdî çend tîp e?" },
    { who: "barin", text: "Alfabeya kurdî sî û yek tîp e." },
    { who: "zerya", text: "Rast e. Ev peyv nû ye: zanîngeh. Niha vê hevokê bixwîne." },
    { who: "barin", text: "“Em li zanîngeha Amedê tibê dixwînin.”" },
    { who: "zerya", text: "Aferin! Tu xwendekareke baş î." }
  ],
  "levegerin-3": [
    { who: "xal", text: "Ji kerema xwe, xwe bide nasîn." },
    { who: "roza", text: "Navê min Roza ye. Ez ji Semsûrê me." },
    { who: "xal", text: "Tu li ku dijî?" },
    { who: "roza", text: "Ez li Dîlokê dijîm." },
    { who: "xal", text: "Tu çend salî yî?" },
    { who: "roza", text: "Ez bîst û pênc salî me." },
    { who: "xal", text: "Tu çi karî dikî?" },
    { who: "roza", text: "Ez nivîskar im. Ez çîrok û helbestan dinivîsim." }
  ],
  "levegerin-4": [
    { who: "xal", text: "Avesta, tu bi çend zimanan dizanî?" },
    { who: "xalti", text: "Ez bi sê zimanan dizanim, lê ez bi kurdî distrêm." },
    { who: "xal", text: "Tu zewicî yî?" },
    { who: "xalti", text: "Erê, ez zewicî me. Du zarokên min hene." },
    { who: "xal", text: "Hobîya te çi ye?" },
    { who: "xalti", text: "Hobîya min xwendin e." },
    { who: "xal", text: "Guhdarino, hejmara telefona radyoya me ev e." }
  ],
  "levegerin-5": [
    { who: "nine", text: "Îşev ez ji we re çîroka Kawayî û Dehaqî dibêjim." },
    { who: "rojin", text: "Dehaq kî ye?" },
    { who: "nine", text: "Dehaq padîşahekî zalim e. Li ser milên wî du mar hene. Mar her roj du ciwan dixwaze." },
    { who: "welat", text: "Kawa kî ye?" },
    { who: "nine", text: "Kawa hesinkar e. Kawa û gel li dijî Dehaqî radibin. Dehaq dikeve û gel azad dibe." },
    { who: "barin", text: "Paşê çi dibe?" },
    { who: "nine", text: "Wê şevê li ser çiyayan agir vêdikeve." },
    { who: "rojin", text: "Ew agir agirê Newrozê ye!" }
  ],
  "levegerin-6": [
    { who: "zerya", text: "Barîn, tu saet di çendan de radibî?" },
    { who: "barin", text: "Ez saet di şeşan de radibim." },
    { who: "zerya", text: "Tu ji çi hez dikî?" },
    { who: "barin", text: "Ez ji xwendinê hez dikim, lê belê ez ji avjenîyê hez nakim." },
    { who: "zerya", text: "Tu çi dixwazî?" },
    { who: "barin", text: "Ez dixwazim bi îspanyolî baş biaxivim. Divê em her roj bixwînin." },
    { who: "zerya", text: "Îspanyolîya te îro ji duh baştir e!" },
    { who: "barin", text: "Spas! Îspanyolî ji bo min zimanekî xweş e." }
  ]
};

export default SCENES;
