@echo off
chcp 65001 >nul
cd /d "%~dp0"
title C Practice
echo ============================================
echo   C Practice - local C exercise tool
echo ============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found.
  echo Please install Node.js 18+ from https://nodejs.org/
  echo Then run this file again.
  echo.
  pause
  exit /b 1
)

where gcc >nul 2>nul
if errorlevel 1 (
  echo [WARN] gcc not found in PATH.
  echo If you installed MinGW-w64, add its bin folder to PATH,
  echo or set C_GCC to the full path of gcc.exe, for example:
  echo    set C_GCC=D:\mingw64\bin\gcc.exe
  echo.
)

echo Starting... the browser will open automatically.
echo Close this window to stop the server.
echo.
node server.js
echo.
echo Server stopped.
pause
