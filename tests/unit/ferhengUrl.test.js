// Navnîşanên rûpelên peyvan: /ferheng/<peyv> (src/ferhengUrl.js).
import { describe, expect, test } from 'vitest';
import {
  ferhengWordFromPath,
  ferhengWordFromSlug,
  ferhengWordPath,
  ferhengWordSlug
} from '../../src/ferhengUrl';

describe('ferhengWordPath', () => {
  test('peyva bi tîpên Kurdî', () => {
    expect(ferhengWordPath('pirtûk')).toBe('/ferheng/pirt%C3%BBk');
    expect(ferhengWordPath('çav')).toBe('/ferheng/%C3%A7av');
  });
  test('valahî dibe _', () => {
    expect(ferhengWordSlug('  av  û nan ')).toBe('av_%C3%BB_nan');
  });
  test('peyva vala diçe /ferheng', () => {
    expect(ferhengWordPath('')).toBe('/ferheng');
  });
  test('"/" di gotinên pêşiyan de dimîne', () => {
    expect(ferhengWordPath('a/b')).toBe('/ferheng/a/b');
  });
});

describe('ji navnîşanê peyv', () => {
  test.each(['pirtûk', 'pirtûkên', 'şêr', 'av û nan', 'Ê', 'dil/ji dil', 'xwendekar'])(
    '%s diçe û tê',
    (word) => {
      expect(ferhengWordFromPath(ferhengWordPath(word))).toBe(word);
    }
  );

  test('du caran kodkirî jî tê xwendin', () => {
    expect(ferhengWordFromSlug('pirt%25C3%25BBk')).toBe('pirtûk');
  });

  test('rûpelên din ne peyv in', () => {
    expect(ferhengWordFromPath('/ferheng')).toBe('');
    expect(ferhengWordFromPath('/ferheng/')).toBe('');
    expect(ferhengWordFromPath('/hin-bibe')).toBe(null);
    expect(ferhengWordFromPath('/ferhengx')).toBe(null);
  });

  test('%-a xerab tiştekî naşikîne', () => {
    expect(() => ferhengWordFromSlug('%E0%A4%A')).not.toThrow();
  });
});
