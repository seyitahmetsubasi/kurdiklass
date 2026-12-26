// Yekîne 1: Silavdan (selamlaşma).
// Naveroka Kurmancî: çar silav (Beyanîbaş, Rojbaş, Êvarbaş, Şevbaş) û
// navên karakteran (Barîn, Çiyager).
//
// Ev pel bê ziman e: rahênan bi id-yên peyvan (morning, day, evening, night)
// û id-yên sahneyan (c1, c2...) têne nivîsîn. Pirs, wate, not û sahne
// ji ./silavdan.text.js li gorî zimanê malperê tên (bkz. ../i18n.js).
//
// Cureyên rahênanê (bkz. src/learnPath/README.md):
//   intro     – kartê peyva nû (dil naxwe)
//   picture   – li sahneyê/saetê binêre, silava rast hilbijêre
//   translate – dir 'ku-x' (Kurmancî → wate) an 'x-ku' (wate → Kurmancî)
//   build     – peyvê ji perçeyan ava bike
//   match     – Kurmancî ↔ wate
//   dialogue  – di axaftina karakteran de valahiyê dagire (ask: reply|first|bedtime)

import text from './silavdan.text';
import guide from './silavdan.guide';
import MORE, { EXTRA } from './silavdan.more';
import MORE_I18N, { EXTRA_I18N, GUIDE_I18N } from './silavdan.more.i18n';
import { addMoreTexts, applyMore, applyExtra } from './moreKit';

const ALL = ['morning', 'day', 'evening', 'night'];

const SCENES = {
  morning: { icon: '🌅', tone: 'morning' },
  day: { icon: '☀️', tone: 'day' },
  evening: { icon: '🌇', tone: 'evening' },
  night: { icon: '🌙', tone: 'night' }
};

// Wêneyên Seyit Ahmet (2026-12-20): her dem wêneyek (public/silavdan/<dem>.webp).
// Tenê li sahneyên ku binnavîsa wan bi wêneyê re li hev dike tê nîşandan (photo: true).
// Sahneyên din wêneyê xwe yê taybet digirin (photo: '<nav>' → public/silavdan/<nav>.webp).
const scene = (part, time, caption, photo = false) => ({
  ...SCENES[part],
  time,
  caption,
  ...(photo ? { picture: `/silavdan/${photo === true ? part : photo}.webp` } : {})
});

