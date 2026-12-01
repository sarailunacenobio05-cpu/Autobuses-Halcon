// PRUEBA por WiFi (sin SIM800L) - Autobuses Halcón
// ESP32 -> WiFi (HTTPS) -> api/gps.js en Vercel -> Supabase -> mapa del panel admin
// Librerías: TinyGPSPlus (solo si USAR_GPS_REAL = true). WiFi y HTTPClient ya vienen con el ESP32.

#include <WiFi.h>
#include <HTTPClient.h>
#include <WiFiClientSecure.h>
#include <TinyGPSPlus.h>

// ====== CONFIGURA ESTO ======
const char WIFI_SSID[] = "TU_WIFI";
const char WIFI_PASS[] = "TU_CLAVE_WIFI";

// Dirección de la función de Vercel (api/gps.js). Usa TU dominio de Vercel, con https://
const char URL_BASE[]   = "https://TU-PROYECTO.vercel.app/api/gps";
const char DEVICE_KEY[] = "cambia_esta_clave";   // igual a GPS_DEVICE_KEY del servidor
const int  UNIDAD_ID    = 1;                      // id en la tabla `unidades`

const bool USAR_GPS_REAL = false;                 // false = coordenadas simuladas; true = usa el NEO-6M
const unsigned long INTERVALO = 10000;            // ms entre envíos

// Punto de partida de la simulación (cámbialo a donde quieras ver el punto en el mapa)
const double SIM_LAT = 19.4326;
const double SIM_LNG = -99.1332;
// =============================

#define GPS_RX 16   // ESP32 RX2 <- TX del NEO-6M
#define GPS_TX 17   // ESP32 TX2 -> RX del NEO-6M

HardwareSerial SerialGPS(2);
TinyGPSPlus gps;
unsigned long ultimoEnvio = 0;
int paso = 0;

bool wifiIniciado = false;

void conectarWiFi() {
  if (WiFi.status() == WL_CONNECTED) return;

  // WiFi.begin() se llama UNA sola vez; después el ESP32 se reconecta solo
  if (!wifiIniciado) {
    WiFi.mode(WIFI_STA);
    WiFi.persistent(false);
    WiFi.setSleep(false);          // más estable y rápido al conectar
    WiFi.setAutoReconnect(true);
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    wifiIniciado = true;
  }

  Serial.print("Esperando WiFi");
  unsigned long t0 = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - t0 < 30000) {
    delay(500);
    Serial.print(".");
  }
  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\nWiFi OK, IP: " + WiFi.localIP().toString());
  } else {
    Serial.println("\nNo se pudo conectar al WiFi");
  }
}

void enviar(double lat, double lng, double vel) {
  conectarWiFi();
  if (WiFi.status() != WL_CONNECTED) return;

  String url = String(URL_BASE) + "?key=" + DEVICE_KEY +
               "&uid=" + String(UNIDAD_ID) +
               "&lat=" + String(lat, 6) +
               "&lng=" + String(lng, 6) +
               "&vel=" + String(vel, 1);

  WiFiClientSecure cliente;
  cliente.setInsecure();   // prueba: no valida el certificado (el tráfico sí va cifrado)
  HTTPClient http;
  http.setTimeout(15000);
  http.begin(cliente, url);
  int status = http.GET();
  if (status > 0) {
    Serial.println("Enviado lat=" + String(lat, 6) + " lng=" + String(lng, 6) +
                   " -> " + String(status) + " " + http.getString());   // esperado: 200 OK
  } else {
    Serial.println("Error HTTP: " + http.errorToString(status));
  }
  http.end();
}

void setup() {
  Serial.begin(115200);
  if (USAR_GPS_REAL) SerialGPS.begin(9600, SERIAL_8N1, GPS_RX, GPS_TX);
  conectarWiFi();
}

void loop() {
  if (USAR_GPS_REAL) {
    while (SerialGPS.available()) gps.encode(SerialGPS.read());
  }

  if (millis() - ultimoEnvio >= INTERVALO) {
    ultimoEnvio = millis();

    if (USAR_GPS_REAL) {
      if (gps.location.isValid() && gps.location.age() < 5000) {
        enviar(gps.location.lat(), gps.location.lng(), gps.speed.kmph());
      } else {
        Serial.println("Esperando fix GPS... satélites: " + String(gps.satellites.value()));
      }
    } else {
      // Simulación: la unidad avanza en diagonal ~25 m por envío
      paso++;
      enviar(SIM_LAT + paso * 0.0002, SIM_LNG + paso * 0.0002, 30.0);
    }
  }
}
