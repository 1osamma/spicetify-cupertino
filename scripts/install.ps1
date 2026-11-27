<#
  Cupertino: local install for Spicetify on Windows.

  What it does:
    1. Backs up your Spicetify config (and any existing Cupertino folder) to
       Documents\Spicetify-Backups\before-Cupertino-<date-time>\
    2. Copies the theme into Spicetify's Themes folder as "Cupertino"
       (other themes, Marketplace and extensions are not touched)
    3. Selects Cupertino and runs `spicetify apply`

  Run from the repository folder:
    powershell -ExecutionPolicy Bypass -File .\scripts\install.ps1
  Add -NoApply to copy and select without applying, or -NoRestart to apply
  without restarting Spotify.
#>
param([switch]$NoApply, [switch]$NoRestart)
$ErrorActionPreference = "Stop"

if (-not (Get-Command spicetify -ErrorAction SilentlyContinue)) {
  throw "spicetify was not found. Install Spicetify first: https://spicetify.app/docs/getting-started"
}

$repo = Split-Path -Parent $PSScriptRoot
$source = Join-Path $repo "Cupertino"
foreach ($f in "color.ini", "user.css", "theme.js") {
  if (-not (Test-Path (Join-Path $source $f))) { throw "Missing $f in $source" }
}

$userdata = (spicetify path userdata).Trim()
$config = (spicetify -c).Trim()
$themes = Join-Path $userdata "Themes"
$target = Join-Path $themes "Cupertino"

# 1. back up
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$backup = Join-Path ([Environment]::GetFolderPath("MyDocuments")) "Spicetify-Backups\before-Cupertino-$stamp"
New-Item -ItemType Directory -Force $backup | Out-Null
Copy-Item $config $backup
if (Test-Path $target) { Copy-Item -Recurse $target (Join-Path $backup "Cupertino-previous") }
Write-Host "Backed up your config to $backup"

# 2. copy the theme
New-Item -ItemType Directory -Force $target | Out-Null
Copy-Item (Join-Path $source "*") $target -Recurse -Force
Write-Host "Installed theme files to $target"

# 3. select and apply
spicetify config current_theme Cupertino color_scheme Dark inject_css 1 replace_colors 1 inject_theme_js 1 | Out-Null
Write-Host "Selected Cupertino (colour scheme: Dark)"
if ($NoApply) {
  Write-Host "Skipped apply. Run 'spicetify apply' when you're ready."
} elseif ($NoRestart) {
  spicetify apply --no-restart
} else {
  spicetify apply
}
Write-Host ""
Write-Host "To undo: powershell -ExecutionPolicy Bypass -File .\scripts\rollback.ps1"
