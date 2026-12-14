// Nivîsên ekrana çewtiyê ("Dîsa biceribîne") bi 10 zimanan.
// Ev nivîs dikevin nav SITE_TEXT (pêşgira site.), loma rêveber dikare wan biguherîne.
// KU, TR û EN bi dest hatine nivîsîn; yên din hîn ji aliyê axêverên zikmakî ve
// nehatine kontrolkirin.

const ERROR_TEXT = {
  KU: {
    err_title: 'Tiştek xelet çû',
    err_section_text: 'Ev beş niha nehat nîşandan. Dîsa biceribîne, an jî here beşeke din.',
    err_page_text: 'Malper niha nehat vekirin. Dîsa biceribîne; heke dom bike, piştre dîsa were.',
    err_retry: 'Dîsa biceribîne',
    err_home: 'Vegere Destpêkê'
  },
  ZZA: {
    err_title: 'Çîyêk xelet şi',
    err_section_text: 'Na qisme nika nêame mocnayîş. Reyna biceribne, ya zî şo qismêko bîn.',
    err_page_text: 'Sîte nika nêabîya. Reyna biceribne; eke dewam bikero, dima reyna bê.',
    err_retry: 'Reyna biceribne',
    err_home: 'Agêrê Destpêkî'
  },
  CKB: {
    err_title: 'شتێک بە هەڵەدا چوو',
    err_section_text: 'ئەم بەشە ئێستا نیشان نەدرا. دووبارە هەوڵ بدەوە، یان بڕۆ بۆ بەشێکی تر.',
    err_page_text: 'ماڵپەڕەکە ئێستا نەکرایەوە. دووبارە هەوڵ بدەوە؛ ئەگەر بەردەوام بوو، دواتر وەرەوە.',
    err_retry: 'دووبارە هەوڵ بدەوە',
    err_home: 'گەڕانەوە بۆ سەرەتا'
  },
  TR: {
    err_title: 'Bir şeyler ters gitti',
    err_section_text: 'Bu bölüm şu an gösterilemedi. Tekrar dene ya da başka bir bölüme geç.',
    err_page_text: 'Site şu an açılamadı. Tekrar dene; sorun sürerse biraz sonra yeniden gel.',
    err_retry: 'Tekrar dene',
    err_home: 'Ana sayfaya dön'
  },
  EN: {
    err_title: 'Something went wrong',
    err_section_text: 'This section couldn’t be shown right now. Try again, or go to another section.',
    err_page_text: 'The site couldn’t open right now. Try again; if it keeps happening, come back a little later.',
    err_retry: 'Try again',
    err_home: 'Back to home'
  },
  DE: {
    err_title: 'Etwas ist schiefgelaufen',
    err_section_text: 'Dieser Bereich konnte gerade nicht angezeigt werden. Versuch es noch einmal oder wechsle in einen anderen Bereich.',
    err_page_text: 'Die Seite konnte gerade nicht geöffnet werden. Versuch es noch einmal; wenn es weiter passiert, komm etwas später wieder.',
    err_retry: 'Noch einmal versuchen',
    err_home: 'Zur Startseite'
  },
  FR: {
    err_title: 'Un problème est survenu',
    err_section_text: 'Cette section n’a pas pu s’afficher. Réessaie ou va dans une autre section.',
    err_page_text: 'Le site n’a pas pu s’ouvrir. Réessaie ; si cela continue, reviens un peu plus tard.',
    err_retry: 'Réessayer',
    err_home: 'Retour à l’accueil'
  },
  IT: {
    err_title: 'Qualcosa è andato storto',
    err_section_text: 'Questa sezione non può essere mostrata ora. Riprova o vai in un’altra sezione.',
    err_page_text: 'Il sito non si è potuto aprire ora. Riprova; se continua, torna un po’ più tardi.',
    err_retry: 'Riprova',
    err_home: 'Torna alla home'
  },
  AR: {
    err_title: 'حدث خطأ ما',
    err_section_text: 'تعذّر عرض هذا القسم الآن. حاول مرة أخرى أو انتقل إلى قسم آخر.',
    err_page_text: 'تعذّر فتح الموقع الآن. حاول مرة أخرى؛ وإذا تكرر ذلك فعُد بعد قليل.',
    err_retry: 'حاول مرة أخرى',
    err_home: 'العودة إلى الرئيسية'
  },
  FA: {
    err_title: 'مشکلی پیش آمد',
    err_section_text: 'این بخش الان نمایش داده نشد. دوباره امتحان کن یا به بخش دیگری برو.',
    err_page_text: 'سایت الان باز نشد. دوباره امتحان کن؛ اگر ادامه داشت، کمی بعد برگرد.',
    err_retry: 'دوباره امتحان کن',
    err_home: 'بازگشت به صفحه اصلی'
  }
};

export default ERROR_TEXT;
