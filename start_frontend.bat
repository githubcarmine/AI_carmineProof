@echo off
echo =======================================================
echo   Setup e Avvio Automatizzato - PNRR Web App Frontend
echo =======================================================

REM Vai nella cartella del frontend
cd frontend

echo.
echo [1/2] Verifica e installazione delle dipendenze (npm install)...
call npm install

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERRORE] L'installazione delle dipendenze e' fallita. Controlla i log.
    cd ..
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [2/2] Avvio del server di sviluppo in una nuova finestra...
start cmd /k "npm run dev -- --open --port 3000"

echo.
echo [SUCCESSO] Processo di avvio delegato alla nuova finestra.
cd ..
pause