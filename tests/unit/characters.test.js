import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import CHARACTERS from '../../src/learnPath/characters.js';

const PUBLIC = path.resolve(__dirname, '../../public');

describe('karakter wêne', () => {
  it('Barîn û Çiyager wêneyên xwe hene', () => {
    for (const id of ['barin', 'ciyager']) {
      const photo = CHARACTERS[id].photo;
      expect(photo).toMatch(/^\/karakter\/.+\.webp$/);
      expect(fs.existsSync(path.join(PUBLIC, photo))).toBe(true);
    }
  });

  it('wêneyên sahneyan wêneyên karakteran di hundir de hene (bê girêdana derve)', () => {
    for (const name of ['bas', 'heval', 'kefxwes', 'kurs', 'nav', 'spas']) {
      const svg = fs.readFileSync(path.join(PUBLIC, 'hevnasin', `${name}.svg`), 'utf8');
      expect(svg).toContain('href="data:image/webp;base64,');
      expect(svg).not.toMatch(/href="(https?:|\/)/);
    }
  });
});
