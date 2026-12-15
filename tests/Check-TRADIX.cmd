@echo off
setlocal
cd /d "%~dp0"
set "APP=%LOCALAPPDATA%\Programs\TRADIX\TRADIX.exe"
if not "%~1"=="" set "APP=%~f1"
if not exist "%APP%" (
 echo Drag TRADIX.exe onto this file to run the test.
 pause
 exit /b 1
)
set "NODE_OPTIONS="
set "NODE_PATH="
set "ELECTRON_RUN_AS_NODE=1"
echo Close TRADIX first. Temporary profile only. Please do not interact with the test window.
"%APP%" --preserve-symlinks-main --preserve-symlinks tests\native-ui.cjs "%APP%" > report.txt 2>&1
set "RESULT=%ERRORLEVEL%"
echo Exit %RESULT% >> report.txt
type report.txt
pause
exit /b %RESULT%
