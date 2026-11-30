// Rastreador GPS Autobuses Halcón: ESP32 + NEO-6M + SIM800L
// Flujo: GPS -> ESP32 -> SIM800L (GPRS, HTTP) -> gps.jsp (tu servidor) -> Supabase -> mapa del panel admin
// Librerías: TinyGSM, TinyGPSPlus, ArduinoHttpClient

#define TINY_GSM_MODEM_SIM800
#include <TinyGsmClient.h>
#include <TinyGPSPlus.h>
#include <ArduinoHttpClient.h>

// ====== CONFIGURA ESTO ======
const char APN[]       = "internet.itelcel.com";   // APN de tu operador
const char GPRS_USER[] = "webgprs";                // usuario APN ("" si no hay)
const char GPRS_PASS[] = "webgprs2003";            // clave APN ("" si no hay)

const char SERVER[]    = "tu-servidor.com";        // dominio o IP pública donde corre la web (sin http://)
const int  PORT        = 8080;                     // Tomcat suele ser 8080; usa 80 si lo tienes en 80
const char PATH[]      = "/interfaces4/gps.jsp";   // ruta del relay (el contexto viene de context.xml)

const char DEVICE_KEY[] = "cambia_esta_clave";     // IGUAL a GPS_DEVICE_KEY del servidor
const int  UNIDAD_ID    = 1;                       // id de la unidad en la tabla `unidades` de Supabase
const unsigned long INTERVALO = 15000;            // ms entre envíos
// =============================

#define GPS_RX 16   // ESP32 RX2 <- TX del NEO-6M
#define GPS_TX 17   // ESP32 TX2 -> RX del NEO-6M
#define GSM_RX 26   // ESP32 <- TX del SIM800L
#define GSM_TX 27   // ESP32 -> RX del SIM800L
#define GSM_RST 25

HardwareSerial SerialGPS(2);
HardwareSerial SerialAT(1);
TinyGsm modem(SerialAT);
TinyGsmClient client(modem);
HttpClient http(client, SERVER, PORT);
TinyGPSPlus gps;

unsigned long ultimoEnvio = 0;

void conectarGPRS() {
  Serial.println("Esperando red...");
  if (!modem.waitForNetwork(60000L)) {
    Serial.println("Sin red GSM");
    return;
  }
  Serial.println("Conectando GPRS...");
  if (!modem.gprsConnect(APN, GPRS_USER, GPRS_PASS)) {
    Serial.println("Fallo GPRS");
    return;
  }
  Serial.println("GPRS conectado");
}

void enviar(double lat, double lng, double vel) {
  if (!modem.isGprsConnected()) conectarGPRS();

  String url = String(PATH) + "?key=" + DEVICE_KEY +
               "&uid=" + String(UNIDAD_ID) +
               "&lat=" + String(lat, 6) +
               "&lng=" + String(lng, 6) +
               "&vel=" + String(vel, 1);
  Serial.println("GET " + String(PATH) + "?uid=" + String(UNIDAD_ID) + "&lat=...");

  int err = http.get(url);
  if (err != 0) {
    Serial.println("Error HTTP: " + String(err));
    http.stop();
    return;
  }
  int status = http.responseStatusCode();
  String cuerpo = http.responseBody();
  Serial.println("Respuesta: " + String(status) + " " + cuerpo);   // esperado: 200 OK
  http.stop();
}

void setup() {
  Serial.begin(115200);
  SerialGPS.begin(9600, SERIAL_8N1, GPS_RX, GPS_TX);
  SerialAT.begin(9600, SERIAL_8N1, GSM_RX, GSM_TX);

  pinMode(GSM_RST, OUTPUT);
  digitalWrite(GSM_RST, HIGH);

  Serial.println("Iniciando modem...");
  delay(3000);
  modem.restart();
  Serial.println(modem.getModemInfo());
  conectarGPRS();
}

void loop() {
  while (SerialGPS.available()) gps.encode(SerialGPS.read());

  if (millis() - ultimoEnvio >= INTERVALO) {
    ultimoEnvio = millis();
    if (gps.location.isValid() && gps.location.age() < 5000) {
      enviar(gps.location.lat(), gps.location.lng(), gps.speed.kmph());
    } else {
      Serial.println("Esperando fix GPS... satélites: " + String(gps.satellites.value()));
    }
  }
}
