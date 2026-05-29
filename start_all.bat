@echo off
echo =======================================================
echo   Avvio Completo - PNRR Web App (Backend + Frontend)
echo =======================================================

echo.
echo --- FASE 1: BUILD E DEPLOY BACKEND ---
call deploy_to_tomcat.bat

if %ERRORLEVEL% neq 0 (
    echo [ERRORE] Il deploy del backend e' fallito. Interruzione.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo --- FASE 2: START FRONTEND ---
call start_frontend.bat

echo.
echo [SUCCESSO] Avvio globale completato. Puoi chiudere questa finestra.