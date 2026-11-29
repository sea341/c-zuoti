@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Creating a desktop shortcut for C Practice...
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\make-shortcut.ps1"
if errorlevel 1 (
  echo.
  echo Failed. Please right-click this file and choose "Run as administrator".
)
echo.
pause
