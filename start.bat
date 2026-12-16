@echo off
cd /d "%~dp0"

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo Starting app... (Close this window or press Ctrl+C to stop)
call npm run dev -- --open
if errorlevel 1 (
    echo Failed to start the app.
    pause
)
