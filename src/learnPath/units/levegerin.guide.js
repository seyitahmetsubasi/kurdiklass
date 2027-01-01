// Rêbera unîteya "Lêvegerîn": notên kurt ên rêzimanê. Mînak tenê ji hevokên unîteyê ne.
// AR, FA, CKB, ZZA bi makîneyê hatine nivîsîn; hêj nehatine kontrolkirin.

const tips = [
  {
    "id": "xwe_nasandin",
    "examples": [
      {
        "ku": "Navê min Roza ye."
      },
      {
        "ku": "Ez ji Semsûrê me."
      },
      {
        "ku": "Ez li Dîlokê dijîm."
      },
      {
        "ku": "Ez bîst û pênc salî me."
      }
    ]
  },
  {
    "id": "tewang",
    "examples": [
      {
        "ku": "Li ser milên Dehaqî du mar hene."
      },
      {
        "ku": "Kawa û gel li dijî Dehaqî radibin."
      },
      {
        "ku": "Ez Barînê nas dikim."
      }
    ]
  },
  {
    "id": "dubare",
    "examples": [
      {
        "ku": "Ez dixwazim bi îspanyolî baş biaxivim."
      },
      {
        "ku": "Divê em her roj bixwînin."
      },
      {
        "ku": "Îspanyolîya min îro ji duh baştir e."
      },
      {
        "ku": "Kurdî ji bo min zimanê herî xweş e."
      }
    ]
  }
];

