// Función serverless de Vercel: recibe la posición del ESP32 y la guarda en Supabase.
// URL:  https://TU-PROYECTO.vercel.app/api/gps?key=CLAVE&uid=1&lat=19.43&lng=-99.13&vel=30
//
// Variables de entorno requeridas (Vercel > Project > Settings > Environment Variables):
//   SUPABASE_SERVICE_KEY  -> llave service_role de Supabase (Settings > API)
//   GPS_DEVICE_KEY        -> clave secreta compartida con el ESP32
// Opcional:
//   SUPABASE_URL          -> por defecto la de este proyecto

const crypto = require('crypto');

const DEFAULT_SUPABASE_URL = 'https://agbwxxhhtoalkeinssax.supabase.co';
const NUM = /^-?\d{1,3}(\.\d+)?$/;

function igual(a, b) {
  // Comparación en tiempo constante (se comparan los hashes, que siempre miden lo mismo)
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function responder(res, status, texto) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(texto);
}

module.exports = async (req, res) => {
  const serviceKey = process.env.SUPABASE_SERVICE_KEY;
  const deviceKey = process.env.GPS_DEVICE_KEY;
  const supabaseUrl = (process.env.SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/$/, '');

  if (!serviceKey || !deviceKey) return responder(res, 500, 'SERVER_NOT_CONFIGURED');
  if (req.method !== 'GET' && req.method !== 'POST') return responder(res, 405, 'METHOD_NOT_ALLOWED');

  const q = req.query || {};

  // 1) Autenticación del dispositivo
  if (typeof q.key !== 'string' || !igual(q.key, deviceKey)) return responder(res, 403, 'FORBIDDEN');

  // 2) Validación estricta (solo números)
  const uidTxt = String(q.uid ?? '');
  const latTxt = String(q.lat ?? '');
  const lngTxt = String(q.lng ?? '');
  const velTxt = String(q.vel ?? '0');
  if (!/^\d{1,12}$/.test(uidTxt) || !NUM.test(latTxt) || !NUM.test(lngTxt) || !NUM.test(velTxt)) {
    return responder(res, 400, 'BAD_PARAMS');
  }
  const uid = Number(uidTxt), lat = Number(latTxt), lng = Number(lngTxt), vel = Number(velTxt);
  if (uid <= 0 || lat < -90 || lat > 90 || lng < -180 || lng > 180 || vel < 0 || vel > 300 || (lat === 0 && lng === 0)) {
    return responder(res, 400, 'OUT_OF_RANGE');
  }

  // 3) Guardar en Supabase (PostgREST)
  try {
    const r = await fetch(`${supabaseUrl}/rest/v1/ubicaciones`, {
      method: 'POST',
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        unidad_id: uid,
        lat: Number(lat.toFixed(6)),
        lng: Number(lng.toFixed(6)),
        velocidad: Number(vel.toFixed(1)),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return responder(res, 200, 'OK');
    return responder(res, 502, `DB_ERROR_${r.status}`);
  } catch (e) {
    return responder(res, 502, 'DB_UNREACHABLE');
  }
};
