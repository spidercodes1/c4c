@echo off
set PATH=C:\Program Files\nodejs;%PATH%
cd /d C:\Users\asharipbek1\Desktop\Dashboard
echo Installing dependencies...
call npm install
echo.
echo Starting dev server...
call npx vite --open
