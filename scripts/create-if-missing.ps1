Param([string[]]$Files)

if (-not $Files) {
  Write-Host "Usage: .\create-if-missing.ps1 <file1> [file2 ...]"
  exit 1
}

foreach ($f in $Files) {
  if (Test-Path $f) {
    Write-Host "Skipping (exists): $f"
  } else {
    New-Item -Path $f -ItemType File -Force | Out-Null
    Write-Host "Created: $f"
  }
}
