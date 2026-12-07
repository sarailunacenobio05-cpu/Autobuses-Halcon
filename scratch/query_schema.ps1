$tables = @("usuarios", "boletos", "conductores", "rutas", "socios", "unidades", "viajes")
foreach ($t in $tables) {
    Write-Output "=== TABLE: $t ==="
    $cmd = "curl.exe -s -H `"apikey: sb_publishable_UrNM1q1Q4lIupHSoIrnKBg_tPJzBmPd`" `"https://agbwxxhhtoalkeinssax.supabase.co/rest/v1/$t?limit=1`""
    $res = Invoke-Expression $cmd
    Write-Output $res
}

