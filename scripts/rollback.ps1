<#
  Cupertino: undo the local install.

  Restores the Spicetify config saved by install.ps1 (your previous theme,
  colour scheme and settings) and runs `spicetify apply`.

    powershell -ExecutionPolicy Bypass -File .\scripts\rollback.ps1
  Options:
    -Backup <folder>   restore a specific backup instead of the newest one
    -RemoveTheme       also delete the Cupertino folder from Spicetify's Themes
    -NoRestart         apply without restarting Spotify
#>
param([string]$Backup, [switch]$RemoveTheme, [switch]$NoRestart)
$ErrorActionPreference = "Stop"

if (-not (Get-Command spicetify -ErrorAction SilentlyContinue)) { throw "spicetify was not found." }

if (-not $Backup) {
  $root = Join-Path ([Environment]::GetFolderPath("MyDocuments")) "Spicetify-Backups"
  $latest = Get-ChildItem $root -Directory -Filter "before-Cupertino-*" -ErrorAction SilentlyContinue |
    Sort-Object Name -Descending | Select-Object -First 1
  if (-not $latest) { throw "No backup found in $root. Pass -Backup <folder>." }
  $Backup = $latest.FullName
}
$saved = Join-Path $Backup "config-xpui.ini"
if (-not (Test-Path $saved)) { throw "No config-xpui.ini in $Backup" }

$config = (spicetify -c).Trim()
Copy-Item $saved $config -Force
Write-Host "Restored your Spicetify config from $Backup"

if ($RemoveTheme) {
  $target = Join-Path (Join-Path (spicetify path userdata).Trim() "Themes") "Cupertino"
  if (Test-Path $target) { Remove-Item -Recurse -Force $target; Write-Host "Removed $target" }
}

if ($NoRestart) { spicetify apply --no-restart } else { spicetify apply }
