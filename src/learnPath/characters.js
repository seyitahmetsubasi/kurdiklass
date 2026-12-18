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
    name: 'Mamoste',
    side: 'left',
    bg: '#dbeafe',
    look: { skin: '#eac09a', hair: '#6b6b6b', shirt: '#2563eb', longHair: false, glasses: true }
  },
  nine: {
    name: 'Dapîr',
    side: 'left',
    bg: '#f3e8ff',
    look: { skin: '#efc6a3', hair: '#d4d4d8', shirt: '#9333ea', longHair: false, scarf: true }
  },
  // UNÎTE Hevnasîn: du xwendekar di roja yekem a kursê de (ji tabloya Seyit Ahmet).
  berfin: {
    name: 'Berfin',
    side: 'left',
    bg: '#fef3c7',
    look: { skin: '#f0c49b', hair: '#7c4a21', shirt: '#d97706', longHair: true }
  },
  aram: {
    name: 'Aram',
    side: 'right',
    bg: '#ccfbf1',
    look: { skin: '#dcae84', hair: '#2b2118', shirt: '#0d9488', longHair: false }
  }
};

export default CHARACTERS;
