// Pelê /assets/ ku di vê weşanê de tune ye: 404 bê bîr (ne rûpela HTML).
// Berê rêya giştî (SPA) li şûna CSS/JS-ê kevn index.html dida, bi bîra 1 salî;
// gerok ew wek CSS red dikir û malper bê şêwe xuya dibû (2026-12-26).
export default function handler(req, res) {
  res.statusCode = 404;
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Not found');
}
