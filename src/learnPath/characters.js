// Karakterên çîrokê. Barîn û Çiyager karakterên sereke ne.
// Karakterên alîkar (yan karakter) dikarin li vir werin zêdekirin.
// photo: wêneyê karakterê (avatara gilover). Heke bar nebe, avatara SVG (look) tê nîşandan.
// look: rengê porê/kincan ji bo avatarê SVG.
// gender: 'f' jin, 'm' mêr — ji bo lîsteya tomarkirinê ya rêveber (-m- / -n-).
const CHARACTERS = {
  barin: {
    name: 'Barîn',
    gender: 'f',
    main: true,
    side: 'left',
    bg: '#FDF0CF',
    photo: '/karakter/barin.webp',
    look: { skin: '#f2c9a0', hair: '#3b2416', shirt: '#7a2240', longHair: true }
  },
  ciyager: {
    name: 'Çiyager',
    gender: 'm',
    main: true,
    side: 'right',
    bg: '#E8F1EC',
    photo: '/karakter/ciyager.webp',
    look: { skin: '#e8b98d', hair: '#1f1a17', shirt: '#0f5257', longHair: false }
  },
  ogretmen: {
    name: 'Mamoste',
    gender: 'f',
    side: 'left',
    bg: '#dbeafe',
    // Heman mamosteya wêneyên Hevnasîn û Silavdanê (wêneyê Seyit Ahmet, 2026-12-20).
    photo: '/karakter/mamoste.webp',
    look: { skin: '#eac09a', hair: '#7a5232', shirt: '#6b7a3a', longHair: true, glasses: true }
  },
  // Roza: dotmama Barînê (keça apê wê), heman kesa wêneyê dotmamê yê Malbatê (Seyit Ahmet, 2026-12-20).
  roza: {
    name: 'Roza',
    gender: 'f',
    side: 'right',
    bg: '#fdeee3',
    photo: '/karakter/roza.webp',
    look: { skin: '#eebd96', hair: '#3a2418', shirt: '#efe6d6', longHair: true }
  },
  nine: {
    name: 'Dapîr',
    gender: 'f',
    side: 'left',
    bg: '#f3e8ff',
    // Heman dapîra wêneya Malbatê (Seyit Ahmet, 2026-12-20).
    photo: '/karakter/dapir.webp',
    look: { skin: '#efc6a3', hair: '#d4d4d8', shirt: '#9333ea', longHair: false, scarf: true }
  },
  // Rojîn: xwişka Barînê (wêneyê Seyit Ahmet ê çavşîn, 2026-12-20). Di UNÎTE 6 û 7 de dipeyive.
  rojin: {
    name: 'Rojîn',
    gender: 'f',
    side: 'right',
    bg: '#e6eef8',
    photo: '/karakter/rojin.webp',
    look: { skin: '#eebd96', hair: '#141414', shirt: '#4a6fa5', longHair: true }
  },
  // Dayik: Esmer, diya Barîn û Rojînê (wêneyê dayikê yê Seyit Ahmet). UNÎTE 6.
  dayik: {
    name: 'Dayik',
    gender: 'f',
    side: 'left',
    bg: '#e3f0ee',
    photo: '/karakter/dayik.webp',
    look: { skin: '#e9b993', hair: '#3a2418', shirt: '#1f6b6b', longHair: true }
  },
  // Delal: hevala Barînê ji beşeke din (UNÎTE 1, 2026-12-25). Wêne hê tune ye: avatara SVG.
  delal: {
    name: 'Delal',
    gender: 'f',
    side: 'right',
    bg: '#f6e7f0',
    look: { skin: '#e9bd98', hair: '#2a1a14', shirt: '#b5527a', longHair: true }
  },
  // Firoşkar: firoşkarê sûkê (UNÎTE 7). Wêne tune ye: avatara SVG.
  firoskar: {
    name: 'Firoşkar',
    gender: 'm',
    side: 'left',
    bg: '#fef3c7',
    look: { skin: '#d9a47a', hair: '#2b211b', shirt: '#7c5a2b', longHair: false }
  }
};

export default CHARACTERS;
