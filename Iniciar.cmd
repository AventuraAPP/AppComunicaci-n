@echo off
rem Copyright 2026 Roy Brenes Navarro - Creador de ORION Radio
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Instala Node.js 24 desde https://nodejs.org y vuelve a abrir este archivo.
 pause
 exit /b 1
)
node iniciar.mjs
pause
