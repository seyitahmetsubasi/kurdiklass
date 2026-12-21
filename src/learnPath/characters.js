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
  }
};

export default CHARACTERS;
