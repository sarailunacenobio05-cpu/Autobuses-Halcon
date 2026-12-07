@echo off
echo Try inserting into conductores with id, nombre, licencia, fecha_vencimiento, estado:
curl.exe -s -X POST -H "apikey: sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd" -H "Content-Type: application/json" -d "{\"id\":102,\"nombre\":\"Juan Perez\",\"licencia\":\"LIC-45678\",\"fecha_vencimiento\":\"2028-10-15\",\"estado\":\"Activo\"}" "https://agbwxxhhtoalkeinssax.supabase.co/rest/v1/conductores"
echo.

