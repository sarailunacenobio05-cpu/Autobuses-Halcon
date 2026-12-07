@echo off
echo Try inserting into unidades with id as integer:
curl.exe -s -X POST -H "apikey: sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd" -H "Content-Type: application/json" -d "{\"id\":103,\"placa\":\"AAA-123\",\"capacidad\":40,\"servicio\":\"Ejecutivo\",\"estado\":\"Activo\",\"socio_id\":1}" "https://agbwxxhhtoalkeinssax.supabase.co/rest/v1/unidades"
echo.

