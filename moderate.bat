@echo off
cd /d "%~dp0"
chcp 65001 >nul
powershell.exe -NoProfile -File "%~dp0worker\moderate.ps1"
pause