const silavdan = {
  id: 'silavdan',
  // Ne UNÎTE ye: li ser rêyê bi navê xwe tê nîşandan; jimartina UNÎTE bi Hevnasîn dest pê dike
  // (daxwaza Seyit Ahmet, 2026-12-18).
  numbered: false,
  title: 'Silavdan',
  text,
  // Rêber: notên kurt ên rêzimanê (bkz. ./silavdan.guide.js).
  guide,
  words: [
    { id: 'morning', ku: 'Beyanîbaş', parts: ['Beyanî', 'baş'], icon: '🌅' },
    { id: 'day', ku: 'Rojbaş', parts: ['Roj', 'baş'], icon: '☀️' },
    { id: 'evening', ku: 'Êvarbaş', parts: ['Êvar', 'baş'], icon: '🌇' },
    { id: 'night', ku: 'Şevbaş', parts: ['Şev', 'baş'], icon: '🌙' }
  ],
  lessons: [
    {
      id: 'silavdan-1',
      title: 'Beyanîbaş · Rojbaş',
      icon: '🌅',
      exercises: [
        {
          type: 'intro',
          word: 'morning',
          scene: scene('morning', '07:30', 'c1', true),
          lines: [
            { who: 'barin', text: 'Beyanîbaş!' },
            { who: 'ciyager', text: 'Beyanîbaş!' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'morning', options: ['night', 'morning', 'evening'] },
        {
          type: 'intro',
          word: 'day',
          scene: scene('day', '12:30', 'c2', 'park-niro'),
          lines: [
            { who: 'ciyager', text: 'Rojbaş!' },
            { who: 'barin', text: 'Rojbaş!' }
          ]
        },
        { type: 'picture', word: 'morning', scene: scene('morning', '07:00', 'c3', true), options: ['day', 'morning'] },
        { type: 'picture', word: 'day', scene: scene('day', '13:00', 'c4', true), options: ['morning', 'day'] },
        { type: 'translate', dir: 'x-ku', word: 'day', options: ['morning', 'day'] },
        { type: 'build', word: 'morning', tiles: ['baş', 'Roj', 'Beyanî'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: scene('morning', '08:00', 'c5', 'pol-sibe'),
          lines: [
            { who: 'ogretmen', text: 'Beyanîbaş!' },
            { who: 'barin', blank: true }
          ],
          word: 'morning',
          options: ['day', 'morning']
        }
      ]
    },
    {
      id: 'silavdan-2',
      title: 'Êvarbaş · Şevbaş',
      icon: '🌙',
      exercises: [
        {
          type: 'intro',
          word: 'evening',
          scene: scene('evening', '19:00', 'c6', true),
          lines: [
            { who: 'barin', text: 'Êvarbaş!' },
            { who: 'ciyager', text: 'Êvarbaş!' }
          ]
        },
        { type: 'translate', dir: 'ku-x', word: 'evening', options: ['evening', 'morning', 'day'] },
        {
          type: 'intro',
          word: 'night',
          scene: scene('night', '22:00', 'c7', true),
          lines: [
            { who: 'barin', text: 'Şevbaş!' },
            { who: 'nine', text: 'Şevbaş!' }
          ]
        },
        { type: 'picture', word: 'night', scene: scene('night', '22:30', 'c8', true), options: ['evening', 'night', 'morning'] },
        { type: 'picture', word: 'evening', scene: scene('evening', '19:00', 'c9', true), options: ['night', 'day', 'evening'] },
        { type: 'translate', dir: 'x-ku', word: 'night', options: ['night', 'evening', 'day'] },
        { type: 'build', word: 'evening', tiles: ['Şev', 'baş', 'Êvar', 'Roj'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: scene('night', '21:45', 'c10', 'telefon-sev'),
          lines: [
            { who: 'roza', text: 'Şevbaş!' },
            { who: 'barin', blank: true }
          ],
          word: 'night',
          options: ['evening', 'night']
        }
      ]
    },
    {
      id: 'silavdan-3',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 5, mode: 'word', word: 'morning' }],
      title: 'Kîjan saet?',
      icon: '🕖',
      exercises: [
        { type: 'match', words: [...ALL] },
        { type: 'picture', word: 'morning', scene: scene('morning', '06:45', 'c11', 'taste'), options: [...ALL] },
        { type: 'picture', word: 'day', scene: scene('day', '14:00', 'c12', true), options: ['night', 'day', 'evening', 'morning'] },
        { type: 'picture', word: 'evening', scene: scene('evening', '18:30', 'c13', true), options: ['morning', 'evening', 'day', 'night'] },
        { type: 'picture', word: 'night', scene: scene('night', '23:00', 'c14', true), options: ['day', 'morning', 'night', 'evening'] },
        { type: 'translate', dir: 'ku-x', word: 'day', options: ['night', 'day', 'morning', 'evening'] },
        { type: 'build', word: 'night', tiles: ['Êvar', 'baş', 'Beyanî', 'Şev'] }
      ]
    },
    {
      id: 'silavdan-4',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 5, mode: 'word', word: 'day' }],
      title: 'Rojek bi Barînê û Çiyagerî re',
      icon: '📖',
      exercises: [
        {
          type: 'dialogue',
          ask: 'reply',
          scene: scene('morning', '07:15', 'c15', 'taste'),
          lines: [
            { who: 'nine', text: 'Beyanîbaş!' },
            { who: 'barin', blank: true }
          ],
          word: 'morning',
          options: ['night', 'morning', 'evening']
        },
        {
          type: 'dialogue',
          ask: 'first',
          scene: scene('morning', '08:00', 'c16', true),
          lines: [
            { who: 'barin', blank: true },
            { who: 'ciyager', text: 'Beyanîbaş!' }
          ],
          word: 'morning',
          options: ['morning', 'night', 'evening']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: scene('day', '12:30', 'c17', 'hewse-niro'),
          lines: [
            { who: 'ogretmen', text: 'Rojbaş!' },
            { who: 'ciyager', blank: true }
          ],
          word: 'day',
          options: ['evening', 'day', 'night']
        },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: scene('evening', '18:45', 'c18', 'park-evar'),
          lines: [
            { who: 'ciyager', text: 'Êvarbaş!' },
            { who: 'barin', blank: true }
          ],
          word: 'evening',
          options: ['morning', 'evening', 'day']
        },
        {
          type: 'dialogue',
          ask: 'bedtime',
          scene: scene('night', '22:00', 'c19', true),
          lines: [
            { who: 'barin', blank: true },
            { who: 'nine', text: 'Şevbaş!' }
          ],
          word: 'night',
          options: ['day', 'evening', 'night']
        },
        { type: 'translate', dir: 'x-ku', word: 'morning', options: ['day', 'morning', 'evening', 'night'] }
      ]
    },
    {
      id: 'silavdan-5',
      // Bersiva nivîskî: piştî rahênana bi rêza `after` (bkz. ../typed.js).
      typed: [{ after: 3, mode: 'word', word: 'evening' }, { after: 5, mode: 'word', word: 'night' }],
      title: 'Dubarekirin',
      icon: '⭐',
      exercises: [
        { type: 'match', words: [...ALL].reverse() },
        { type: 'translate', dir: 'x-ku', word: 'evening', options: [...ALL] },
        { type: 'translate', dir: 'ku-x', word: 'night', options: ['morning', 'evening', 'night', 'day'] },
        { type: 'build', word: 'day', tiles: ['baş', 'Şev', 'Roj', 'Beyanî'] },
        { type: 'picture', word: 'night', scene: scene('night', '21:30', 'c20', 'xatir-sev'), options: ['evening', 'night', 'day', 'morning'] },
        {
          type: 'dialogue',
          ask: 'reply',
          scene: scene('evening', '19:30', 'c21', 'kurs-evar'),
          lines: [
            { who: 'ogretmen', text: 'Êvarbaş!' },
            { who: 'ciyager', blank: true }
          ],
          word: 'evening',
          options: ['day', 'night', 'evening', 'morning']
        },
        { type: 'build', word: 'morning', tiles: ['Roj', 'Beyanî', 'baş', 'Êvar'] }
      ]
    }
  ]
};

// Hevokên zêde û axaftinên kurt ji bo valahiyên unîteyê (2026-12-24; bkz. ./silavdan.more.js).
addMoreTexts(text, MORE, MORE_I18N);
applyMore(silavdan, MORE);
applyExtra(silavdan, text, EXTRA, EXTRA_I18N);
Object.entries(GUIDE_I18N).forEach(([lang, t]) => Object.assign(guide.text[lang], t));

export default silavdan;
