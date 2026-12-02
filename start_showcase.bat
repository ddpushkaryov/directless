@echo off
title Directless Showcase Server
cd /d "%~dp0"
cls

set PORT=%1
if "%PORT%"=="" set PORT=8090

echo ╔═══════════════════════════════════════════════╗
echo ║   Directless Business OS — Showcase Server  ║
echo ╚═══════════════════════════════════════════════╝
echo.
echo Attempting port: %PORT% ...

:: Check if Python is available
where python >nul 2>nul
if errorlevel 1 (
    echo ERROR: Python not found! Please install Python from https://python.org
    pause
    exit /b 1
)

:: Kill any existing process on the target port
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":%PORT% LISTENING"') do (
    echo Found existing process on port %PORT% (PID: %%a), stopping...
    taskkill /F /PID %%a >nul 2>nul
    timeout /t 1 /nobreak >nul
)

:: Check if port is still occupied after kill attempt
netstat -ano | findstr ":%PORT% LISTENING" >nul 2>nul
if errorlevel 1 (
    echo Port %PORT% is free. Starting server...
    goto START_SERVER
) else (
    echo WARNING: Port %PORT% still occupied, trying next available port...
    set /a PORT=%PORT%+1
    goto :eof
)

:START_SERVER
echo.
echo Server starting on http://127.0.0.1:%PORT%/index.html
echo Press Ctrl+C to stop the server...
echo Opening browser in 2 seconds...
timeout /t 2 /nobreak >nul

:: Start the browser (delayed)
start "" "http://127.0.0.1:%PORT%/index.html"

:: Run Python HTTP server
python -m http.server %PORT%

pause
