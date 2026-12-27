// Rêveber hemû ders û unîteyan vekirî dibîne; mêvan rêza asayî.
import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, test } from 'vitest';
import LearnPath from '../../src/learnPath/LearnPath.jsx';

const lessonButton = (html, name) => {
  const at = html.indexOf(`aria-label="${name}"`);
  expect(at, name).toBeGreaterThan(0);
  const start = html.lastIndexOf('<button', at);
  return html.slice(start, html.indexOf('>', at) + 1);
};

describe('Rêya Hînbûnê: rêveber', () => {
  test('mêvan: dersa 1ê ya Hevnasîn girtî ye', () => {
    const html = renderToString(React.createElement(LearnPath, { selectedLang: "KU" }));
    expect(lessonButton(html, 'Ders 1: Nav · Heval · Bajar')).toMatch(/disabled/);
    expect(html).not.toContain('Ji rêveber re vekirî');
  });

  test('rêveber: hemû ders vekirî ne', () => {
    const html = renderToString(React.createElement(LearnPath, { selectedLang: "KU", isAdmin: true }));
    expect(lessonButton(html, 'Ders 1: Nav · Heval · Bajar')).not.toMatch(/disabled/);
    expect(lessonButton(html, 'Ders 4: Barîn û Delal')).not.toMatch(/disabled/);
    expect(lessonButton(html, 'Ders 7: Dubarekirin')).not.toMatch(/disabled/);
    expect(html).toContain('hemû unîte û ders ji te re vekirî ne');
  });
});

describe('Rêya Hînbûnê: etîketên unîteyan', () => {
  test('ALFABE, SILAVDAN, UNÎTE 1 … UNÎTE 8', () => {
    const html = renderToString(React.createElement(LearnPath, { selectedLang: 'KU' }));
    expect(html).toMatch(/ALFABE<!-- --> · <!-- -->0/);
    expect(html).toMatch(/SILAVDAN<!-- --> · <!-- -->0/);
    expect(html).toMatch(/UNÎTE 1<!-- --> · <!-- -->0/);
    // Kar û pîşe piştî Hevnasîn UNÎTE 2 ye.
    expect(html).toMatch(/UNÎTE 2<!-- --> · <!-- -->0/);
    // Malbat piştî Kar û pîşe UNÎTE 3 ye.
    expect(html).toMatch(/UNÎTE 3<!-- --> · <!-- -->0/);
    // Jiyana rojane piştî Malbat UNÎTE 4 ye.
    expect(html).toMatch(/UNÎTE 4<!-- --> · <!-- -->0/);
    // Hobî, Hêvî û daxwaz û Pêdivî piştî Jiyana rojane UNÎTE 5, 6 û 7 ne.
    expect(html).toMatch(/UNÎTE 5<!-- --> · <!-- -->0/);
    expect(html).toMatch(/UNÎTE 6<!-- --> · <!-- -->0/);
    expect(html).toMatch(/UNÎTE 7<!-- --> · <!-- -->0/);
    // Lêvegerîn piştî Pêdivî UNÎTE 8 e (2026-12-26).
    expect(html).toMatch(/UNÎTE 8<!-- --> · <!-- -->0/);
    expect(html).not.toMatch(/UNÎTE 9/);
  });
});
