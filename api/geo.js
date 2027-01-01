// Cihê nêzîk ê mêvan ji bo hejmarên malperê (welat, herêm/il, bajar).
// Vercel van ji IP dizane û di sernivîsan de dide; IP bi xwe nayê şandin û nayê tomarkirin.
// Bersiv tenê ji mêvan re ye (malper paşê bi tenê hejmara giştî tomar dike).
function header(req, name) {
  const v = req.headers?.[name];
  return Array.isArray(v) ? v[0] : v || '';
}

function clean(value, max) {
  let v = String(value || '');
  try {
    v = decodeURIComponent(v);
  } catch {
    /* wek xwe */
  }
  v = v.replace(/[\u0000-\u001f<>"]/g, '').trim();
  return v ? v.slice(0, max) : null;
}

export function geoFromHeaders(req) {
  const country = clean(header(req, 'x-vercel-ip-country'), 2);
  return {
    country: country && /^[A-Za-z]{2}$/.test(country) ? country.toUpperCase() : null,
    region: clean(header(req, 'x-vercel-ip-country-region'), 10),
    city: clean(header(req, 'x-vercel-ip-city'), 80)
  };
}

export default function handler(req, res) {
  res.statusCode = 200;
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(geoFromHeaders(req)));
}
