@echo off
echo =======================================================
echo   Build e Deploy Automatizzato - PNRR Web App Backend
echo =======================================================

REM Vai nella cartella del backend
cd backend

echo.
echo Impostazione temporanea di Java 17 per Maven...
REM =========================================================================
REM Rimuovi "REM" dalla riga successiva e metti il percorso del tuo JDK 17
set JAVA_HOME=C:\Program Files\Java\jdk-17
REM =========================================================================

echo.
echo [1/4] Esecuzione build Maven...
call mvn clean package -DskipTests

if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERRORE] La build Maven e' fallita. Controlla i log sopra.
    cd ..
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo [2/4] Pulizia vecchia installazione su Tomcat...
set TOMCAT_WEBAPPS=D:\apache-tomcat-10.1.47\webapps
if exist "%TOMCAT_WEBAPPS%\ROOT.war" del /F /Q "%TOMCAT_WEBAPPS%\ROOT.war"
if exist "%TOMCAT_WEBAPPS%\ROOT" rmdir /S /Q "%TOMCAT_WEBAPPS%\ROOT"

echo.
echo [3/4] Copia del nuovo WAR su Tomcat come ROOT.war...
copy /Y "target\pnrr-0.0.1-SNAPSHOT.war" "%TOMCAT_WEBAPPS%\ROOT.war"

echo.
echo [4/4] Verifica dello stato di Tomcat...
netstat -ano | find ":8080 " | find "LISTENING" >nul
if %ERRORLEVEL% equ 0 (
    echo Tomcat e' gia' in esecuzione sulla porta 8080. L'hot-deploy avverra' in automatico.
) else (
    echo Tomcat non e' in esecuzione. Avvio di Tomcat in corso...
    pushd D:\apache-tomcat-10.1.47\bin
    call startup.bat
    popd
)

echo.
echo [SUCCESSO] Deploy completato con successo!
cd ..
pause