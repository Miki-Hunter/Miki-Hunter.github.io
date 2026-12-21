@echo off
cd /d "%~dp0"
echo http://localhost:3000/
python -m http.server 3000 --bind 127.0.0.1
pause
