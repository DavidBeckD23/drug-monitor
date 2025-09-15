@echo off
echo Starting Drug Monitor App...
echo.

REM Kill any existing Node.js processes
echo Killing existing Node.js processes...
taskkill /IM node.exe /F >nul 2>&1

REM Wait a moment
timeout /t 2 /nobreak >nul

REM Start the application
echo Starting application...
npm start

pause




