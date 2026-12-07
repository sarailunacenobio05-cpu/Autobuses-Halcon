@echo off
echo Try inserting with nombre, concesiones, participacion:
curl.exe -s -X POST -H "apikey: sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd" -H "Content-Type: application/json" -d "{\"nombre\":\"Test Partner\",\"concesiones\":5,\"participacion\":15.5}" "https://agbwxxhhtoalkeinssax.supabase.co/rest/v1/socios"
echo.

