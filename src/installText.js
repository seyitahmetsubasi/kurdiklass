// Nivîsên "Telefona yükle" (sepana telefonê) bi 10 zimanan.
// Ev nivîs dikevin nav SITE_TEXT (pêşgira site.), loma rêveber dikare wan biguherîne.
// KU, TR û EN bi dest hatine nivîsîn; AR/FA/CKB/ZZA hîn ji aliyê axêverên zikmakî ve
// nehatine kontrolkirin.
// iPhone: navê bişkoka "Add to Home Screen" bi zimanê telefonê ye; li KU/ZZA/CKB
// navên Tirkî û Îngilîzî bi hev re hatine nivîsîn.

const INSTALL_TEXT = {
  KU: {
    install_title: 'KurdiKlassê li telefona xwe bi cih bike',
    install_text: 'Wek sepanekê ji ekrana sereke bi yek tikandinê veke. Belaş e, cih nagire.',
    install_btn: 'Bi cih bike',
    install_later: 'Paşê',
    install_ios_text: 'Li Safariyê bişkoka Parvekirinê (□↑) bitikîne, paşê “Ana Ekrana Ekle” (Add to Home Screen) hilbijêre. Heke bişkokê nabînî, pêşî menuya ••• veke.',
    install_footer: 'Li telefonê bi cih bike'
  },
  ZZA: {
    install_title: 'KurdiKlassî telefonê xo de ca bide',
    install_text: 'Sey yew aplîkasyonî, ekranê serekî ra bi yew tikayîşî akere. Bêpere yo, ca nêgîno.',
    install_btn: 'Ca bide',
    install_later: 'Dima',
    install_ios_text: 'Safarî de butona Parvekerdişî (□↑) bitikne, dima “Ana Ekrana Ekle” (Add to Home Screen) weçîne. Eke butone nêvînena, verî menuya ••• akere.',
    install_footer: 'Telefon de ca bide'
  },
  CKB: {
    install_title: 'KurdiKlass لەسەر مۆبایلەکەت دابمەزرێنە',
    install_text: 'وەک ئەپێک لە شاشەی سەرەکییەوە بە یەک دەستلێدان بیکەرەوە. بێبەرامبەرە و جێ ناگرێت.',
    install_btn: 'دامەزراندن',
    install_later: 'دواتر',
    install_ios_text: 'لە Safari دوگمەی هاوبەشکردن (□↑) دابگرە، پاشان «Add to Home Screen» هەڵبژێرە. ئەگەر دوگمەکە نابینیت، سەرەتا لیستی ••• بکەرەوە.',
    install_footer: 'لەسەر مۆبایل دابمەزرێنە'
  },
  TR: {
    install_title: 'KurdiKlass’ı telefonuna yükle',
    install_text: 'Ana ekrandan tek dokunuşla uygulama gibi aç. Ücretsiz, yer kaplamaz.',
    install_btn: 'Yükle',
    install_later: 'Sonra',
    install_ios_text: 'Safari’de Paylaş düğmesine (□↑) dokun, sonra “Ana Ekrana Ekle”yi seç. Düğmeyi görmüyorsan önce ••• menüsünü aç.',
    install_footer: 'Telefona yükle'
  },
  EN: {
    install_title: 'Install KurdiKlass on your phone',
    install_text: 'Open it like an app with one tap from your home screen. It’s free and takes almost no space.',
    install_btn: 'Install',
    install_later: 'Not now',
    install_ios_text: 'In Safari, tap the Share button (□↑), then choose “Add to Home Screen”. If you don’t see the button, open the ••• menu first.',
    install_footer: 'Install on your phone'
  },
  DE: {
    install_title: 'KurdiKlass auf dem Handy installieren',
    install_text: 'Öffne es wie eine App mit einem Tipp vom Startbildschirm. Kostenlos und braucht kaum Platz.',
    install_btn: 'Installieren',
    install_later: 'Später',
    install_ios_text: 'Tippe in Safari auf „Teilen“ (□↑) und wähle dann „Zum Home-Bildschirm“. Siehst du die Taste nicht, öffne zuerst das •••-Menü.',
    install_footer: 'Auf dem Handy installieren'
  },
  FR: {
    install_title: 'Installe KurdiKlass sur ton téléphone',
    install_text: 'Ouvre-le comme une appli, en un geste depuis l’écran d’accueil. C’est gratuit et ça ne prend presque pas de place.',
    install_btn: 'Installer',
    install_later: 'Plus tard',
    install_ios_text: 'Dans Safari, touche Partager (□↑), puis choisis « Sur l’écran d’accueil ». Si tu ne vois pas le bouton, ouvre d’abord le menu •••.',
    install_footer: 'Installer sur le téléphone'
  },
  IT: {
    install_title: 'Installa KurdiKlass sul telefono',
    install_text: 'Aprilo come un’app con un tocco dalla schermata Home. È gratis e occupa pochissimo spazio.',
    install_btn: 'Installa',
    install_later: 'Più tardi',
    install_ios_text: 'In Safari tocca Condividi (□↑), poi scegli “Aggiungi alla schermata Home”. Se non vedi il pulsante, apri prima il menu •••.',
    install_footer: 'Installa sul telefono'
  },
  AR: {
    install_title: 'ثبّت KurdiKlass على هاتفك',
    install_text: 'افتحه كتطبيق بلمسة واحدة من الشاشة الرئيسية. مجاني ولا يشغل مساحة تُذكر.',
    install_btn: 'تثبيت',
    install_later: 'لاحقًا',
    install_ios_text: 'في Safari اضغط زر المشاركة (□↑)، ثم اختر «إضافة إلى الشاشة الرئيسية». إذا لم تجد الزر فافتح قائمة ••• أولًا.',
    install_footer: 'ثبّت على الهاتف'
  },
  FA: {
    install_title: 'KurdiKlass را روی گوشی‌ات نصب کن',
    install_text: 'مثل یک برنامه، با یک لمس از صفحهٔ اصلی بازش کن. رایگان است و تقریباً جایی نمی‌گیرد.',
    install_btn: 'نصب',
    install_later: 'بعداً',
    install_ios_text: 'در Safari دکمهٔ اشتراک‌گذاری (□↑) را بزن، بعد «افزودن به صفحهٔ اصلی» را انتخاب کن. اگر دکمه را نمی‌بینی، اول منوی ••• را باز کن.',
    install_footer: 'نصب روی گوشی'
  }
};

export default INSTALL_TEXT;
