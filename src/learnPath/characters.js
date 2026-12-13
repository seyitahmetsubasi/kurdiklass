// Karakterên çîrokê. Barîn û Çiyager karakterên sereke ne.
// Karakterên alîkar (yan karakter) dikarin li vir werin zêdekirin.
// look: rengê porê/kincan ji bo avatarê SVG.
const CHARACTERS = {
  barin: {
    name: 'Barîn',
    main: true,
    side: 'left',
    bg: '#fee2e2',
    look: { skin: '#f2c9a0', hair: '#3b2416', shirt: '#dc2626', longHair: true }
  },
  ciyager: {
    name: 'Çiyager',
    main: true,
    side: 'right',
    bg: '#dcfce7',
    look: { skin: '#e8b98d', hair: '#1f1a17', shirt: '#16a34a', longHair: false }
  },
  ogretmen: {
    name: 'Öğretmen',
    side: 'left',
    bg: '#dbeafe',
    look: { skin: '#eac09a', hair: '#6b6b6b', shirt: '#2563eb', longHair: false, glasses: true }
  },
  nine: {
    name: 'Nine',
    side: 'left',
    bg: '#f3e8ff',
    look: { skin: '#efc6a3', hair: '#d4d4d8', shirt: '#9333ea', longHair: false, scarf: true }
  }
};

export default CHARACTERS;
