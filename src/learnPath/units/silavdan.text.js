// Nivîsên yekîneya "Silavdan" bi hemû zimanên malperê.
// meanings: wateya her silavê bi wî zimanî (di moda Kurmancî de: ravekirin).
// captions: nivîsên sahneyan (c1...c21), lessons: binnavên dersan.
// Zimanê kêm an mifteya kêm → EN tê bikaranîn.

const text = {
  KU: {
    subtitle: 'Silavên rojê',
    description: 'Bi Barîn û Çiyager re hîn bibe ka di her demê rojê de çawa silav tê dayîn.',
    meanings: {
      morning: 'Silava sibehê',
      day: 'Silava rojê',
      evening: 'Silava êvarê',
      night: 'Silava şevê'
    },
    notes: {
      morning: 'Sibeha zû tê gotin.',
      day: 'Di nava rojê de, wek “merheba” tê gotin.',
      evening: 'Berêvarî û êvarê tê gotin.',
      night: 'Bi şev, dema mirov diçe an radikeve tê gotin.'
    },
    lessons: {
      'silavdan-1': 'Silava sibeh û rojê',
      'silavdan-2': 'Silava êvar û şevê',
      'silavdan-3': 'Kîjan silav di kîjan demê de?',
      'silavdan-4': 'Çîroka rojekê',
      'silavdan-5': 'Dubarekirina unîteyê'
    },
    captions: {
      c1: 'Sibeh. Barîn dema diçe zanîngehê Çiyager dibîne.',
      c2: 'Navbera nîvro. Çiyager li parkê rastî Barîn tê.',
      c3: 'Sibeh, roj nû derdikeve.',
      c4: 'Piştî nîvro, roj li jor e.',
      c5: 'Zanîngeh. Mamoste dikeve polê.',
      c6: 'Êvar. Barîn vedigere malê, li ber derî Çiyager dibîne.',
      c7: 'Şev. Barîn berî razanê ji dapîra xwe re şevbaş dibêje.',
      c8: 'Şev, her kes diçe razê.',
      c9: 'Êvar, roj diçe ava.',
      c10: 'Şev. Roza, dotmama Barînê, dê niha telefonê bigire.',
      c11: 'Sibeha zû, taştê.',
      c12: 'Piştî nîvro, li bazarê.',
      c13: 'Berêvar, piştî kar.',
      c14: 'Nêzîkî nîvê şevê.',
      c15: 'Li malê. Barîn şiyar dibe, dapîra wê li metbexê ye.',
      c16: 'Derîyê zanîngehê. Barîn Çiyager dibîne.',
      c17: 'Navbera nîvro. Mamoste li hewşê ye.',
      c18: 'Êvar. Barîn û Çiyager li parkê hev dibînin.',
      c19: 'Şev. Barîn diçe odeya xwe.',
      c20: 'Barîn ji Çiyagerî vediqete û diçe malê.',
      c21: 'Êvar. Mamosteya îspanyolî tê kursê.'
    }
  },
  ZZA: {
    subtitle: 'Silamdayîş',
    description: 'Bi Barîn û Çiyager reyde bimuse ke her saeta roje de senî silam dîyêno.',
    meanings: {
      morning: 'Sibayê şima xeyr',
      day: 'Roja şima xeyr',
      evening: 'Şanê şima xeyr',
      night: 'Şewa şima xeyr'
    },
    notes: {
      morning: 'Sibayo verên de vajîyeno.',
      day: 'Roje de, sey “merheba” vajîyeno.',
      evening: 'Şanî ra ver û şan de vajîyeno.',
      night: 'Şewe de, wexto ke merdim şono ya zi rakewno vajîyeno.'
    },
    lessons: {
      'silavdan-1': 'Silamê sibay û roje',
      'silavdan-2': 'Silamê şan û şewe',
      'silavdan-3': 'Kam silam kam saete de?',
      'silavdan-4': 'Yew roja Barîn û Çiyagerî',
      'silavdan-5': 'Dubarekerdişê yewîye'
    },
    captions: {
      c1: 'Sibay. Barîn şona zanîngeh û Çiyager vînena.',
      c2: 'Nimroye. Çiyager parke de Barîn vîneno.',
      c3: 'Sibay, roje newe vejîyena.',
      c4: 'Badê nimroyî, roje cor de ya.',
      c5: 'Zanîngeh. Mamoste kewna sinif.',
      c6: 'Şan. Barîn ageyrena keye, ber de Çiyager vînena.',
      c7: 'Şewe. Barîn verê rakewtişî dapîra xo ra vana: şewa şima xeyr.',
      c8: 'Şewe, her kes şono rakewo.',
      c9: 'Şan, roje awa bena.',
      c10: 'Şewe. Roza, kêna apê Barîne, telefon de qisey kena.',
      c11: 'Sibayo verên, nanê sibayî.',
      c12: 'Badê nimroyî, çarşî de.',
      c13: 'Şanî ra ver, badê kar.',
      c14: 'Nêzdê nêmeşewe.',
      c15: 'Keye de. Barîn hişyar bena, dapîra ci mitbax de ya.',
      c16: 'Berê zanîngehî. Barîn Çiyager vînena.',
      c17: 'Nimroye. Mamoste hewş de ya.',
      c18: 'Şan. Barîn û Çiyager parke de yewbînan vînenê.',
      c19: 'Şewe. Barîn şona oda xo.',
      c20: 'Barîn Çiyager ra abirîyena û şona keye.',
      c21: 'Şan. Malima îspanyolkî yena kurs.'
    }
  },
  CKB: {
    subtitle: 'سڵاوکردن',
    description: 'لەگەڵ بارین و چیاگەر فێربە لە هەموو کاتەکانی ڕۆژدا چۆن سڵاو دەکرێت.',
    meanings: {
      morning: 'بەیانیت باش',
      day: 'ڕۆژت باش',
      evening: 'ئێوارەت باش',
      night: 'شەوت باش'
    },
    notes: {
      morning: 'بەیانی زوو دەوترێت.',
      day: 'لە ماوەی ڕۆژدا، وەک «سڵاو» دەوترێت.',
      evening: 'لە دەمەوئێوارە و ئێوارەدا دەوترێت.',
      night: 'شەوان، کاتی ڕۆیشتن یان خەوتن دەوترێت.'
    },
    lessons: {
      'silavdan-1': 'سڵاوی بەیانی و ڕۆژ',
      'silavdan-2': 'سڵاوی ئێوارە و شەو',
      'silavdan-3': 'کام سڵاو لە کام کاتدا؟',
      'silavdan-4': 'ڕۆژێک لەگەڵ بارین و چیاگەر',
      'silavdan-5': 'دووبارەکردنەوەی یەکە'
    },
    captions: {
      c1: 'بەیانی. بارین لە ڕێگەی زانکۆ چیاگەر دەبینێت.',
      c2: 'پشووی نیوەڕۆ. چیاگەر لە پارکەکە تووشی بارین دەبێت.',
      c3: 'بەیانی، خۆر تازە هەڵدێت.',
      c4: 'دوای نیوەڕۆ، خۆر لە بەرزاییدایە.',
      c5: 'زانکۆ. مامۆستا دێتە ناو پۆل.',
      c6: 'ئێوارە. بارین دەگەڕێتەوە ماڵەوە و لەبەر دەرگا چیاگەر دەبینێت.',
      c7: 'شەو. بارین پێش خەوتن بە داپیرەی دەڵێت شەوت باش.',
      c8: 'شەو، هەمووان دەچن بخەون.',
      c9: 'ئێوارە، خۆر ئاوا دەبێت.',
      c10: 'شەو. ڕۆزا، کچەمامی بارین، خەریکە تەلەفۆنەکە دادەخات.',
      c11: 'بەیانی زوو، نانی بەیانی.',
      c12: 'دوای نیوەڕۆ، لە بازاڕ.',
      c13: 'ئێوارەی زوو، دوای کار.',
      c14: 'نزیکی نیوەشەو.',
      c15: 'لە ماڵەوە. بارین لە خەو هەڵدەستێت، داپیرەی لە چێشتخانەیە.',
      c16: 'دەرگای زانکۆ. بارین چیاگەر دەبینێت.',
      c17: 'پشووی نیوەڕۆ. مامۆستا لە حەوشەکەیە.',
      c18: 'ئێوارە. بارین و چیاگەر لە پارک یەکتر دەبینن.',
      c19: 'شەو. بارین دەچێتە ژوورەکەی.',
      c20: 'بارین لە چیاگەر جیا دەبێتەوە و دەچێتەوە ماڵەوە.',
      c21: 'ئێوارە. مامۆستای ئیسپانی دێتە خولەکە.'
    }
  },
  TR: {
    subtitle: 'Selamlaşma',
    description: 'Barîn ve Çiyager ile günün her saatinde nasıl selam verildiğini öğren.',
    meanings: {
      morning: 'Günaydın',
      day: 'İyi günler',
      evening: 'İyi akşamlar',
      night: 'İyi geceler'
    },
    notes: {
      morning: 'Sabah erken saatlerde söylenir.',
      day: 'Gün içinde, “merhaba” der gibi söylenir.',
      evening: 'Akşamüstü ve akşam söylenir.',
      night: 'Gece, ayrılırken ya da yatarken söylenir.'
    },
    lessons: {
      'silavdan-1': 'Sabah ve gün içinde selam',
      'silavdan-2': 'Akşam ve gece selamı',
      'silavdan-3': 'Hangi saatte hangi selam?',
      'silavdan-4': 'Barîn ve Çiyager’in bir günü',
      'silavdan-5': 'Ünite tekrarı'
    },
    captions: {
      c1: 'Sabah. Barîn üniversiteye giderken Çiyager’i görüyor.',
      c2: 'Öğle arası. Çiyager parkta Barîn’e rastlıyor.',
      c3: 'Sabah, güneş yeni doğuyor.',
      c4: 'Öğleden sonra, güneş tepede.',
      c5: 'Üniversite. Öğretmen sınıfa giriyor.',
      c6: 'Akşam. Barîn eve dönüyor, kapıda Çiyager’i görüyor.',
      c7: 'Gece. Barîn yatmadan önce ninesine iyi geceler diyor.',
      c8: 'Gece, herkes uyumaya gidiyor.',
      c9: 'Akşam, güneş batıyor.',
      c10: 'Gece. Barîn’in amca kızı Roza telefonu kapatmak üzere.',
      c11: 'Sabah erkenden kahvaltı.',
      c12: 'Öğleden sonra, çarşıda.',
      c13: 'Akşamüstü, iş çıkışı.',
      c14: 'Gece yarısına doğru.',
      c15: 'Evde. Barîn uyanıyor, ninesi mutfakta.',
      c16: 'Üniversite kapısı. Barîn, Çiyager’i görüyor.',
      c17: 'Öğle arası. Öğretmen bahçede.',
      c18: 'Akşam. Barîn ve Çiyager parkta buluşuyor.',
      c19: 'Gece. Barîn odasına gidiyor.',
      c20: 'Barîn, Çiyager’den ayrılıp eve gidiyor.',
      c21: 'Akşam. İspanyolca öğretmeni kursa geliyor.'
    }
  },
  EN: {
    subtitle: 'Greetings',
    description: 'Learn with Barîn and Çiyager how to greet people at every time of day.',
    meanings: {
      morning: 'Good morning',
      day: 'Good day',
      evening: 'Good evening',
      night: 'Good night'
    },
    notes: {
      morning: 'Said early in the morning.',
      day: 'Said during the day, like “hello”.',
      evening: 'Said in the late afternoon and evening.',
      night: 'Said at night, when leaving or going to bed.'
    },
    lessons: {
      'silavdan-1': 'Greetings for morning and daytime',
      'silavdan-2': 'Evening and night greetings',
      'silavdan-3': 'Which greeting at which time?',
      'silavdan-4': 'A day with Barîn and Çiyager',
      'silavdan-5': 'Unit review'
    },
    captions: {
      c1: 'Morning. Barîn sees Çiyager on her way to university.',
      c2: 'Lunch break. Çiyager runs into Barîn in the park.',
      c3: 'Morning, the sun is just rising.',
      c4: 'Afternoon, the sun is high.',
      c5: 'University. The teacher walks into the classroom.',
      c6: 'Evening. Barîn comes home and sees Çiyager at the door.',
      c7: 'Night. Barîn says good night to her grandma before bed.',
      c8: 'Night, everyone is going to sleep.',
      c9: 'Evening, the sun is setting.',
      c10: 'Night. Roza, Barîn’s cousin, is about to hang up the phone.',
      c11: 'An early breakfast.',
      c12: 'Afternoon, at the market.',
      c13: 'Early evening, after work.',
      c14: 'Close to midnight.',
      c15: 'At home. Barîn wakes up; grandma is in the kitchen.',
      c16: 'University gate. Barîn sees Çiyager.',
      c17: 'Lunch break. The teacher is in the schoolyard.',
      c18: 'Evening. Barîn and Çiyager meet in the park.',
      c19: 'Night. Barîn goes to her room.',
      c20: 'Barîn says goodbye to Çiyager and heads home.',
      c21: 'Evening. The Spanish teacher arrives at the course.'
    }
  },
  DE: {
    subtitle: 'Begrüßung',
    description: 'Lerne mit Barîn und Çiyager, wie man zu jeder Tageszeit grüßt.',
    meanings: {
      morning: 'Guten Morgen',
      day: 'Guten Tag',
      evening: 'Guten Abend',
      night: 'Gute Nacht'
    },
    notes: {
      morning: 'Wird früh am Morgen gesagt.',
      day: 'Wird tagsüber gesagt, wie „Hallo“.',
      evening: 'Wird am späten Nachmittag und am Abend gesagt.',
      night: 'Wird nachts gesagt, beim Abschied oder vor dem Schlafen.'
    },
    lessons: {
      'silavdan-1': 'Grüße am Morgen und am Tag',
      'silavdan-2': 'Grüße am Abend und in der Nacht',
      'silavdan-3': 'Welcher Gruß zu welcher Zeit?',
      'silavdan-4': 'Ein Tag mit Barîn und Çiyager',
      'silavdan-5': 'Wiederholung der Einheit'
    },
    captions: {
      c1: 'Morgen. Barîn sieht Çiyager auf dem Weg zur Uni.',
      c2: 'Mittagspause. Çiyager trifft Barîn im Park.',
      c3: 'Morgen, die Sonne geht gerade auf.',
      c4: 'Nachmittag, die Sonne steht hoch.',
      c5: 'Universität. Die Dozentin kommt in den Hörsaal.',
      c6: 'Abend. Barîn kommt nach Hause und sieht Çiyager an der Tür.',
      c7: 'Nacht. Barîn sagt ihrer Oma vor dem Schlafengehen gute Nacht.',
      c8: 'Nacht, alle gehen schlafen.',
      c9: 'Abend, die Sonne geht unter.',
      c10: 'Nacht. Roza, Barîns Cousine, will gleich auflegen.',
      c11: 'Frühes Frühstück.',
      c12: 'Nachmittag, auf dem Markt.',
      c13: 'Früher Abend, nach der Arbeit.',
      c14: 'Kurz vor Mitternacht.',
      c15: 'Zu Hause. Barîn wacht auf, Oma ist in der Küche.',
      c16: 'Am Tor der Uni. Barîn sieht Çiyager.',
      c17: 'Mittagspause. Die Lehrerin ist auf dem Schulhof.',
      c18: 'Abend. Barîn und Çiyager treffen sich im Park.',
      c19: 'Nacht. Barîn geht in ihr Zimmer.',
      c20: 'Barîn verabschiedet sich von Çiyager und geht nach Hause.',
      c21: 'Abend. Die Spanischlehrerin kommt zum Kurs.'
    }
  },
  FR: {
    subtitle: 'Salutations',
    description: 'Apprends avec Barîn et Çiyager à saluer à chaque moment de la journée.',
    meanings: {
      morning: 'Bonjour (le matin)',
      day: 'Bonjour',
      evening: 'Bonsoir',
      night: 'Bonne nuit'
    },
    notes: {
      morning: 'Se dit tôt le matin.',
      day: 'Se dit dans la journée, comme « salut ».',
      evening: 'Se dit en fin d’après-midi et le soir.',
      night: 'Se dit la nuit, en partant ou avant de dormir.'
    },
    lessons: {
      'silavdan-1': 'Saluer le matin et la journée',
      'silavdan-2': 'Saluer le soir et la nuit',
      'silavdan-3': 'Quelle salutation à quelle heure ?',
      'silavdan-4': 'Une journée avec Barîn et Çiyager',
      'silavdan-5': 'Révision de l’unité'
    },
    captions: {
      c1: 'Matin. En allant à l’université, Barîn voit Çiyager.',
      c2: 'Pause de midi. Çiyager croise Barîn au parc.',
      c3: 'Matin, le soleil se lève.',
      c4: 'Après-midi, le soleil est haut.',
      c5: 'Université. La professeure entre en classe.',
      c6: 'Soir. Barîn rentre et voit Çiyager devant la porte.',
      c7: 'Nuit. Avant de dormir, Barîn dit bonne nuit à sa mamie.',
      c8: 'Nuit, tout le monde va se coucher.',
      c9: 'Soir, le soleil se couche.',
      c10: 'Nuit. Roza, la cousine de Barîn, va bientôt raccrocher.',
      c11: 'Petit-déjeuner très tôt.',
      c12: 'Après-midi, au marché.',
      c13: 'Fin d’après-midi, après le travail.',
      c14: 'Presque minuit.',
      c15: 'À la maison. Barîn se réveille, sa mamie est dans la cuisine.',
      c16: 'Devant l’université. Barîn voit Çiyager.',
      c17: 'Pause de midi. La professeure est dans la cour.',
      c18: 'Soir. Barîn et Çiyager se retrouvent au parc.',
      c19: 'Nuit. Barîn va dans sa chambre.',
      c20: 'Barîn quitte Çiyager et rentre chez elle.',
      c21: 'Soir. La professeure d’espagnol arrive au cours.'
    }
  },
  IT: {
    subtitle: 'Saluti',
    description: 'Impara con Barîn e Çiyager a salutare in ogni momento della giornata.',
    meanings: {
      morning: 'Buongiorno',
      day: 'Buon pomeriggio',
      evening: 'Buonasera',
      night: 'Buonanotte'
    },
    notes: {
      morning: 'Si dice la mattina presto.',
      day: 'Si dice durante il giorno, come «ciao».',
      evening: 'Si dice nel tardo pomeriggio e la sera.',
      night: 'Si dice di notte, quando ci si saluta o si va a dormire.'
    },
    lessons: {
      'silavdan-1': 'Saluti del mattino e del giorno',
      'silavdan-2': 'Saluti della sera e della notte',
      'silavdan-3': 'Quale saluto a quale ora?',
      'silavdan-4': 'Una giornata con Barîn e Çiyager',
      'silavdan-5': 'Ripasso dell’unità'
    },
    captions: {
      c1: 'Mattina. Barîn vede Çiyager mentre va all’università.',
      c2: 'Pausa pranzo. Çiyager incontra Barîn al parco.',
      c3: 'Mattina, il sole sta sorgendo.',
      c4: 'Pomeriggio, il sole è alto.',
      c5: 'Università. La docente entra in aula.',
      c6: 'Sera. Barîn torna a casa e vede Çiyager alla porta.',
      c7: 'Notte. Prima di dormire Barîn dice buonanotte alla nonna.',
      c8: 'Notte, tutti vanno a dormire.',
      c9: 'Sera, il sole tramonta.',
      c10: 'Notte. Roza, la cugina di Barîn, sta per chiudere la telefonata.',
      c11: 'Colazione di buon’ora.',
      c12: 'Pomeriggio, al mercato.',
      c13: 'Tardo pomeriggio, dopo il lavoro.',
      c14: 'Quasi mezzanotte.',
      c15: 'A casa. Barîn si sveglia, la nonna è in cucina.',
      c16: 'Cancello dell’università. Barîn vede Çiyager.',
      c17: 'Pausa pranzo. L’insegnante è in cortile.',
      c18: 'Sera. Barîn e Çiyager si incontrano al parco.',
      c19: 'Notte. Barîn va in camera sua.',
      c20: 'Barîn saluta Çiyager e torna a casa.',
      c21: 'Sera. L’insegnante di spagnolo arriva al corso.'
    }
  },
  AR: {
    subtitle: 'التحية',
    description: 'تعلّم مع بارين وچياگر كيف تُلقى التحية في كل أوقات اليوم.',
    meanings: {
      morning: 'صباح الخير',
      day: 'نهارك سعيد',
      evening: 'مساء الخير',
      night: 'تصبح على خير'
    },
    notes: {
      morning: 'تُقال في الصباح الباكر.',
      day: 'تُقال خلال النهار، مثل «مرحبًا».',
      evening: 'تُقال في آخر النهار وفي المساء.',
      night: 'تُقال في الليل، عند الوداع أو قبل النوم.'
    },
    lessons: {
      'silavdan-1': 'تحية الصباح والنهار',
      'silavdan-2': 'تحية المساء والليل',
      'silavdan-3': 'أي تحية في أي وقت؟',
      'silavdan-4': 'يوم مع بارين وچياگر',
      'silavdan-5': 'مراجعة الوحدة'
    },
    captions: {
      c1: 'الصباح. بارين ترى چياگر وهي في طريقها إلى الجامعة.',
      c2: 'استراحة الظهر. چياگر يلتقي بارين في الحديقة.',
      c3: 'الصباح، الشمس تشرق للتو.',
      c4: 'بعد الظهر، الشمس في كبد السماء.',
      c5: 'الجامعة. المعلمة تدخل القاعة.',
      c6: 'المساء. بارين تعود إلى البيت وترى چياگر عند الباب.',
      c7: 'الليل. قبل النوم تقول بارين لجدتها: تصبحين على خير.',
      c8: 'الليل، الجميع يذهبون إلى النوم.',
      c9: 'المساء، الشمس تغرب.',
      c10: 'الليل. روزا، ابنة عم بارين، على وشك إنهاء المكالمة.',
      c11: 'فطور في الصباح الباكر.',
      c12: 'بعد الظهر، في السوق.',
      c13: 'قبيل المساء، بعد العمل.',
      c14: 'قرب منتصف الليل.',
      c15: 'في البيت. بارين تستيقظ وجدتها في المطبخ.',
      c16: 'باب الجامعة. بارين ترى چياگر.',
      c17: 'استراحة الظهر. المعلمة في ساحة المدرسة.',
      c18: 'المساء. بارين وچياگر يلتقيان في الحديقة.',
      c19: 'الليل. بارين تذهب إلى غرفتها.',
      c20: 'بارين تودّع چياگر وتعود إلى البيت.',
      c21: 'المساء. معلمة الإسبانية تصل إلى الدورة.'
    }
  },
  FA: {
    subtitle: 'سلام و احوالپرسی',
    description: 'با بارین و چیاگر یاد بگیر در هر ساعت روز چگونه سلام کنی.',
    meanings: {
      morning: 'صبح بخیر',
      day: 'روز بخیر',
      evening: 'عصر بخیر',
      night: 'شب بخیر'
    },
    notes: {
      morning: 'صبح زود گفته می‌شود.',
      day: 'در طول روز، مثل «سلام» گفته می‌شود.',
      evening: 'نزدیک غروب و عصر گفته می‌شود.',
      night: 'شب، هنگام خداحافظی یا پیش از خواب گفته می‌شود.'
    },
    lessons: {
      'silavdan-1': 'سلام صبح و روز',
      'silavdan-2': 'سلام عصر و شب',
      'silavdan-3': 'کدام سلام در کدام ساعت؟',
      'silavdan-4': 'یک روز با بارین و چیاگر',
      'silavdan-5': 'مرور واحد'
    },
    captions: {
      c1: 'صبح. بارین در راه دانشگاه چیاگر را می‌بیند.',
      c2: 'وقت ناهار. چیاگر در پارک بارین را می‌بیند.',
      c3: 'صبح، خورشید تازه طلوع می‌کند.',
      c4: 'بعدازظهر، خورشید بالای آسمان است.',
      c5: 'دانشگاه. استاد وارد کلاس می‌شود.',
      c6: 'عصر. بارین به خانه برمی‌گردد و چیاگر را دم در می‌بیند.',
      c7: 'شب. بارین پیش از خواب به مادربزرگش شب بخیر می‌گوید.',
      c8: 'شب، همه به خواب می‌روند.',
      c9: 'عصر، خورشید غروب می‌کند.',
      c10: 'شب. روزا، دخترعموی بارین، می‌خواهد تلفن را قطع کند.',
      c11: 'صبحانه در صبح زود.',
      c12: 'بعدازظهر، در بازار.',
      c13: 'نزدیک غروب، بعد از کار.',
      c14: 'نزدیک نیمه‌شب.',
      c15: 'در خانه. بارین بیدار می‌شود، مادربزرگ در آشپزخانه است.',
      c16: 'دم در دانشگاه. بارین چیاگر را می‌بیند.',
      c17: 'وقت ناهار. معلم در حیاط مدرسه است.',
      c18: 'عصر. بارین و چیاگر در پارک همدیگر را می‌بینند.',
      c19: 'شب. بارین به اتاقش می‌رود.',
      c20: 'بارین از چیاگر خداحافظی می‌کند و به خانه می‌رود.',
      c21: 'عصر. معلم اسپانیایی به کلاس می‌آید.'
    }
  }
};

export default text;
