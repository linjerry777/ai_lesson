# Moves a copied Stripe TEST key from the clipboard into .env.local. Prints nothing secret.
$key = "$(Get-Clipboard -Raw)".Trim()
if ($key -notmatch '^sk_test_[A-Za-z0-9_]{20,}$') { Write-Host 'Clipboard has no sk_test_ key. Copy it in Stripe first. Nothing changed.' -ForegroundColor Yellow; exit 1 }
$file = Join-Path (Split-Path $PSScriptRoot -Parent) '.env.local'
$text = [IO.File]::ReadAllText($file)
if ($text -notmatch '(?m)^STRIPE_SECRET_KEY=') { Write-Host 'STRIPE_SECRET_KEY line not found. Nothing changed.' -ForegroundColor Yellow; exit 1 }
$text = [regex]::Replace($text, '(?m)^STRIPE_SECRET_KEY=[^\r\n]*', "STRIPE_SECRET_KEY=$key")
[IO.File]::WriteAllText($file, $text, (New-Object Text.UTF8Encoding $false))
Set-Clipboard -Value ' '
Write-Host 'Saved. Clipboard cleared.' -ForegroundColor Green
