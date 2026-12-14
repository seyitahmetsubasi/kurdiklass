// GEÇİCİ: önizlemede hata ekranlarını denemek için. Canlıya almadan önce silinecek.
import React, { lazy, Suspense } from 'react';

function mode() {
  try {
    return new URLSearchParams(window.location.search).get('hata-testi');
  } catch {
    return null;
  }
}

const MissingChunk = lazy(() => import(/* @vite-ignore */ `/assets/yok-${Date.now()}.js`));

function Thrower() {
  throw new Error('hata-testi: bilerek çıkarılan bölüm hatası');
}

export function SectionErrorTest() {
  const m = mode();
  if (m === '1') return <Thrower />;
  if (m === 'parca')
    return (
      <Suspense fallback={null}>
        <MissingChunk />
      </Suspense>
    );
  return null;
}

export function pageErrorTest() {
  if (mode() === 'sayfa') throw new Error('hata-testi: bilerek çıkarılan sayfa hatası');
}
