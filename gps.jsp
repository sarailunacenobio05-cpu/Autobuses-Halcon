<%@ page contentType="text/plain;charset=UTF-8" language="java" %>
<%@ page import="java.net.HttpURLConnection, java.net.URL, java.io.OutputStream" %>
<%@ page import="java.nio.charset.StandardCharsets, java.security.MessageDigest" %>
<%!
    // Lee configuración de variable de entorno o de propiedad JVM (-DNOMBRE=valor)
    private static String cfg(String name) {
        String v = System.getenv(name);
        if (v == null || v.isEmpty()) v = System.getProperty(name);
        return v;
    }
%>
<%
    // =====================================================================
    // RELAY: ESP32/SIM800L (HTTP) -> Supabase (HTTPS)
    // La SIM800L no puede hablar HTTPS moderno, así que este archivo recibe
    // la posición por HTTP y la guarda en Supabase por HTTPS.
    //
    // Llamada del ESP32:
    //   GET /interfaces4/gps.jsp?key=CLAVE&uid=3&lat=17.0654&lng=-96.7236&vel=42.5
    //
    // Configuración requerida en el servidor (NO en el código):
    //   SUPABASE_SERVICE_KEY  -> service_role key de Supabase (Settings > API)
    //   GPS_DEVICE_KEY        -> clave secreta compartida con el ESP32
    // =====================================================================
    final String SUPABASE_URL = "https://agbwxxhhtoalkeinssax.supabase.co";
    String serviceKey = cfg("SUPABASE_SERVICE_KEY");
    String deviceKey  = cfg("GPS_DEVICE_KEY");

    response.setHeader("Cache-Control", "no-store");

    if (serviceKey == null || serviceKey.isEmpty() || deviceKey == null || deviceKey.isEmpty()) {
        response.setStatus(500);
        out.print("SERVER_NOT_CONFIGURED");
        return;
    }

    // 1) Autenticación del dispositivo (comparación en tiempo constante)
    String key = request.getParameter("key");
    if (key == null || !MessageDigest.isEqual(
            key.getBytes(StandardCharsets.UTF_8), deviceKey.getBytes(StandardCharsets.UTF_8))) {
        response.setStatus(403);
        out.print("FORBIDDEN");
        return;
    }

    // 2) Validación estricta de datos (solo números, así el JSON no se puede inyectar)
    long uid;
    double lat, lng, vel = 0;
    try {
        uid = Long.parseLong(request.getParameter("uid"));
        lat = Double.parseDouble(request.getParameter("lat"));
        lng = Double.parseDouble(request.getParameter("lng"));
        String v = request.getParameter("vel");
        if (v != null && !v.isEmpty()) vel = Double.parseDouble(v);
    } catch (Exception e) {
        response.setStatus(400);
        out.print("BAD_PARAMS");
        return;
    }
    boolean ok = !Double.isNaN(lat) && !Double.isNaN(lng) && !Double.isNaN(vel)
              && !Double.isInfinite(lat) && !Double.isInfinite(lng) && !Double.isInfinite(vel)
              && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180
              && vel >= 0 && vel <= 300 && uid > 0
              && !(lat == 0 && lng == 0);
    if (!ok) {
        response.setStatus(400);
        out.print("OUT_OF_RANGE");
        return;
    }

    // 3) Guardar en Supabase (PostgREST)
    String json = String.format(java.util.Locale.US,
            "{\"unidad_id\":%d,\"lat\":%.6f,\"lng\":%.6f,\"velocidad\":%.1f}", uid, lat, lng, vel);
    try {
        HttpURLConnection c = (HttpURLConnection) new URL(SUPABASE_URL + "/rest/v1/ubicaciones").openConnection();
        c.setRequestMethod("POST");
        c.setConnectTimeout(8000);
        c.setReadTimeout(8000);
        c.setDoOutput(true);
        c.setRequestProperty("apikey", serviceKey);
        c.setRequestProperty("Authorization", "Bearer " + serviceKey);
        c.setRequestProperty("Content-Type", "application/json");
        c.setRequestProperty("Prefer", "return=minimal");
        try (OutputStream os = c.getOutputStream()) {
            os.write(json.getBytes(StandardCharsets.UTF_8));
        }
        int code = c.getResponseCode();
        if (code >= 200 && code < 300) {
            out.print("OK");
        } else {
            response.setStatus(502);
            out.print("DB_ERROR_" + code);
        }
    } catch (Exception e) {
        response.setStatus(502);
        out.print("DB_UNREACHABLE");
    }
%>
