@echo off
echo Try inserting with nombre, email, telefono, fecha_nacimiento, password:
curl.exe -s -X POST -H "apikey: sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd" -H "Content-Type: application/json" -d "{\"nombre\":\"Test\",\"email\":\"test@test.com\",\"telefono\":\"1234567890\",\"fecha_nacimiento\":\"2000-01-01\",\"password\":\"password\"}" "https://agbwxxhhtoalkeinssax.supabase.co/rest/v1/usuarios"
echo.

