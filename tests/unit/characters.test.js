import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import CHARACTERS from '../../src/learnPath/characters.js';

const PUBLIC = path.resolve(__dirname, '../../public');

describe('karakter wêne', () => {
  it('Barîn û Çiyager wêneyên xwe hene', () => {
    for (const id of ['barin', 'ciyager', 'ogretmen', 'roza', 'nine', 'rojin', 'dayik']) {
      const photo = CHARACTERS[id].photo;
      expect(photo).toMatch(/^\/karakter\/.+\.webp$/);
      expect(fs.existsSync(path.join(PUBLIC, photo))).toBe(true);
    }
  });

  it('sahneyên Barîn û Çiyager ên Hevnasînê wêneyên ku bikarhêner şandine ne (.webp)', () => {
    expect(fs.existsSync(path.join(PUBLIC, 'karupise', 'kolan.webp'))).toBe(true);
    for (const name of ['bas', 'heval', 'kefxwes', 'kurs', 'nav', 'spas']) {
      expect(fs.existsSync(path.join(PUBLIC, 'hevnasin', `${name}.webp`)), name).toBe(true);
      expect(fs.existsSync(path.join(PUBLIC, 'hevnasin', `${name}.svg`)), name).toBe(false);
    }
  });

  it('darên malbatê yên SVG wêneyên xwe di hundir de hene (bê girêdana derve)', () => {
    for (const file of ['malbat/bav.svg', 'malbat/dayik.svg']) {
      const svg = fs.readFileSync(path.join(PUBLIC, file), 'utf8');
      expect(svg).toContain('href="data:image/webp;base64,');
      expect(svg).not.toMatch(/href="(https?:|\/)/);
    }
  });
});

describe('Silavdan: wêneyên demên rojê', () => {
  it('her wêne heye û tenê li sahneya dema xwe ye', async () => {
    const { default: units } = await import('../../src/learnPath/units/index.js');
    const unit = units.find((u) => u.id === 'silavdan');
    const scenes = unit.lessons.flatMap((l) => l.exercises).map((e) => e.scene).filter((s) => s?.picture);
    expect(scenes.length).toBe(unit.lessons.flatMap((l) => l.exercises).filter((e) => e.scene).length);
    for (const s of scenes) {
      expect(s.picture).toMatch(/^\/silavdan\/[a-z-]+\.webp$/);
      expect(fs.existsSync(path.join(PUBLIC, s.picture))).toBe(true);
    }
    for (const tone of ['morning', 'day', 'evening', 'night']) {
      expect(scenes.some((s) => s.picture === `/silavdan/${tone}.webp` && s.tone === tone), tone).toBe(true);
      // Wêneyê demekê tenê li sahneya wê demê ye.
      scenes.filter((s) => s.picture === `/silavdan/${tone}.webp`).forEach((s) => expect(s.tone).toBe(tone));
    }
  });
});
