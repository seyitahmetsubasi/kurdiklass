// Qad (Kurdizan): alıştırmaların hemûyan ji belgeya "KurdiKlass cümle kurma alıştırmaları"
// (Seyit Ahmet kontrol kir, 2026-12-26). Bi destan neguherîne: belge çavkanî ye.
// k: 'build' (Hevokê ava bike) an 'transform' (Hevokê veguherîne).
// tr: wergera tirkî ji belgeyê; en: wergera îngilîzî (Claude).
const QAD_ITEMS = {
 "alfabe": [
  {
   "k": "build",
   "ku": "Cemed sar e.",
   "tr": "Buz soğuktur.",
   "en": "Ice is cold.",
   "extra": [
    "germ"
   ]
  },
  {
   "k": "build",
   "ku": "Bilbil xweşik e.",
   "tr": "Bülbül güzeldir.",
   "en": "The nightingale is beautiful.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Çay sar e.",
   "ku": "Çay ne sar e.",
   "tr": "Çay soğuk değil.",
   "en": "The tea is not cold.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ferheng qehweyî ye.",
   "tr": "Sözlük kahverengidir.",
   "en": "The dictionary is brown.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Gore rengorengo ne.",
   "tr": "Çoraplar rengârenk.",
   "en": "The socks are colourful.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Çoğul yap",
   "given": "Ev hesp e.",
   "ku": "Ev hesp in.",
   "tr": "Bunlar at.",
   "en": "These are horses.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Îsot tûj e.",
   "tr": "Biber acıdır.",
   "en": "The pepper is hot.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Ev lembe ye.",
   "tr": "Bu lambadır.",
   "en": "This is a lamp.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ker biçûk e.",
   "ku": "Ker ne biçûk e.",
   "tr": "Eşek küçük değil.",
   "en": "The donkey is not small.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Nan germ e.",
   "tr": "Ekmek sıcaktır.",
   "en": "The bread is warm.",
   "extra": [
    "sar"
   ]
  },
  {
   "k": "build",
   "ku": "Ev masî ne.",
   "tr": "Bunlar balık.",
   "en": "These are fish.",
   "extra": [
    "in"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Pisîk reş e.",
   "ku": "Pisîk ne reş e.",
   "tr": "Kedi siyah değil.",
   "en": "The cat is not black.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Şêr xurt e.",
   "tr": "Aslan güçlüdür.",
   "en": "The lion is strong.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Ev stêrk in.",
   "tr": "Bunlar yıldız.",
   "en": "These are stars.",
   "extra": [
    "ne"
   ]
  },
  {
   "k": "transform",
   "task": "Çoğul yap",
   "given": "Ev rovî ye.",
   "ku": "Ev rovî ne.",
   "tr": "Bunlar tilki.",
   "en": "These are foxes.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Xiyar kesk e.",
   "tr": "Salatalık yeşildir.",
   "en": "The cucumber is green.",
   "extra": [
    "sor"
   ]
  },
  {
   "k": "build",
   "ku": "Nivîn nerm in.",
   "tr": "Yataklar yumuşak.",
   "en": "The beds are soft.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Gûz nerm in.",
   "ku": "Gûz ne nerm in.",
   "tr": "Cevizler yumuşak değil.",
   "en": "The walnuts are not soft.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ev dapîra min e.",
   "tr": "Bu benim ninem.",
   "en": "This is my grandmother.",
   "extra": [
    "dapîrê"
   ]
  },
  {
   "k": "build",
   "ku": "Ev bapîrê min e.",
   "tr": "Bu benim dedem.",
   "en": "This is my grandfather.",
   "extra": [
    "bapîra"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Agir sar e.",
   "ku": "Agir ne sar e.",
   "tr": "Ateş soğuk değil.",
   "en": "The fire is not cold.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Çoğul yap",
   "given": "Ev werdek e.",
   "ku": "Ev werdek in.",
   "tr": "Bunlar ördek.",
   "en": "These are ducks.",
   "accept": []
  }
 ],
 "silavdan": [
  {
   "k": "build",
   "ku": "Na, ez ne birçî me.",
   "tr": "Hayır, aç değilim.",
   "en": "No, I am not hungry.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "build",
   "ku": "Tu birçî yî?",
   "tr": "Aç mısın?",
   "en": "Are you hungry?",
   "extra": [
    "î"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez birçî me.",
   "ku": "Ez ne birçî me.",
   "tr": "Aç değilim.",
   "en": "I am not hungry.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez westiyayî me.",
   "tr": "Yorgunum.",
   "en": "I am tired.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "build",
   "ku": "Bi xatirê te.",
   "tr": "Hoşça kal.",
   "en": "Goodbye.",
   "extra": [
    "min"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu, soru yap",
   "given": "Ez westiyayî me.",
   "ku": "Tu westiyayî yî?",
   "tr": "Yorgun musun?",
   "en": "Are you tired?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Niha sibeh e, ne êvar e.",
   "tr": "Şimdi sabah, akşam değil.",
   "en": "It is morning now, not evening.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Saet heftê sibehê ye.",
   "tr": "Saat sabah yedi.",
   "en": "It is seven in the morning.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Niha êvar e.",
   "ku": "Niha ne êvar e.",
   "tr": "Şimdi akşam değil.",
   "en": "It is not evening now.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Êvarbaş Barîn, tu westiyayî yî?",
   "tr": "İyi akşamlar Barîn, yorgun musun?",
   "en": "Good evening Barîn, are you tired?",
   "extra": [
    "me"
   ]
  },
  {
   "k": "build",
   "ku": "Şevbaş Zerya, bi xatirê te.",
   "tr": "İyi geceler Zerya, hoşça kal.",
   "en": "Good night Zerya, goodbye.",
   "extra": [
    "Oxir"
   ]
  },
  {
   "k": "transform",
   "task": "Akşam için söyle",
   "given": "Beyanîbaş Zerya.",
   "ku": "Êvarbaş Zerya.",
   "tr": "İyi akşamlar Zerya.",
   "en": "Good evening Zerya.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Erê, ez westiyayî me.",
   "tr": "Evet, yorgunum.",
   "en": "Yes, I am tired.",
   "extra": [
    "yî"
   ]
  },
  {
   "k": "build",
   "ku": "Çiyager, tu westiyayî yî?",
   "tr": "Çiyager, yorgun musun?",
   "en": "Çiyager, are you tired?",
   "extra": [
    "me"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez westiyayî me.",
   "ku": "Ez ne westiyayî me.",
   "tr": "Yorgun değilim.",
   "en": "I am not tired.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Gece için söyle",
   "given": "Rojbaş mamoste.",
   "ku": "Şevbaş mamoste.",
   "tr": "İyi geceler öğretmenim.",
   "en": "Good night, teacher.",
   "accept": []
  }
 ],
 "hevnasin": [
  {
   "k": "build",
   "ku": "Navê min Delal e.",
   "tr": "Benim adım Delal.",
   "en": "My name is Delal.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Ez ji Amedê me.",
   "tr": "Ben Amedliyim.",
   "en": "I am from Amed.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu, soru yap",
   "given": "Ez ji Semsûrê me.",
   "ku": "Tu ji Semsûrê yî?",
   "tr": "Sen Semsûrlu musun?",
   "en": "Are you from Semsûr?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez jî baş im.",
   "tr": "Ben de iyiyim.",
   "en": "I am fine too.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Kerem bike, ev çaya te ye.",
   "tr": "Buyur, bu senin çayın.",
   "en": "Here you are, this is your tea.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Em",
   "given": "Ez kêfxweş im.",
   "ku": "Em kêfxweş in.",
   "tr": "Mutluyuz.",
   "en": "We are happy.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ew mamosteya me ye.",
   "tr": "O bizim öğretmenimiz.",
   "en": "She is our teacher.",
   "extra": [
    "mamosteyê"
   ]
  },
  {
   "k": "build",
   "ku": "Pênûsa te sor e.",
   "tr": "Senin kalemin kırmızı.",
   "en": "Your pen is red.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ev pirtûk kevn e.",
   "ku": "Ev pirtûk ne kevn e.",
   "tr": "Bu kitap eski değil.",
   "en": "This book is not old.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Tu ji ku derê yî?",
   "tr": "Nerelisin?",
   "en": "Where are you from?",
   "extra": [
    "î"
   ]
  },
  {
   "k": "build",
   "ku": "Ev pirtûka me ye.",
   "tr": "Bu bizim kitabımız.",
   "en": "This is our book.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap",
   "given": "Navê min Barîn e.",
   "ku": "Navê te çi ye?",
   "tr": "Senin adın ne?",
   "en": "What is your name?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Amed bajarekî mezin e.",
   "tr": "Amed büyük bir şehir.",
   "en": "Amed is a big city.",
   "extra": [
    "bajareke"
   ]
  },
  {
   "k": "build",
   "ku": "Em li vir kêfxweş in.",
   "tr": "Burada mutluyuz.",
   "en": "We are happy here.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Em",
   "given": "Ez baş im, spas.",
   "ku": "Em baş in, spas.",
   "tr": "İyiyiz, teşekkürler.",
   "en": "We are fine, thanks.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Pirtûk nû ye.",
   "ku": "Pirtûk ne nû ye.",
   "tr": "Kitap yeni değil.",
   "en": "The book is not new.",
   "accept": []
  }
 ],
 "karupise": [
  {
   "k": "build",
   "ku": "Ez sê sêvan dixwazim.",
   "tr": "Üç elma istiyorum.",
   "en": "I want three apples.",
   "extra": [
    "dixwazî"
   ]
  },
  {
   "k": "build",
   "ku": "Ez tenê sêvekê dixwazim.",
   "tr": "Sadece bir elma istiyorum.",
   "en": "I only want one apple.",
   "extra": [
    "du"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez du sêvan dixwazim.",
   "ku": "Ez du sêvan naxwazim.",
   "tr": "İki elma istemiyorum.",
   "en": "I don't want two apples.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Em heşt kes in.",
   "tr": "Sekiz kişiyiz.",
   "en": "We are eight people.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Ev kursî şikestî ye.",
   "tr": "Bu sandalye kırık.",
   "en": "This chair is broken.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap (kaç?)",
   "given": "Li vir heft kursî hene.",
   "ku": "Li vir çend kursî hene?",
   "tr": "Burada kaç sandalye var?",
   "en": "How many chairs are there here?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Di vê polê de bîst xwendekar hene.",
   "tr": "Bu sınıfta yirmi öğrenci var.",
   "en": "There are twenty students in this class.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "build",
   "ku": "Li beşa wê heftê xwendekar hene.",
   "tr": "Onun bölümünde yetmiş öğrenci var.",
   "en": "There are seventy students in her department.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap (kaç?)",
   "given": "Bîst xwendekar hene.",
   "ku": "Çend xwendekar hene?",
   "tr": "Kaç öğrenci var?",
   "en": "How many students are there?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ew çi karî dike?",
   "tr": "O ne iş yapıyor?",
   "en": "What does he do for a living?",
   "extra": [
    "dikî"
   ]
  },
  {
   "k": "build",
   "ku": "Rojîn karker e.",
   "tr": "Rojîn işçi.",
   "en": "Rojîn is a worker.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez karker im.",
   "ku": "Ez ne karker im.",
   "tr": "İşçi değilim.",
   "en": "I am not a worker.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Nexweşxane pir mezin e.",
   "tr": "Hastane çok büyük.",
   "en": "The hospital is very big.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Dikan vekirî ye.",
   "tr": "Dükkân açık.",
   "en": "The shop is open.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Dibistan nû ye.",
   "ku": "Dibistan ne nû ye.",
   "tr": "Okul yeni değil.",
   "en": "The school is not new.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Erê, du kursî hene.",
   "tr": "Evet, iki sandalye var.",
   "en": "Yes, there are two chairs.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "build",
   "ku": "Na, av tune ye.",
   "tr": "Hayır, su yok.",
   "en": "No, there is no water.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Li vir nan heye.",
   "ku": "Li vir nan tune ye.",
   "tr": "Burada ekmek yok.",
   "en": "There is no bread here.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez li zanîngehê dixwînim.",
   "tr": "Üniversitede okuyorum.",
   "en": "I study at the university.",
   "extra": [
    "dixwînî"
   ]
  },
  {
   "k": "build",
   "ku": "Deh mamoste hene.",
   "tr": "On öğretmen var.",
   "en": "There are ten teachers.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu, soru yap",
   "given": "Ez li zanîngehê dixwînim.",
   "ku": "Tu li zanîngehê dixwînî?",
   "tr": "Üniversitede mi okuyorsun?",
   "en": "Do you study at the university?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez li Semsûrê li kargehekê dixebitim.",
   "tr": "Semsûr’da bir fabrikada çalışıyorum.",
   "en": "I work at a factory in Semsûr.",
   "extra": [
    "dixebite"
   ]
  },
  {
   "k": "build",
   "ku": "Sî û pênc karker hene.",
   "tr": "Otuz beş işçi var.",
   "en": "There are thirty-five workers.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Ew",
   "given": "Ez li dibistanê dixebitim.",
   "ku": "Ew li dibistanê dixebite.",
   "tr": "O okulda çalışıyor.",
   "en": "He works at the school.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Soru yap (kaç?)",
   "given": "Li zanîngehê sed xwendekar hene.",
   "ku": "Li zanîngehê çend xwendekar hene?",
   "tr": "Üniversitede kaç öğrenci var?",
   "en": "How many students are there at the university?",
   "accept": []
  }
 ],
 "malbat": [
  {
   "k": "build",
   "ku": "Ev birayê min Welat e.",
   "tr": "Bu benim erkek kardeşim Welat.",
   "en": "This is my brother Welat.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Malbata te mezin e.",
   "tr": "Ailen büyük.",
   "en": "Your family is big.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Bira → xwişk",
   "given": "Ev birayê min e.",
   "ku": "Ev xwişka min e.",
   "tr": "Bu benim kız kardeşim.",
   "en": "This is my sister.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ew diya bavê min e.",
   "tr": "O, babamın annesi.",
   "en": "She is my father's mother.",
   "extra": [
    "bava"
   ]
  },
  {
   "k": "build",
   "ku": "Ew keç e, ne kur e.",
   "tr": "O kız, oğlan değil.",
   "en": "She is a girl, not a boy.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Dapîr → bapîr",
   "given": "Ev dapîra min e.",
   "ku": "Ev bapîrê min e.",
   "tr": "Bu benim dedem.",
   "en": "This is my grandfather.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ev apê min Egîd e.",
   "tr": "Bu benim amcam Egîd.",
   "en": "This is my uncle Egîd (father's brother).",
   "extra": [
    "apa"
   ]
  },
  {
   "k": "build",
   "ku": "Ew birayê diya min e.",
   "tr": "O, annemin erkek kardeşi.",
   "en": "He is my mother's brother.",
   "extra": [
    "bavê"
   ]
  },
  {
   "k": "transform",
   "task": "Ap → met",
   "given": "Ev apê min e.",
   "ku": "Ev meta min e.",
   "tr": "Bu benim halam.",
   "en": "This is my aunt (father's sister).",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ew pismamê min Mazlûm e.",
   "tr": "O, amcamın oğlu Mazlûm.",
   "en": "He is my cousin Mazlûm (uncle's son).",
   "extra": [
    "pismama"
   ]
  },
  {
   "k": "build",
   "ku": "Ev dotmama min Roza ye.",
   "tr": "Bu, amcamın kızı Roza.",
   "en": "This is my cousin Roza (uncle's daughter).",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Pismam → dotmam",
   "given": "Ew pismamê min e.",
   "ku": "Ew dotmama min e.",
   "tr": "O, amcamın kızı.",
   "en": "She is my cousin (uncle's daughter).",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Porê wî kurt e.",
   "tr": "Onun (Welat’ın) saçı kısa.",
   "en": "His (Welat's) hair is short.",
   "extra": [
    "wê"
   ]
  },
  {
   "k": "build",
   "ku": "Porê te qehweyî ye.",
   "tr": "Senin saçın kahverengi.",
   "en": "Your hair is brown.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Rojîn",
   "given": "Porê min reş e.",
   "ku": "Porê wê reş e.",
   "tr": "Onun saçı siyah.",
   "en": "Her hair is black.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ev diya min e.",
   "tr": "Bu benim annem.",
   "en": "This is my mother.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Xwişkeke min heye.",
   "tr": "Bir kız kardeşim var.",
   "en": "I have a sister.",
   "extra": [
    "hene"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap",
   "given": "Navê wê Esmer e.",
   "ku": "Navê wê çi ye?",
   "tr": "Onun adı ne?",
   "en": "What is her name?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Diya te Esmer e.",
   "tr": "Senin annen Esmer.",
   "en": "Your mother is Esmer.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Navên dapîr û bapîrê min Zînê û Xelîl in.",
   "tr": "Ninemle dedemin adları Zînê ve Xelîl.",
   "en": "My grandmother's and grandfather's names are Zînê and Xelîl.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Xal → xaltî",
   "given": "Ev xalê min e.",
   "ku": "Ev xaltîya min e.",
   "tr": "Bu benim teyzem.",
   "en": "This is my aunt (mother's sister).",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Min → te, soru yap",
   "given": "Ev bavê min e.",
   "ku": "Ev bavê te ye?",
   "tr": "Bu senin baban mı?",
   "en": "Is this your father?",
   "accept": []
  }
 ],
 "jiyana": [
  {
   "k": "build",
   "ku": "Ez diçim pirtûkxaneyê.",
   "tr": "Kütüphaneye gidiyorum.",
   "en": "I am going to the library.",
   "extra": [
    "diçî"
   ]
  },
  {
   "k": "build",
   "ku": "Ez taştê dixwim û çayê vedixwim.",
   "tr": "Kahvaltı yapıyorum ve çay içiyorum.",
   "en": "I have breakfast and drink tea.",
   "extra": [
    "vedixwe"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu, soru yap",
   "given": "Ez avê dixwazim.",
   "ku": "Tu avê dixwazî?",
   "tr": "Su istiyor musun?",
   "en": "Do you want water?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez serçavên xwe dişom.",
   "tr": "Yüzümü yıkıyorum.",
   "en": "I wash my face.",
   "extra": [
    "dişo"
   ]
  },
  {
   "k": "build",
   "ku": "Dapîr çayê vedixwe.",
   "tr": "Nine çay içiyor.",
   "en": "Grandma drinks tea.",
   "extra": [
    "vedixwim"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Barîn",
   "given": "Ez her sibeh zû radibim.",
   "ku": "Barîn her sibeh zû radibe.",
   "tr": "Barîn her sabah erken kalkıyor.",
   "en": "Barîn gets up early every morning.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Bavê me xwarinê çêdike.",
   "tr": "Babamız yemek yapıyor.",
   "en": "Our father is making food.",
   "extra": [
    "çêdikim"
   ]
  },
  {
   "k": "build",
   "ku": "Dayik û bapîr li televîzyonê temaşe dikin.",
   "tr": "Annem ve dedem televizyon izliyor.",
   "en": "Mum and grandpa are watching television.",
   "extra": [
    "dike"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Em",
   "given": "Ez pirtûkê dixwînim.",
   "ku": "Em pirtûkê dixwînin.",
   "tr": "Kitabı okuyoruz.",
   "en": "We are reading the book.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez îro nanî nakirim.",
   "tr": "Bugün ekmek almıyorum.",
   "en": "I am not buying bread today.",
   "extra": [
    "nakire"
   ]
  },
  {
   "k": "build",
   "ku": "Ez dimeşim, paşê rûdinim û dixwînim.",
   "tr": "Yürüyorum, sonra oturup okuyorum.",
   "en": "I walk, then I sit down and read.",
   "extra": [
    "rûdine"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Çiyager",
   "given": "Ez şîrî dikirim.",
   "ku": "Çiyager şîrî dikire.",
   "tr": "Çiyager süt alıyor.",
   "en": "Çiyager is buying milk.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez çayê vedixwim, lê qehweyê venaxwim.",
   "tr": "Çay içiyorum ama kahve içmiyorum.",
   "en": "I drink tea, but I don't drink coffee.",
   "extra": [
    "venaxwe"
   ]
  },
  {
   "k": "build",
   "ku": "Mamoste îro nayê.",
   "tr": "Öğretmen bugün gelmiyor.",
   "en": "The teacher is not coming today.",
   "extra": [
    "nayêm"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Çiyager rojnameyê dixwîne.",
   "ku": "Çiyager rojnameyê naxwîne.",
   "tr": "Çiyager gazeteyi okumuyor.",
   "en": "Çiyager does not read the newspaper.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez lênûskekê û du pênûsan dixwazim.",
   "tr": "Bir defter ve iki kalem istiyorum.",
   "en": "I want a notebook and two pens.",
   "extra": [
    "pênûs"
   ]
  },
  {
   "k": "build",
   "ku": "Tu jêbir jî dixwazî?",
   "tr": "Silgi de istiyor musun?",
   "en": "Do you want an eraser too?",
   "extra": [
    "dixwazim"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Pênûstiraş heye.",
   "ku": "Pênûstiraş tune ye.",
   "tr": "Kalemtıraş yok.",
   "en": "There is no pencil sharpener.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Nexşe li ser dîwarî ye.",
   "tr": "Harita duvarda.",
   "en": "The map is on the wall.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Kursîyeke vala heye.",
   "tr": "Boş bir sandalye var.",
   "en": "There is an empty chair.",
   "extra": [
    "hene"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Mamoste",
   "given": "Ez bi tebeşîrê li ser texteyî dinivîsim.",
   "ku": "Mamoste bi tebeşîrê li ser texteyî dinivîse.",
   "tr": "Öğretmen tebeşirle tahtaya yazıyor.",
   "en": "The teacher writes on the board with chalk.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez hevalan dibînim.",
   "tr": "Arkadaşları görüyorum.",
   "en": "I see the friends.",
   "extra": [
    "heval"
   ]
  },
  {
   "k": "build",
   "ku": "Ew nanî û sêvê dikire.",
   "tr": "O, ekmeği ve elmayı alıyor.",
   "en": "She buys the bread and the apple.",
   "extra": [
    "nan"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez Barînê dibînim.",
   "ku": "Ez Barînê nabînim.",
   "tr": "Barîn’i görmüyorum.",
   "en": "I don't see Barîn.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Pêncşemê ez vala me.",
   "tr": "Perşembe boşum.",
   "en": "I am free on Thursday.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "build",
   "ku": "Çarşemê dersa me ya anatomîyê heye.",
   "tr": "Çarşamba anatomi dersimiz var.",
   "en": "On Wednesday we have our anatomy class.",
   "extra": [
    "hene"
   ]
  },
  {
   "k": "transform",
   "task": "“Sibê” ile söyle",
   "given": "Îro yekşem e.",
   "ku": "Sibê duşem e.",
   "tr": "Yarın pazartesi.",
   "en": "Tomorrow is Monday.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Berbangê ez bi balafirê diçim Hewlêrê.",
   "tr": "Şafakta uçakla Hewlêr’e gidiyorum.",
   "en": "At dawn I fly to Hewlêr.",
   "extra": [
    "diçe"
   ]
  },
  {
   "k": "build",
   "ku": "Êvarê em bi hev re şîvê dixwin.",
   "tr": "Akşam birlikte akşam yemeği yiyoruz.",
   "en": "In the evening we have dinner together.",
   "extra": [
    "dixwim"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Dayik",
   "given": "Nîvro ez têm Amedê.",
   "ku": "Nîvro dayik tê Amedê.",
   "tr": "Öğlen annem Amed’e geliyor.",
   "en": "At noon mum comes to Amed.",
   "accept": [
    "Dayik nîvro tê Amedê."
   ]
  },
  {
   "k": "build",
   "ku": "Adar, Nîsan û Gulan mehên biharê ne.",
   "tr": "Mart, nisan ve mayıs ilkbahar ayları.",
   "en": "March, April and May are the spring months.",
   "extra": [
    "in"
   ]
  },
  {
   "k": "build",
   "ku": "Havînê em diçin Wanê.",
   "tr": "Yazda Wan’a gidiyoruz.",
   "en": "In summer we go to Wan.",
   "extra": [
    "diçim"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Havînê hewa sar e.",
   "ku": "Havînê hewa ne sar e.",
   "tr": "Yazda hava soğuk değil.",
   "en": "In summer the weather is not cold.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Li Semsûrê carinan berf dibare.",
   "tr": "Semsûr’da bazen kar yağıyor.",
   "en": "In Semsûr it sometimes snows.",
   "extra": [
    "dibarin"
   ]
  },
  {
   "k": "build",
   "ku": "Berfanbar, Rêbendan û Sibat mehên zivistanê ne.",
   "tr": "Aralık, ocak ve şubat kış ayları.",
   "en": "December, January and February are the winter months.",
   "extra": [
    "havînê"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Îro baran dibare.",
   "ku": "Îro baran nabare.",
   "tr": "Bugün yağmur yağmıyor.",
   "en": "It is not raining today.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Saet neh kêm çaryek e.",
   "tr": "Saat dokuza çeyrek var.",
   "en": "It is quarter to nine.",
   "extra": [
    "û"
   ]
  },
  {
   "k": "build",
   "ku": "Ders saet di nehan de dest pê dike.",
   "tr": "Ders saat dokuzda başlıyor.",
   "en": "The class starts at nine o'clock.",
   "extra": [
    "neh"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap",
   "given": "Saet heşt û nîv e.",
   "ku": "Saet çend e?",
   "tr": "Saat kaç?",
   "en": "What time is it?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Rojîn jî taştê naxwe.",
   "tr": "Rojîn de kahvaltı yapmıyor.",
   "en": "Rojîn doesn't have breakfast either.",
   "extra": [
    "naxwim"
   ]
  },
  {
   "k": "build",
   "ku": "Dersên min saet di heştan de dest pê dikin.",
   "tr": "Derslerim saat sekizde başlıyor.",
   "en": "My classes start at eight o'clock.",
   "extra": [
    "dike"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Çiyager",
   "given": "Ez zû ranabim.",
   "ku": "Çiyager zû ranabe.",
   "tr": "Çiyager erken kalkmıyor.",
   "en": "Çiyager doesn't get up early.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez sibê naçim zanîngehê.",
   "tr": "Yarın üniversiteye gitmiyorum.",
   "en": "I am not going to the university tomorrow.",
   "extra": [
    "naçe"
   ]
  },
  {
   "k": "build",
   "ku": "Dapîr ji me re cilên germ didirû.",
   "tr": "Nine bize sıcak giysiler dikiyor.",
   "en": "Grandma sews warm clothes for us.",
   "extra": [
    "didirûm"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Zerya",
   "given": "Ez li malê dimînim.",
   "ku": "Zerya li malê dimîne.",
   "tr": "Zerya evde kalıyor.",
   "en": "Zerya stays at home.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Îro hewa sar e.",
   "ku": "Îro hewa ne sar e.",
   "tr": "Bugün hava soğuk değil.",
   "en": "The weather is not cold today.",
   "accept": []
  }
 ],
 "hobi": [
  {
   "k": "build",
   "ku": "Ez ji stranên kurdî pir hez dikim.",
   "tr": "Kürtçe şarkıları çok seviyorum.",
   "en": "I love Kurdish songs very much.",
   "extra": [
    "dike"
   ]
  },
  {
   "k": "build",
   "ku": "Dengê wî xweş e.",
   "tr": "Onun sesi güzel.",
   "en": "His voice is beautiful.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Barîn",
   "given": "Ez ji stranên kurdî hez dikim.",
   "ku": "Barîn ji stranên kurdî hez dike.",
   "tr": "Barîn Kürtçe şarkıları seviyor.",
   "en": "Barîn likes Kurdish songs.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez li tembûrê didim.",
   "tr": "Tambur çalıyorum.",
   "en": "I play the tembûr.",
   "extra": [
    "dide"
   ]
  },
  {
   "k": "build",
   "ku": "Welat li defê dide.",
   "tr": "Welat def çalıyor.",
   "en": "Welat plays the def.",
   "extra": [
    "didim"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Rojîn",
   "given": "Ez li piyanoyê didim.",
   "ku": "Rojîn li piyanoyê dide.",
   "tr": "Rojîn piyano çalıyor.",
   "en": "Rojîn plays the piano.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Gog li ber darê ye.",
   "tr": "Top ağacın önünde.",
   "en": "The ball is in front of the tree.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Zerya tenîsê dilîze.",
   "tr": "Zerya tenis oynuyor.",
   "en": "Zerya plays tennis.",
   "extra": [
    "dilîzin"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Em basketbolê dilîzin.",
   "ku": "Em basketbolê nalîzin.",
   "tr": "Basketbol oynamıyoruz.",
   "en": "We don't play basketball.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez bi duçerxeyê diçim zanîngehê.",
   "tr": "Üniversiteye bisikletle gidiyorum.",
   "en": "I go to the university by bicycle.",
   "extra": [
    "diçe"
   ]
  },
  {
   "k": "build",
   "ku": "Roza her sibeh dibeze.",
   "tr": "Roza her sabah koşuyor.",
   "en": "Roza runs every morning.",
   "extra": [
    "dibezim"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez avjenîyê dikim.",
   "ku": "Ez avjenîyê nakim.",
   "tr": "Yüzmüyorum.",
   "en": "I don't swim.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez îro diçim şanoyê.",
   "tr": "Bugün tiyatroya gidiyorum.",
   "en": "Today I am going to the theatre.",
   "extra": [
    "diçî"
   ]
  },
  {
   "k": "build",
   "ku": "Li muzeyê pêşangehek heye.",
   "tr": "Müzede bir sergi var.",
   "en": "There is an exhibition at the museum.",
   "extra": [
    "hene"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Em",
   "given": "Ez diçim sînemayê.",
   "ku": "Em diçin sînemayê.",
   "tr": "Sinemaya gidiyoruz.",
   "en": "We are going to the cinema.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez wêneyekî xêz dikim.",
   "tr": "Bir resim çiziyorum.",
   "en": "I am drawing a picture.",
   "extra": [
    "dike"
   ]
  },
  {
   "k": "build",
   "ku": "Ez helbestekê dinivîsim.",
   "tr": "Bir şiir yazıyorum.",
   "en": "I am writing a poem.",
   "extra": [
    "dinivîse"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez wênesaz im.",
   "ku": "Ez ne wênesaz im.",
   "tr": "Ressam değilim.",
   "en": "I am not a painter.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Roza romanê dixwîne.",
   "tr": "Roza romanı okuyor.",
   "en": "Roza is reading the novel.",
   "extra": [
    "dixwînim"
   ]
  },
  {
   "k": "build",
   "ku": "Çîroka min di kovarê de ye.",
   "tr": "Benim hikâyem dergide.",
   "en": "My story is in the magazine.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Roza",
   "given": "Ez diçim pirtûkxaneyê.",
   "ku": "Roza diçe pirtûkxaneyê.",
   "tr": "Roza kütüphaneye gidiyor.",
   "en": "Roza goes to the library.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Futbol bala min dikişîne.",
   "tr": "Futbol ilgimi çekiyor.",
   "en": "Football interests me.",
   "extra": [
    "dikişînim"
   ]
  },
  {
   "k": "build",
   "ku": "Ez ji îsotê hez nakim.",
   "tr": "Biberi sevmiyorum.",
   "en": "I don't like pepper.",
   "extra": [
    "nake"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez ji muzîkê hez dikim.",
   "ku": "Ez ji muzîkê hez nakim.",
   "tr": "Müziği sevmiyorum.",
   "en": "I don't like music.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Em futbolê dilîzin an voleybolê?",
   "tr": "Futbol mu oynuyoruz, voleybol mu?",
   "en": "Are we playing football or volleyball?",
   "extra": [
    "û"
   ]
  },
  {
   "k": "build",
   "ku": "Zerya û Delal jî tên.",
   "tr": "Zerya ve Delal de geliyor.",
   "en": "Zerya and Delal are coming too.",
   "extra": [
    "tê"
   ]
  },
  {
   "k": "transform",
   "task": "“lê” ile birleştir",
   "given": "Ez dixwazim biçim. Wexta min tune ye.",
   "ku": "Ez dixwazim biçim, lê wexta min tune ye.",
   "tr": "Gitmek istiyorum ama vaktim yok.",
   "en": "I want to go, but I don't have time.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ew nayê, ji ber ku ezmûna wî heye.",
   "tr": "O gelmiyor, çünkü sınavı var.",
   "en": "He isn't coming, because he has an exam.",
   "extra": [
    "wê"
   ]
  },
  {
   "k": "build",
   "ku": "Lewma jî em îro naçin sînemayê.",
   "tr": "Bu yüzden bugün sinemaya gitmiyoruz.",
   "en": "That's why we aren't going to the cinema today.",
   "extra": [
    "naçim"
   ]
  },
  {
   "k": "transform",
   "task": "“ji ber ku” ile birleştir",
   "given": "Ez naçim sînemayê. Ez westiyayî me.",
   "ku": "Ez naçim sînemayê, ji ber ku ez westiyayî me.",
   "tr": "Sinemaya gitmiyorum, çünkü yorgunum.",
   "en": "I am not going to the cinema, because I am tired.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez alîgirê Amedsporê me.",
   "tr": "Amedspor taraftarıyım.",
   "en": "I am an Amedspor fan.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "build",
   "ku": "Ez helbestan dixwînim û çîrokan dinivîsim.",
   "tr": "Şiir okuyorum ve hikâye yazıyorum.",
   "en": "I read poems and write stories.",
   "extra": [
    "dinivîse"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez têm konserê.",
   "ku": "Ez nayêm konserê.",
   "tr": "Konsere gelmiyorum.",
   "en": "I am not coming to the concert.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Konser pir xweş bû.",
   "tr": "Konser çok güzeldi.",
   "en": "The concert was very nice.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Ez ji tembûrê hez dikim, ji ber ku dengê wê xweş e.",
   "tr": "Tamburu seviyorum, çünkü sesi güzel.",
   "en": "I like the tembûr, because its sound is beautiful.",
   "extra": [
    "wî"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez ji piyanoyê hez dikim.",
   "ku": "Ez ji piyanoyê hez nakim.",
   "tr": "Piyanoyu sevmiyorum.",
   "en": "I don't like the piano.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "“an” ile tek soru yap",
   "given": "Hûn diçin şanoyê? Hûn diçin sînemayê?",
   "ku": "Hûn diçin şanoyê an sînemayê?",
   "tr": "Tiyatroya mı gidiyorsunuz, sinemaya mı?",
   "en": "Are you going to the theatre or the cinema?",
   "accept": []
  }
 ],
 "hevi": [
  {
   "k": "build",
   "ku": "Were Çiyager, li vir rûne.",
   "tr": "Gel Çiyager, buraya otur.",
   "en": "Come Çiyager, sit here.",
   "extra": [
    "rûnin"
   ]
  },
  {
   "k": "build",
   "ku": "Ez li ser vê kursîyê rûnim?",
   "tr": "Bu sandalyeye oturayım mı?",
   "en": "Shall I sit on this chair?",
   "extra": [
    "rûne"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Li ser wê kursîyê rûne!",
   "ku": "Li ser wê kursîyê rûnene!",
   "tr": "O sandalyeye oturma!",
   "en": "Don't sit on that chair!",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Hevalino, pirtûkên xwe vekin.",
   "tr": "Arkadaşlar, kitaplarınızı açın.",
   "en": "Friends, open your books.",
   "extra": [
    "veke"
   ]
  },
  {
   "k": "build",
   "ku": "Li texteyî binêre û hevokê bixwîne.",
   "tr": "Tahtaya bak ve cümleyi oku.",
   "en": "Look at the board and read the sentence.",
   "extra": [
    "bixwînin"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Paceyê bigire.",
   "ku": "Paceyê negire.",
   "tr": "Pencereyi kapatma.",
   "en": "Don't close the window.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Barîn, firingîyan bişo.",
   "tr": "Barîn, domatesleri yıka.",
   "en": "Barîn, wash the tomatoes.",
   "extra": [
    "bişom"
   ]
  },
  {
   "k": "build",
   "ku": "Ji kerema xwe firaqan bîne.",
   "tr": "Lütfen tabakları getir.",
   "en": "Please bring the plates.",
   "extra": [
    "bînin"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Kêrê bide min.",
   "ku": "Kêrê nede min.",
   "tr": "Bıçağı bana verme.",
   "en": "Don't give me the knife.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Welat, deng neke!",
   "tr": "Welat, ses yapma!",
   "en": "Welat, be quiet!",
   "extra": [
    "bike"
   ]
  },
  {
   "k": "build",
   "ku": "Kekê nexwe, ew ji bo Dapîrê ye.",
   "tr": "Pastayı yeme, o ninem için.",
   "en": "Don't eat the cake, it is for grandma.",
   "extra": [
    "bixwe"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Here derve!",
   "ku": "Neçe derve!",
   "tr": "Dışarı gitme!",
   "en": "Don't go outside!",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Tu dixwazî çi bixwînî?",
   "tr": "Ne okumak istiyorsun?",
   "en": "What do you want to read?",
   "extra": [
    "bixwînim"
   ]
  },
  {
   "k": "build",
   "ku": "Ez dixwazim dîrokê bixwînim.",
   "tr": "Tarih okumak istiyorum.",
   "en": "I want to study history.",
   "extra": [
    "bixwîne"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez dixwazim li Amedê bixwînim.",
   "ku": "Ez naxwazim li Amedê bixwînim.",
   "tr": "Amed’de okumak istemiyorum.",
   "en": "I don't want to study in Amed.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez dixwazim pirtûkeke nû binivîsim.",
   "tr": "Yeni bir kitap yazmak istiyorum.",
   "en": "I want to write a new book.",
   "extra": [
    "dinivîsim"
   ]
  },
  {
   "k": "build",
   "ku": "Ez dixwazim çend rojan li cem Dapîrê bimînim.",
   "tr": "Birkaç gün ninemin yanında kalmak istiyorum.",
   "en": "I want to stay with grandma for a few days.",
   "extra": [
    "bimîne"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Roza",
   "given": "Ez dixwazim pirtûkeke nû binivîsim.",
   "ku": "Roza dixwaze pirtûkeke nû binivîse.",
   "tr": "Roza yeni bir kitap yazmak istiyor.",
   "en": "Roza wants to write a new book.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Em voleybolê bilîzin.",
   "tr": "Voleybol oynayalım.",
   "en": "Let's play volleyball.",
   "extra": [
    "bilîzim"
   ]
  },
  {
   "k": "build",
   "ku": "Bila Delal jî were.",
   "tr": "Delal de gelsin.",
   "en": "Let Delal come too.",
   "extra": [
    "werin"
   ]
  },
  {
   "k": "transform",
   "task": "Öneri yap (Em …?)",
   "given": "Em diçin parkê.",
   "ku": "Em biçin parkê?",
   "tr": "Parka gidelim mi?",
   "en": "Shall we go to the park?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez dizanim li piyanoyê bidim.",
   "tr": "Piyano çalmayı biliyorum.",
   "en": "I know how to play the piano.",
   "extra": [
    "bide"
   ]
  },
  {
   "k": "build",
   "ku": "Ez nizanim biajom.",
   "tr": "(Araba) sürmeyi bilmiyorum.",
   "en": "I don't know how to drive.",
   "extra": [
    "biajoyî"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu, soru yap",
   "given": "Ez dizanim erebeyê biajom.",
   "ku": "Tu dizanî erebeyê biajoyî?",
   "tr": "Araba sürmeyi biliyor musun?",
   "en": "Do you know how to drive a car?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez nikarim vê pirtûkê fêm bikim.",
   "tr": "Bu kitabı anlayamıyorum.",
   "en": "I can't understand this book.",
   "extra": [
    "bike"
   ]
  },
  {
   "k": "build",
   "ku": "Zerya jî dikare were.",
   "tr": "Zerya da gelebilir.",
   "en": "Zerya can come too.",
   "extra": [
    "werim"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez dikarim sibê werim.",
   "ku": "Ez nikarim sibê werim.",
   "tr": "Yarın gelemem.",
   "en": "I can't come tomorrow.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Divê ez îşev bixebitim.",
   "tr": "Bu gece çalışmalıyım.",
   "en": "I must study tonight.",
   "extra": [
    "dixebitim"
   ]
  },
  {
   "k": "build",
   "ku": "Divê tu şîvê jî bixwî.",
   "tr": "Akşam yemeğini de yemelisin.",
   "en": "You should have dinner too.",
   "extra": [
    "dixwî"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu",
   "given": "Divê ez zû rakevim.",
   "ku": "Divê tu zû rakevî.",
   "tr": "Erken yatmalısın.",
   "en": "You should go to bed early.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez dixwazim biçim gund.",
   "tr": "Köye gitmek istiyorum.",
   "en": "I want to go to the village.",
   "extra": [
    "diçim"
   ]
  },
  {
   "k": "build",
   "ku": "Bavê te dikare me bibe gund.",
   "tr": "Baban bizi köye götürebilir.",
   "en": "Your father can take us to the village.",
   "extra": [
    "dibe"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Şalê xwe ji bîr bike!",
   "ku": "Şalê xwe ji bîr neke!",
   "tr": "Atkını unutma!",
   "en": "Don't forget your scarf!",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Solên xwe derxin û çayê vexwin.",
   "tr": "Ayakkabılarınızı çıkarın ve çay için.",
   "en": "Take off your shoes and drink tea.",
   "extra": [
    "vexwe"
   ]
  },
  {
   "k": "build",
   "ku": "Divê em berî êvarê werin.",
   "tr": "Akşamdan önce gelmeliyiz.",
   "en": "We must come before evening.",
   "extra": [
    "were"
   ]
  },
  {
   "k": "transform",
   "task": "Çoğula söyle",
   "given": "Rûne û çayê vexwe.",
   "ku": "Rûnin û çayê vexwin.",
   "tr": "Oturun ve çay için.",
   "en": "Sit down and drink tea (to several people).",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Dereng bimîne!",
   "ku": "Dereng nemîne!",
   "tr": "Geç kalma!",
   "en": "Don't be late!",
   "accept": []
  }
 ],
 "pedivi": [
  {
   "k": "build",
   "ku": "Em du kîlo sêv dixwazin.",
   "tr": "İki kilo elma istiyoruz.",
   "en": "We want two kilos of apples.",
   "extra": [
    "dixwazim"
   ]
  },
  {
   "k": "build",
   "ku": "Ji kerema xwe kîloyek tirî jî bide.",
   "tr": "Lütfen bir kilo üzüm de ver.",
   "en": "Please give me a kilo of grapes too.",
   "extra": [
    "bidin"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Em du kîlo dixwazin.",
   "ku": "Em du kîlo naxwazin.",
   "tr": "İki kilo istemiyoruz.",
   "en": "We don't want two kilos.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Zebeşên Amedê pir mezin in.",
   "tr": "Amed’in karpuzları çok büyük.",
   "en": "Amed's watermelons are very big.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Hinar îro biha ne.",
   "tr": "Narlar bugün pahalı.",
   "en": "Pomegranates are expensive today.",
   "extra": [
    "in"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Hinar îro erzan in.",
   "ku": "Hinar îro ne erzan in.",
   "tr": "Narlar bugün ucuz değil.",
   "en": "Pomegranates are not cheap today.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ji bo dolmeyê divê em îsot bikirin.",
   "tr": "Dolma için biber almalıyız.",
   "en": "We need to buy peppers for the dolma.",
   "extra": [
    "dikirin"
   ]
  },
  {
   "k": "build",
   "ku": "Gizêr ji bo kîvroşkê ye.",
   "tr": "Havuç tavşan için.",
   "en": "The carrot is for the rabbit.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Em gizêran dikirin.",
   "ku": "Em gizêran nakirin.",
   "tr": "Havuç almıyoruz.",
   "en": "We are not buying carrots.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Em penêr û hêkan jî dikirin.",
   "tr": "Peynir ve yumurta da alıyoruz.",
   "en": "We are also buying cheese and eggs.",
   "extra": [
    "dikirim"
   ]
  },
  {
   "k": "build",
   "ku": "Goşt li malê heye.",
   "tr": "Evde et var.",
   "en": "There is meat at home.",
   "extra": [
    "hene"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Em nanî li malê dipêjin.",
   "ku": "Em nanî li malê napêjin.",
   "tr": "Ekmeği evde pişirmiyoruz.",
   "en": "We don't bake bread at home.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez mastî bi şekirî dixwim.",
   "tr": "Yoğurdu şekerle yiyorum.",
   "en": "I eat yogurt with sugar.",
   "extra": [
    "bê"
   ]
  },
  {
   "k": "build",
   "ku": "Xwê li ser maseyê ye.",
   "tr": "Tuz masanın üstünde.",
   "en": "The salt is on the table.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez mastî bi şekirî dixwim.",
   "ku": "Ez mastî bi şekirî naxwim.",
   "tr": "Yoğurdu şekerle yemiyorum.",
   "en": "I don't eat yogurt with sugar.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ev zebeş bi çiqasî ye?",
   "tr": "Bu karpuz ne kadar?",
   "en": "How much is this watermelon?",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Zebeşê biçûk bi şêst panotan e.",
   "tr": "Küçük karpuz altmış Panot.",
   "en": "The small watermelon is sixty Panot.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Tersini söyle (biha → erzan)",
   "given": "Ev zebeş biha ye.",
   "ku": "Ev zebeş erzan e.",
   "tr": "Bu karpuz ucuz.",
   "en": "This watermelon is cheap.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Kîloya sêvan bi şêst panotan e.",
   "tr": "Elmanın kilosu altmış Panot.",
   "en": "A kilo of apples is sixty Panot.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Na, penêr tune ye.",
   "tr": "Hayır, peynir yok.",
   "en": "No, there is no cheese.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "transform",
   "task": "Tu → Hûn",
   "given": "Tu penêr difiroşî?",
   "ku": "Hûn penêr difiroşin?",
   "tr": "Peynir satıyor musunuz?",
   "en": "Do you sell cheese?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Cilşo li serşokê ye.",
   "tr": "Çamaşır makinesi banyoda.",
   "en": "The washing machine is in the bathroom.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Pereyê me kêm e.",
   "tr": "Paramız az.",
   "en": "We have little money.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Em firaqşoyekê dikirin.",
   "ku": "Em firaqşoyekê nakirin.",
   "tr": "Bulaşık makinesi almıyoruz.",
   "en": "We are not buying a dishwasher.",
   "accept": [
    "Em firaqşo nakirin."
   ]
  },
  {
   "k": "build",
   "ku": "Em guh didin radyoyê.",
   "tr": "Radyo dinliyoruz.",
   "en": "We listen to the radio.",
   "extra": [
    "dide"
   ]
  },
  {
   "k": "build",
   "ku": "Kompîtura min kevn e.",
   "tr": "Bilgisayarım eski.",
   "en": "My computer is old.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Dapîr",
   "given": "Ez li radyoyê guhdarî dikim.",
   "ku": "Dapîr li radyoyê guhdarî dike.",
   "tr": "Nine radyo dinliyor.",
   "en": "Grandma listens to the radio.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Fîstan şîn û xweşik e.",
   "tr": "Elbise mavi ve güzel.",
   "en": "The dress is blue and pretty.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Ez kurtek û pantolekî dixwazim.",
   "tr": "Bir gömlek ve bir pantolon istiyorum.",
   "en": "I want a shirt and a pair of trousers.",
   "extra": [
    "dixwaze"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Barîn",
   "given": "Ez fîstanekî şîn li xwe dikim.",
   "ku": "Barîn fîstanekî şîn li xwe dike.",
   "tr": "Barîn mavi bir elbise giyiyor.",
   "en": "Barîn puts on a blue dress.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Divê em şal û lepikan bibin.",
   "tr": "Atkı ve eldiven götürmeliyiz.",
   "en": "We must take scarves and gloves.",
   "extra": [
    "dibin"
   ]
  },
  {
   "k": "build",
   "ku": "Ez kum û goreyan jî dibim.",
   "tr": "Şapka ve çorap da götürüyorum.",
   "en": "I am also taking a hat and socks.",
   "extra": [
    "dibe"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Barîn",
   "given": "Ez şimikan jî dibim.",
   "ku": "Barîn şimikan jî dibe.",
   "tr": "Barîn terlik de götürüyor.",
   "en": "Barîn is taking slippers too.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez rengê şîn dixwazim.",
   "tr": "Mavi rengi istiyorum.",
   "en": "I want the colour blue.",
   "extra": [
    "dixwaze"
   ]
  },
  {
   "k": "build",
   "ku": "Spî baştir e.",
   "tr": "Beyaz daha iyi.",
   "en": "White is better.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez rengê sor dixwazim.",
   "ku": "Ez rengê sor naxwazim.",
   "tr": "Kırmızı rengi istemiyorum.",
   "en": "I don't want the colour red.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Amed ji Mêrdînê mezintir e.",
   "tr": "Amed, Mêrdîn’den daha büyük.",
   "en": "Amed is bigger than Mêrdîn.",
   "extra": [
    "biçûktir"
   ]
  },
  {
   "k": "build",
   "ku": "Wan ji Amedê sartir e.",
   "tr": "Wan, Amed’den daha soğuk.",
   "en": "Wan is colder than Amed.",
   "extra": [
    "germtir"
   ]
  },
  {
   "k": "transform",
   "task": "Wan ile karşılaştır (-tir)",
   "given": "Amed germ e.",
   "ku": "Amed ji Wanê germtir e.",
   "tr": "Amed, Wan’dan daha sıcak.",
   "en": "Amed is warmer than Wan.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez herî biçûk im.",
   "tr": "En küçük benim.",
   "en": "I am the youngest.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "build",
   "ku": "Sûka herî erzan sûka Semsûrê ye.",
   "tr": "En ucuz pazar Semsûr pazarı.",
   "en": "The cheapest market is the Semsûr market.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "“herî” ile söyle",
   "given": "Mazlûm aşpêjekî baş e.",
   "ku": "Mazlûm aşpêjê herî baş e.",
   "tr": "Mazlûm en iyi aşçı.",
   "en": "Mazlûm is the best cook.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ji kerema xwe du kîloyan bide.",
   "tr": "Lütfen iki kilo ver.",
   "en": "Please give me two kilos.",
   "extra": [
    "bidin"
   ]
  },
  {
   "k": "build",
   "ku": "Ev firingî ji yên duh tezetir in.",
   "tr": "Bu domatesler dünkülerden daha taze.",
   "en": "These tomatoes are fresher than yesterday's.",
   "extra": [
    "e"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap (ne kadar?)",
   "given": "Kîloya sêvan bi şêst panotan e.",
   "ku": "Kîloya sêvan bi çiqasî ye?",
   "tr": "Elmanın kilosu ne kadar?",
   "en": "How much is a kilo of apples?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ev fîstanê şîn çiqas xweşik e!",
   "tr": "Bu mavi elbise ne kadar güzel!",
   "en": "How pretty this blue dress is!",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Here kabînê, li xwe bike.",
   "tr": "Kabine git, giy.",
   "en": "Go to the fitting room and try it on.",
   "extra": [
    "bikin"
   ]
  },
  {
   "k": "transform",
   "task": "Kırmızıyla karşılaştır (-tir)",
   "given": "Fîstanê şîn xweşik e.",
   "ku": "Fîstanê şîn ji yê sor xweşiktir e.",
   "tr": "Mavi elbise kırmızıdan daha güzel.",
   "en": "The blue dress is prettier than the red one.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ev sêv û hirmî ji bo we ne.",
   "tr": "Bu elmalar ve armutlar sizin için.",
   "en": "These apples and pears are for you.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Serşoka şîn herî xweşik e.",
   "tr": "Mavi banyo en güzeli.",
   "en": "The blue bathroom is the prettiest.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Pêjgeh ile karşılaştır (-tir)",
   "given": "Serşoka şîn xweşik e.",
   "ku": "Serşoka şîn ji pêjgehê xweşiktir e.",
   "tr": "Mavi banyo mutfaktan daha güzel.",
   "en": "The blue bathroom is prettier than the kitchen.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Tersini söyle",
   "given": "Sêv erzan in.",
   "ku": "Sêv biha ne.",
   "tr": "Elmalar pahalı.",
   "en": "The apples are expensive.",
   "accept": []
  }
 ],
 "levegerin": [
  {
   "k": "build",
   "ku": "Ez rojnameyê dixwînim.",
   "tr": "Gazeteyi okuyorum.",
   "en": "I am reading the newspaper.",
   "extra": [
    "dixwîne"
   ]
  },
  {
   "k": "build",
   "ku": "Ez ji Dayê re nameyekê dinivîsim.",
   "tr": "Anneye bir mektup yazıyorum.",
   "en": "I am writing a letter to mum.",
   "extra": [
    "dinivîse"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Barîn",
   "given": "Ez nameyekê dinivîsim.",
   "ku": "Barîn nameyekê dinivîse.",
   "tr": "Barîn bir mektup yazıyor.",
   "en": "Barîn is writing a letter.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Alfabeya kurdî sî û yek tîp e.",
   "tr": "Kürt alfabesi otuz bir harf.",
   "en": "The Kurdish alphabet has thirty-one letters.",
   "extra": [
    "in"
   ]
  },
  {
   "k": "build",
   "ku": "Tu xwendekareke baş î.",
   "tr": "Sen iyi bir öğrencisin.",
   "en": "You are a good student.",
   "extra": [
    "yî"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap (kaç?)",
   "given": "Alfabeya kurdî sî û yek tîp e.",
   "ku": "Alfabeya kurdî çend tîp e?",
   "tr": "Kürt alfabesi kaç harf?",
   "en": "How many letters does the Kurdish alphabet have?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez li Dîlokê dijîm.",
   "tr": "Dîlok’ta yaşıyorum.",
   "en": "I live in Dîlok.",
   "extra": [
    "dijî"
   ]
  },
  {
   "k": "build",
   "ku": "Ez bîst û pênc salî me.",
   "tr": "Yirmi beş yaşındayım.",
   "en": "I am twenty-five years old.",
   "extra": [
    "im"
   ]
  },
  {
   "k": "transform",
   "task": "Soru yap (nerede?)",
   "given": "Ez li Dîlokê dijîm.",
   "ku": "Tu li ku dijî?",
   "tr": "Nerede yaşıyorsun?",
   "en": "Where do you live?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Du zarokên min hene.",
   "tr": "İki çocuğum var.",
   "en": "I have two children.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "build",
   "ku": "Hobîya min xwendin e.",
   "tr": "Hobim okumak.",
   "en": "My hobby is reading.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "transform",
   "task": "Ez → Tu, soru yap",
   "given": "Ez zewicî me.",
   "ku": "Tu zewicî yî?",
   "tr": "Evli misin?",
   "en": "Are you married?",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Kawa hesinkar e.",
   "tr": "Kawa demirci.",
   "en": "Kawa is a blacksmith.",
   "extra": [
    "ye"
   ]
  },
  {
   "k": "build",
   "ku": "Li ser milên wî du mar hene.",
   "tr": "Omuzlarında iki yılan var.",
   "en": "There are two snakes on his shoulders.",
   "extra": [
    "heye"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Dehaq padîşahekî baş e.",
   "ku": "Dehaq ne padîşahekî baş e.",
   "tr": "Dehaq iyi bir kral değil.",
   "en": "Dehaq is not a good king.",
   "accept": []
  },
  {
   "k": "build",
   "ku": "Ez dixwazim bi îspanyolî baş biaxivim.",
   "tr": "İspanyolcayı iyi konuşmak istiyorum.",
   "en": "I want to speak Spanish well.",
   "extra": [
    "diaxivim"
   ]
  },
  {
   "k": "build",
   "ku": "Îspanyolîya te îro ji duh baştir e.",
   "tr": "İspanyolcan bugün dünden daha iyi.",
   "en": "Your Spanish is better today than yesterday.",
   "extra": [
    "herî"
   ]
  },
  {
   "k": "transform",
   "task": "Olumsuz yap",
   "given": "Ez ji avjenîyê hez dikim.",
   "ku": "Ez ji avjenîyê hez nakim.",
   "tr": "Yüzmeyi sevmiyorum.",
   "en": "I don't like swimming.",
   "accept": []
  },
  {
   "k": "transform",
   "task": "Ez → Barîn",
   "given": "Ez saet di şeşan de radibim.",
   "ku": "Barîn saet di şeşan de radibe.",
   "tr": "Barîn saat altıda kalkıyor.",
   "en": "Barîn gets up at six o'clock.",
   "accept": []
  }
 ]
};

export default QAD_ITEMS;
