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
  // Delal: hevala Barînê ji beşeke din (UNÎTE 1, 2026-12-25). Wêneyê Seyit Ahmet (2026-12-27).
  delal: {
    name: 'Delal',
    gender: 'f',
    side: 'right',
    bg: '#e9e1f3',
    photo: '/karakter/delal.webp',
    look: { skin: '#e9bd98', hair: '#2a1a14', shirt: '#b5527a', longHair: true }
  },
  // Firoşkar: firoşkarê sûkê (UNÎTE 7). Wêneyê Seyit Ahmet (2026-12-27).
  firoskar: {
    name: 'Firoşkar',
    gender: 'm',
    side: 'left',
    bg: '#fef3c7',
    photo: '/karakter/firoskar.webp',
    look: { skin: '#d9a47a', hair: '#2b211b', shirt: '#7c5a2b', longHair: false }
  },
  // Karakterên diyalogên destpêka dersan (2026-12-26). Wêneyên wan hê tune ne: avatara SVG.
  // Zerya: hevala malê ya Barînê, xwendekara mamostetiyê. Wêneyê Seyit Ahmet (2026-12-27).
  zerya: {
    name: 'Zerya',
    gender: 'f',
    side: 'right',
    bg: '#f6dcd2',
    photo: '/karakter/zerya.webp',
    look: { skin: '#e7b892', hair: '#5a3a22', shirt: '#4f7d3a', longHair: true }
  },
  // Bapîr Xelîl: bapîrê Barînê.
  bapir: {
    name: 'Bapîr',
    gender: 'm',
    side: 'left',
    bg: '#eef0f3',
    look: { skin: '#e5b48c', hair: '#cfcfd4', shirt: '#4b5563', longHair: false }
  },
  // Bav Emîn: bavê Barînê. Wêneyê Seyit Ahmet (2026-12-31).
  bav: {
    name: 'Bav',
    gender: 'm',
    side: 'left',
    bg: '#e5eef6',
    photo: '/karakter/bav.webp',
    look: { skin: '#e2b088', hair: '#2b211b', shirt: '#1e4e79', longHair: false }
  },
  // Welat: birayê Barînê yê mezin (23), mîmar. Wêneyê Seyit Ahmet (2026-12-27).
  welat: {
    name: 'Welat',
    gender: 'm',
    side: 'left',
    bg: '#f1ece2',
    photo: '/karakter/welat.webp',
    look: { skin: '#e6b68e', hair: '#1f1a17', shirt: '#8a5a2b', longHair: false }
  },
  // Mazlûm: pismamê Barînê, aşpêj.
  mazlum: {
    name: 'Mazlûm',
    gender: 'm',
    side: 'right',
    bg: '#fbefe0',
    look: { skin: '#dcaa82', hair: '#2b211b', shirt: '#c2410c', longHair: false }
  },
  // Xal Hogir: xalê Barînê, rojnameger.
  xal: {
    name: 'Xal Hogir',
    gender: 'm',
    side: 'left',
    bg: '#eceff7',
    look: { skin: '#e3b28a', hair: '#4b4b4b', shirt: '#334155', longHair: false, glasses: true }
  },
  // Xaltî Avesta: xaltiya Barînê, stranbêj.
  xalti: {
    name: 'Xaltî Avesta',
    gender: 'f',
    side: 'right',
    bg: '#f7e8f1',
    look: { skin: '#ecbf9a', hair: '#3a2418', shirt: '#9d174d', longHair: true }
  },
  // Mamosteyê kursa îspanyolî (UNÎTE 8), ne Mamoste Nûdem. Wêne tune ye: avatara SVG.
  mamostekurs: {
    name: 'Mamoste',
    side: 'left',
    bg: '#e0f2fe',
    look: { skin: '#e3b28a', hair: '#3b2f27', shirt: '#0e7490', longHair: false, glasses: true }
  },
  // Dikandar: xwediyê dikanê (UNÎTE 7).
  dikandar: {
    name: 'Dikandar',
    gender: 'm',
    side: 'left',
    bg: '#fef3c7',
    look: { skin: '#d9a47a', hair: '#3b2f27', shirt: '#166534', longHair: false }
  }
};

export default CHARACTERS;
