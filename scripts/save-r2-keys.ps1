# Asks for the two R2 keys (typing stays hidden), saves them to .env.local and to Vercel production. Prints nothing secret.
$root = Split-Path $PSScriptRoot -Parent
$file = Join-Path $root '.env.local'
$text = [IO.File]::ReadAllText($file)
if ($text -notmatch '(?m)^R2_PACKS_ACCOUNT_ID=([0-9a-f]{32})') { Write-Host 'R2_PACKS_ACCOUNT_ID is missing in .env.local. Nothing changed.' -ForegroundColor Yellow; exit 1 }
$values = [ordered]@{ R2_PACKS_ACCOUNT_ID = $Matches[1] }
foreach ($item in @(@('R2_PACKS_KEY_ID', 'Access Key ID', 32), @('R2_PACKS_SECRET', 'Secret Access Key', 64))) {
  $secure = Read-Host "Paste $($item[1]) and press Enter" -AsSecureString
  $plain = (New-Object Net.NetworkCredential('', $secure)).Password.Trim()
  if ($plain -notmatch "^[0-9a-f]{$($item[2])}$") { Write-Host "That is not a $($item[1]) ($($item[2]) characters). Nothing changed." -ForegroundColor Yellow; exit 1 }
  $values[$item[0]] = $plain
}
$text = [regex]::Replace($text, '(?m)^R2_PACKS_\w+=[^\r\n]*\r?\n?', '').TrimEnd() + "`n"
foreach ($name in $values.Keys) { $text += "$name=$($values[$name])`n" }
[IO.File]::WriteAllText($file, $text, (New-Object Text.UTF8Encoding $false))
Write-Host 'Saved on this computer.' -ForegroundColor Green
Push-Location $root
foreach ($name in $values.Keys) {
  $values[$name] | vercel.cmd env add $name production --force | Out-Null
  if ($LASTEXITCODE -eq 0) { Write-Host "Vercel: $name saved" -ForegroundColor Green } else { Write-Host "Vercel: $name FAILED" -ForegroundColor Red }
}
Pop-Location