const text = {
  KU: {
    "xwe_nasandin.title": "Xwe nasandin",
    "xwe_nasandin.body": "[Navê min Roza ye.] [Ez ji Semsûrê me.] [Ez li Dîlokê dijîm.] [Ez bîst û pênc salî me.]\n[Ez karê nivîskarîyê dikim.] [Ez bi sê zimanan dizanim.] [Du zarokên min hene.]",
    "tewang.title": "Tewang: Dehaqî, Barînê",
    "tewang.body": "Navê mêr di tewangê de -î distîne: [Li ser milên Dehaqî du mar hene.] [Kawa û gel li dijî Dehaqî radibin.]\nNavê jinê -ê distîne: [Ez Barînê nas dikim.]",
    "dubare.title": "Daxwaz, divê û paye",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] [Ez dikarim helbestekê bixwînim.] [Divê em her roj bixwînin.] [Bila ew jî bên.]\nPaye: [Îspanyolîya min îro ji duh baştir e.] [Kurdî ji bo min zimanê herî xweş e.]",
  },
  ZZA: {
    "xwe_nasandin.title": "Xo naskerdiş",
    "xwe_nasandin.body": "[Navê min Roza ye.] (Nameyê mi Roza yo.) [Ez ji Semsûrê me.] (Ez Semsûr ra ya.) [Ez li Dîlokê dijîm.] (Ez Dîlok de ciwîyena.) [Ez bîst û pênc salî me.] (Ez vîst û panc serre ya.)\n[Ez karê nivîskarîyê dikim.] (Ez karê nuştoxîye kena.) [Ez bi sê zimanan dizanim.] (Ez hîrê ziwanan zana.) [Du zarokên min hene.] (Di domanê mi estê.)",
    "tewang.title": "Tewang: Dehaqî, Barînê",
    "tewang.body": "Nameyê nêrî tewang de -î geno: [Li ser milên Dehaqî du mar hene.] (Pîlanê Dehaqî ser o di marî estê.) [Kawa û gel li dijî Dehaqî radibin.] (Kawa û gel Dehaqî rê serê xo wedarenê.)\nNameyê makî -ê geno: [Ez Barînê nas dikim.] (Ez Barîne nas kena.)",
    "dubare.title": "Waştiş, “divê” (gerek) û derece",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (Ez wazena bi îspanyolkî rind qisey bikerî.) [Ez dikarim helbestekê bixwînim.] (Ez eşkena yew şîîr biwanî.) [Divê em her roj bixwînin.] (Gerek ma her roj biwanîme.) [Bila ew jî bên.] (Wa ê zî bêrê.)\nDerece: [Îspanyolîya min îro ji duh baştir e.] (Îspanyolkîya mi ewro vizêrî ra hîna rind a.) [Kurdî ji bo min zimanê herî xweş e.] (Kurdkî mi rê ziwano tewr weş o.)",
  },
  CKB: {
    "xwe_nasandin.title": "خۆناساندن",
    "xwe_nasandin.body": "[Navê min Roza ye.] (ناوی من ڕۆزایە.) [Ez ji Semsûrê me.] (خەڵکی سەمسوورم.) [Ez li Dîlokê dijîm.] (لە دیلۆک دەژیم.) [Ez bîst û pênc salî me.] (تەمەنم بیست و پێنج ساڵە.)\n[Ez karê nivîskarîyê dikim.] (کاری نووسەری دەکەم.) [Ez bi sê zimanan dizanim.] (سێ زمان دەزانم.) [Du zarokên min hene.] (دوو منداڵم هەیە.)",
    "tewang.title": "چەماندن: Dehaqî، Barînê",
    "tewang.body": "ناوی نێر لە چەماندندا (tewang) ‎-î وەردەگرێت: [Li ser milên Dehaqî du mar hene.] (لەسەر شانەکانی زوحاک دوو مار هەیە.) [Kawa û gel li dijî Dehaqî radibin.] (کاوە و گەل لە دژی زوحاک ڕادەپەڕن.)\nناوی مێ ‎-ê وەردەگرێت: [Ez Barînê nas dikim.] (بارین دەناسم.)",
    "dubare.title": "ویست، «divê» (دەبێت) و پلەی ئاوەڵناو",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (دەمەوێت بە باشی بە ئیسپانی قسە بکەم.) [Ez dikarim helbestekê bixwînim.] (دەتوانم شیعرێک بخوێنمەوە.) [Divê em her roj bixwînin.] (دەبێت هەموو ڕۆژێک بخوێنین.) [Bila ew jî bên.] (با ئەوانیش بێن.)\nپلەی ئاوەڵناو: [Îspanyolîya min îro ji duh baştir e.] (ئیسپانییەکەم ئەمڕۆ لە دوێنێ باشترە.) [Kurdî ji bo min zimanê herî xweş e.] (کوردی بۆ من جوانترین زمانە.)",
  },
  TR: {
    "xwe_nasandin.title": "Kendini tanıtma",
    "xwe_nasandin.body": "[Navê min Roza ye.] (Benim adım Roza.) [Ez ji Semsûrê me.] (Semsûrluyum.) [Ez li Dîlokê dijîm.] (Dîlok'ta yaşıyorum.) [Ez bîst û pênc salî me.] (Yirmi beş yaşındayım.)\n[Ez karê nivîskarîyê dikim.] (Yazarlık yapıyorum.) [Ez bi sê zimanan dizanim.] (Üç dil biliyorum.) [Du zarokên min hene.] (İki çocuğum var.)",
    "tewang.title": "Bükünlü hâl (tewang): Dehaqî, Barînê",
    "tewang.body": "Erkek isimleri bükünlü hâlde -î alır: [Li ser milên Dehaqî du mar hene.] (Dehaq'ın omuzlarında iki yılan var.) [Kawa û gel li dijî Dehaqî radibin.] (Kawa ve halk Dehaq'a karşı ayaklanır.)\nKadın isimleri -ê alır: [Ez Barînê nas dikim.] (Barîn'i tanıyorum.)",
    "dubare.title": "İstek, divê ve karşılaştırma",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (İspanyolcayı iyi konuşmak istiyorum.) [Ez dikarim helbestekê bixwînim.] (Bir şiir okuyabilirim.) [Divê em her roj bixwînin.] (Her gün okumalıyız.) [Bila ew jî bên.] (Onlar da gelsin.)\nKarşılaştırma: [Îspanyolîya min îro ji duh baştir e.] (İspanyolcam bugün dünden daha iyi.) [Kurdî ji bo min zimanê herî xweş e.] (Kürtçe benim için en güzel dil.)",
  },
  EN: {
    "xwe_nasandin.title": "Introducing yourself",
    "xwe_nasandin.body": "[Navê min Roza ye.] (My name is Roza.) [Ez ji Semsûrê me.] (I am from Semsûr.) [Ez li Dîlokê dijîm.] (I live in Dîlok.) [Ez bîst û pênc salî me.] (I am twenty-five years old.)\n[Ez karê nivîskarîyê dikim.] (I work as a writer.) [Ez bi sê zimanan dizanim.] (I speak three languages.) [Du zarokên min hene.] (I have two children.)",
    "tewang.title": "Oblique case (tewang): Dehaqî, Barînê",
    "tewang.body": "Men's names take -î in the oblique case: [Li ser milên Dehaqî du mar hene.] (There are two snakes on Dehaq's shoulders.) [Kawa û gel li dijî Dehaqî radibin.] (Kawa and the people rise up against Dehaq.)\nWomen's names take -ê: [Ez Barînê nas dikim.] (I know Barîn.)",
    "dubare.title": "Wishes, divê and comparison",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (I want to speak Spanish well.) [Ez dikarim helbestekê bixwînim.] (I can read a poem.) [Divê em her roj bixwînin.] (We must read every day.) [Bila ew jî bên.] (Let them come too.)\nComparison: [Îspanyolîya min îro ji duh baştir e.] (My Spanish is better today than yesterday.) [Kurdî ji bo min zimanê herî xweş e.] (For me, Kurdish is the most beautiful language.)",
  },
  DE: {
    "xwe_nasandin.title": "Sich vorstellen",
    "xwe_nasandin.body": "[Navê min Roza ye.] (Ich heiße Roza.) [Ez ji Semsûrê me.] (Ich komme aus Semsûr.) [Ez li Dîlokê dijîm.] (Ich wohne in Dîlok.) [Ez bîst û pênc salî me.] (Ich bin fünfundzwanzig Jahre alt.)\n[Ez karê nivîskarîyê dikim.] (Ich arbeite als Schriftstellerin.) [Ez bi sê zimanan dizanim.] (Ich spreche drei Sprachen.) [Du zarokên min hene.] (Ich habe zwei Kinder.)",
    "tewang.title": "Obliquus (tewang): Dehaqî, Barînê",
    "tewang.body": "Männliche Namen bekommen im Obliquus -î: [Li ser milên Dehaqî du mar hene.] (Auf Dehaqs Schultern sind zwei Schlangen.) [Kawa û gel li dijî Dehaqî radibin.] (Kawa und das Volk erheben sich gegen Dehaq.)\nWeibliche Namen bekommen -ê: [Ez Barînê nas dikim.] (Ich kenne Barîn.)",
    "dubare.title": "Wünsche, divê und Steigerung",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (Ich möchte gut Spanisch sprechen.) [Ez dikarim helbestekê bixwînim.] (Ich kann ein Gedicht lesen.) [Divê em her roj bixwînin.] (Wir müssen jeden Tag lesen.) [Bila ew jî bên.] (Sie sollen auch kommen.)\nSteigerung: [Îspanyolîya min îro ji duh baştir e.] (Mein Spanisch ist heute besser als gestern.) [Kurdî ji bo min zimanê herî xweş e.] (Für mich ist Kurdisch die schönste Sprache.)",
  },
  FR: {
    "xwe_nasandin.title": "Se présenter",
    "xwe_nasandin.body": "[Navê min Roza ye.] (Je m'appelle Roza.) [Ez ji Semsûrê me.] (Je viens de Semsûr.) [Ez li Dîlokê dijîm.] (J'habite à Dîlok.) [Ez bîst û pênc salî me.] (J'ai vingt-cinq ans.)\n[Ez karê nivîskarîyê dikim.] (Je fais le métier d'écrivain.) [Ez bi sê zimanan dizanim.] (Je connais trois langues.) [Du zarokên min hene.] (J'ai deux enfants.)",
    "tewang.title": "Cas oblique (tewang) : Dehaqî, Barînê",
    "tewang.body": "Au cas oblique, un nom masculin prend -î : [Li ser milên Dehaqî du mar hene.] (Sur les épaules de Dehaq, il y a deux serpents.) [Kawa û gel li dijî Dehaqî radibin.] (Kawa et le peuple se soulèvent contre Dehaq.)\nUn nom féminin prend -ê : [Ez Barînê nas dikim.] (Je connais Barîn.)",
    "dubare.title": "Souhait, obligation et comparaison",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (Je veux bien parler espagnol.) [Ez dikarim helbestekê bixwînim.] (Je peux lire un poème.) [Divê em her roj bixwînin.] (Nous devons lire chaque jour.) [Bila ew jî bên.] (Qu'ils viennent aussi.)\nComparaison : [Îspanyolîya min îro ji duh baştir e.] (Mon espagnol est meilleur aujourd'hui qu'hier.) [Kurdî ji bo min zimanê herî xweş e.] (Pour moi, le kurde est la plus belle langue.)",
  },
  IT: {
    "xwe_nasandin.title": "Presentarsi",
    "xwe_nasandin.body": "[Navê min Roza ye.] (Mi chiamo Roza.) [Ez ji Semsûrê me.] (Sono di Semsûr.) [Ez li Dîlokê dijîm.] (Abito a Dîlok.) [Ez bîst û pênc salî me.] (Ho venticinque anni.)\n[Ez karê nivîskarîyê dikim.] (Faccio il mestiere di scrittrice.) [Ez bi sê zimanan dizanim.] (Conosco tre lingue.) [Du zarokên min hene.] (Ho due figli.)",
    "tewang.title": "Caso obliquo (tewang): Dehaqî, Barînê",
    "tewang.body": "Nel caso obliquo un nome maschile prende -î: [Li ser milên Dehaqî du mar hene.] (Sulle spalle di Dehaq ci sono due serpenti.) [Kawa û gel li dijî Dehaqî radibin.] (Kawa e il popolo si sollevano contro Dehaq.)\nUn nome femminile prende -ê: [Ez Barînê nas dikim.] (Conosco Barîn.)",
    "dubare.title": "Desiderio, obbligo e comparazione",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (Voglio parlare bene lo spagnolo.) [Ez dikarim helbestekê bixwînim.] (Posso leggere una poesia.) [Divê em her roj bixwînin.] (Dobbiamo leggere ogni giorno.) [Bila ew jî bên.] (Che vengano anche loro.)\nComparazione: [Îspanyolîya min îro ji duh baştir e.] (Oggi il mio spagnolo è migliore di ieri.) [Kurdî ji bo min zimanê herî xweş e.] (Per me il curdo è la lingua più bella.)",
  },
  AR: {
    "xwe_nasandin.title": "التعريف بالنفس",
    "xwe_nasandin.body": "[Navê min Roza ye.] (اسمي روزا.) [Ez ji Semsûrê me.] (أنا من سمسور.) [Ez li Dîlokê dijîm.] (أعيش في ديلوك.) [Ez bîst û pênc salî me.] (عمري خمسة وعشرون عامًا.)\n[Ez karê nivîskarîyê dikim.] (أعمل في الكتابة.) [Ez bi sê zimanan dizanim.] (أعرف ثلاث لغات.) [Du zarokên min hene.] (لديّ طفلان.)",
    "tewang.title": "حالة الإمالة (tewang): Dehaqî، Barînê",
    "tewang.body": "في حالة الإمالة يأخذ الاسم المذكّر اللاحقة -î: [Li ser milên Dehaqî du mar hene.] (على كتفَي دهاق أفعيان.) [Kawa û gel li dijî Dehaqî radibin.] (يثور كاوا والشعب على دهاق.)\nويأخذ الاسم المؤنّث اللاحقة -ê: [Ez Barînê nas dikim.] (أعرف بارين.)",
    "dubare.title": "الرغبة والوجوب والمفاضلة",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (أريد أن أتحدّث الإسبانية جيدًا.) [Ez dikarim helbestekê bixwînim.] (أستطيع أن أقرأ قصيدة.) [Divê em her roj bixwînin.] (يجب أن نقرأ كلّ يوم.) [Bila ew jî bên.] (فليأتوا هم أيضًا.)\nالمفاضلة: [Îspanyolîya min îro ji duh baştir e.] (إسبانيّتي اليوم أفضل من الأمس.) [Kurdî ji bo min zimanê herî xweş e.] (الكردية بالنسبة لي أجمل لغة.)",
  },
  FA: {
    "xwe_nasandin.title": "معرفی خود",
    "xwe_nasandin.body": "[Navê min Roza ye.] (نام من روزا است.) [Ez ji Semsûrê me.] (اهل سمسور هستم.) [Ez li Dîlokê dijîm.] (در دیلوک زندگی می‌کنم.) [Ez bîst û pênc salî me.] (بیست و پنج ساله‌ام.)\n[Ez karê nivîskarîyê dikim.] (کار من نویسندگی است.) [Ez bi sê zimanan dizanim.] (سه زبان بلدم.) [Du zarokên min hene.] (دو فرزند دارم.)",
    "tewang.title": "پسوند حالت غیرفاعلی: Dehaqî، Barînê",
    "tewang.body": "نام مذکر در حالت غیرفاعلی (tewang) پسوند ‎-î می‌گیرد: [Li ser milên Dehaqî du mar hene.] (روی شانه‌های ضحاک دو مار هست.) [Kawa û gel li dijî Dehaqî radibin.] (کاوه و مردم علیه ضحاک قیام می‌کنند.)\nنام مؤنث پسوند ‎-ê می‌گیرد: [Ez Barînê nas dikim.] (بارین را می‌شناسم.)",
    "dubare.title": "خواستن، «divê» (باید) و درجه‌ی صفت",
    "dubare.body": "[Ez dixwazim bi îspanyolî baş biaxivim.] (می‌خواهم اسپانیایی را خوب صحبت کنم.) [Ez dikarim helbestekê bixwînim.] (می‌توانم یک شعر بخوانم.) [Divê em her roj bixwînin.] (باید هر روز مطالعه کنیم.) [Bila ew jî bên.] (بگذار آن‌ها هم بیایند.)\nدرجه‌ی صفت: [Îspanyolîya min îro ji duh baştir e.] (اسپانیاییِ من امروز از دیروز بهتر است.) [Kurdî ji bo min zimanê herî xweş e.] (کردی برای من زیباترین زبان است.)",
  },
};

export default { tips, text };
