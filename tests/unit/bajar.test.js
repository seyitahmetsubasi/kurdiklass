import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Daxwaza xwedî (2026-12-23): di hemû naveroka malperê de tenê navên bajarên Kurdistanê.
// Ev test di naveroka dersan, nivîsên malperê û ferhenga hundirîn de li bajarên derveyî
// Kurdistanê digere (navên kurmancî, tirkî û yên din ên naskirî).
const FOREIGN = [
  'Stenbol', 'Istanbul', 'İstanbul', 'Enqere', 'Ankara', 'Îzmîr', 'İzmir', 'Izmir',
  'Edene', 'Adana', 'Mersîn', 'Mersin', 'Antalya', 'Bursa', 'Konya', 'Qeyserî', 'Kayseri',
  'Bexda', 'Baghdad', 'Bağdat', 'Tehran', 'Tahran', 'Moskova', 'Moscow', 'London', 'Londra',
  'Parîs', 'Berlîn', 'Berlin', 'Stockholm', 'Beyrût', 'Beirut', 'Qahîre', 'Kahire', 'Cairo'
];
const RE = new RegExp(`(^|[^\\p{L}])(${FOREIGN.join('|')})(?=[^\\p{L}]|ê|yê|ya|$)`, 'u');

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return files(p);
    return /\.(js|jsx)$/.test(name) ? [p] : [];
  });
}

// Ne naverok: lîsteya parêzgehan a ku /reveber pê dibêje ziyaretvan ji ku ne (hejmarên malperê).
const NOT_CONTENT = ['admin/siteStatsLogic.js'];

describe('navên bajaran', () => {
  const root = new URL('../../src/', import.meta.url).pathname;
  const all = files(root).filter((f) => !NOT_CONTENT.some((n) => f.endsWith(n)));

  it('di naverokê de bajarekî derveyî Kurdistanê tune ye', () => {
    const hits = [];
    for (const f of all) {
      readFileSync(f, 'utf8')
        .split('\n')
        .forEach((line, i) => {
          if (RE.test(line)) hits.push(`${f.replace(root, 'src/')}:${i + 1}: ${line.trim().slice(0, 80)}`);
        });
    }
    expect(hits).toEqual([]);
  });

  it('ferhenga hundirîn ji bo "bajar" mînakeke bi Amedê dide', () => {
    const app = readFileSync(join(root, 'App.jsx'), 'utf8');
    expect(app).toContain("example_sentence: 'Amed bajarekî pir mezin e.'");
  });
});
