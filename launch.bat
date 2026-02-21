@echo off
title Debv2.2 Bot Launcher
color 0A
echo.
echo ========================================
echo    Debv2.2 Bot - Starting...
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo Checking if dependencies are installed...
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo.
echo Starting Debv2.2 Bot...
echo Press Ctrl+C to stop the bot
echo.
echo ========================================
echo.

node Debv2.2_Bot.js

if errorlevel 1 (
    echo.
    echo ========================================
    echo Bot crashed! Check the error above.
    echo ========================================
    pause
)
