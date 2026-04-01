@echo off
TITLE SUN NGO - Development Server
cd /d "%~dp0"
echo Starting SUN NGO Development Environment...
echo ------------------------------------------

:: Check if Node.js is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js and npm are not installed or not in PATH. Please install Node.js.
    pause
    exit /b 1
)

:: Check if vite is installed inside node_modules
if not exist "node_modules\vite\" (
    echo [INFO] Dependencies not found or incomplete. Running npm install...
    call npm install
)

:: Start the dev server and open the browser securely
echo [INFO] Launching Vite Dev Server...
call npm run dev -- --open

pause
