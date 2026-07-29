# Run the Hospital Management System project from repo root.
# Usage: .\run-all.ps1

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

Write-Host "Project root: $root" -ForegroundColor Cyan

$venvPath = Join-Path $root '.venv'
if (-not (Test-Path $venvPath)) {
    Write-Host 'Creating virtual environment...' -ForegroundColor Green
    python -m venv $venvPath
} else {
    Write-Host 'Using existing virtual environment...' -ForegroundColor Green
}

$python = Join-Path $venvPath 'Scripts\python.exe'
if (-not (Test-Path $python)) {
    throw 'Python executable not found in .venv. Make sure the virtual environment was created successfully.'
}

Write-Host 'Upgrading pip and installing backend dependencies...' -ForegroundColor Green
& $python -m pip install --upgrade pip
& $python -m pip install -r "$root\backend\requirements.txt" pytest uvicorn pydantic==2.13.4 pydantic-settings email-validator

if (Get-Command docker -ErrorAction SilentlyContinue) {
    Write-Host 'Starting PostgreSQL via Docker Compose...' -ForegroundColor Green
    docker compose up -d postgres
} else {
    Write-Host 'Docker is not available. Start PostgreSQL manually before running the backend.' -ForegroundColor Yellow
}

Write-Host 'Starting backend server in a new PowerShell window...' -ForegroundColor Green
$backendDir = Join-Path $root 'backend'
$backendCommand = "Set-Location '$backendDir'; & '$python' -m uvicorn main:app --reload --port 8000"
Start-Process powershell -ArgumentList '-NoExit', '-Command', $backendCommand

if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host 'Starting frontend server in a new PowerShell window...' -ForegroundColor Green
    $frontendDir = Join-Path $root 'frontend'
    $frontendCommand = "Set-Location '$frontendDir'; npm install; npm run dev -- --host 0.0.0.0 --port 3000"
    Start-Process powershell -ArgumentList '-NoExit', '-Command', $frontendCommand
} else {
    Write-Host 'npm is not available. Install Node.js and run the frontend manually.' -ForegroundColor Yellow
}

Write-Host 'run-all.ps1 completed. Check the new windows for backend and frontend output.' -ForegroundColor Cyan
