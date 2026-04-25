# CoderPet Run Script
param(
    [switch]$Tauri,
    [switch]$OnlyFrontend,
    [switch]$Build,
    [switch]$Check
)

$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

function Write-Step($msg) {
    Write-Host "`n==> $msg" -ForegroundColor Cyan
}

function Check-Tool($name, $cmd) {
    Write-Host "  $name : " -NoNewline
    $found = $null -ne (Get-Command $cmd -ErrorAction SilentlyContinue)
    if ($found) {
        $ver = & $cmd --version 2>$null
        Write-Host "OK ($ver)" -ForegroundColor Green
        return $true
    } else {
        Write-Host "NOT FOUND" -ForegroundColor Yellow
        return $false
    }
}

Write-Host "========================================" -ForegroundColor Magenta
Write-Host "  CoderPet Build & Run Script" -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Magenta
Write-Host "Project: $ProjectRoot"

Write-Step "Checking dependencies..."
$hasNode = Check-Tool "Node.js" "node"
$hasNpm  = Check-Tool "npm"     "npm"
$hasRust = Check-Tool "Rust"    "rustc"
$hasCargo= Check-Tool "Cargo"   "cargo"

Write-Step "Checking node_modules..."
if (-not (Test-Path "$ProjectRoot\node_modules")) {
    Write-Host "  Not found. Installing dependencies..." -ForegroundColor Yellow
    Push-Location $ProjectRoot
    npm install
    Pop-Location
}

if ($Check) {
    Write-Step "Running TypeScript type check..."
    Push-Location $ProjectRoot
    npx tsc --noEmit
    Pop-Location
    exit $LASTEXITCODE
}

if ($Build) {
    Write-Step "Building production bundle..."
    Push-Location $ProjectRoot
    npm run build
    Pop-Location
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`nBuild successful! Output in dist/" -ForegroundColor Green
    }
    exit $LASTEXITCODE
}

if ($Tauri -and $hasRust -and $hasCargo) {
    Write-Step "Launching Tauri desktop app..."
    Write-Host "Press Ctrl+C to stop`n" -ForegroundColor Yellow
    Push-Location $ProjectRoot
    npm run tauri dev
    Pop-Location
    exit $LASTEXITCODE
}

if ($OnlyFrontend -or -not ($hasRust -and $hasCargo)) {
    Write-Step "Starting frontend dev server (frontend-only mode)..."
    Write-Host "  URL: http://localhost:1420" -ForegroundColor Cyan
    Write-Host "  Press Ctrl+C to stop`n" -ForegroundColor Yellow
    Push-Location $ProjectRoot
    npm run dev
    Pop-Location
    exit $LASTEXITCODE
}

# Default: frontend
Write-Step "Starting frontend dev server..."
Write-Host "========================================" -ForegroundColor Magenta
Write-Host "  Usage" -ForegroundColor Magenta
Write-Host "========================================" -ForegroundColor Magenta
Write-Host "  Default (frontend):  .\run.ps1" -ForegroundColor White
Write-Host "  Tauri desktop:      .\run.ps1 -Tauri" -ForegroundColor White
Write-Host "  Production build:   .\run.ps1 -Build" -ForegroundColor White
Write-Host "  Type check:         .\run.ps1 -Check" -ForegroundColor White
Write-Host ""
Write-Host "  URL: http://localhost:1420" -ForegroundColor Cyan
Write-Host "  Press Ctrl+C to stop`n" -ForegroundColor Yellow
Push-Location $ProjectRoot
npm run dev
Pop-Location
