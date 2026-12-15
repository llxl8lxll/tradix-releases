@echo off
setlocal
cd /d "%~dp0"
title TRADIX Builder

echo ==================================================
echo                 TRADIX BUILDER
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js was not found.
  echo Install Node.js LTS from https://nodejs.org/ and run this file again.
  start https://nodejs.org/
  goto fail
)

if not exist "node_modules\electron-builder\package.json" (
  echo [1/2] Installing project dependencies...
  call npm install --no-audit --no-fund
  if errorlevel 1 (
    echo [ERROR] Dependency installation failed. Check internet connection.
    goto fail
  )
) else (
  echo [1/2] Dependencies are already installed.
)

if exist "dist" rmdir /s /q "dist" >nul 2>&1

echo.
echo [2/2] Building TRADIX Windows installer...
call npm run build > "build-nsis.log" 2>&1
if errorlevel 1 goto nsis_failed

set "SETUP_EXE="
for %%F in ("dist\TRADIX Setup*.exe") do if exist "%%~fF" set "SETUP_EXE=%%~fF"
if defined SETUP_EXE (
  echo.
  echo [OK] Installer created:
  echo %SETUP_EXE%
  start "" "%SETUP_EXE%"
  goto success
)

:nsis_failed
echo.
echo [!] NSIS installer could not be created or was not found.
echo     Detailed log: build-nsis.log
type "build-nsis.log"

echo.
echo [2/2] Trying portable unpacked build (does not require NSIS)...
call npx electron-builder --win dir > "build-dir.log" 2>&1
if errorlevel 1 (
  echo.
  echo [ERROR] Portable build also failed. Details:
  type "build-dir.log"
  goto fail
)

set "SRC_DIR=%CD%\dist\win-unpacked"
if not exist "%SRC_DIR%\TRADIX.exe" (
  echo [ERROR] TRADIX.exe was not found in dist\win-unpacked.
  echo Check build-dir.log for details.
  goto fail
)

set "APP_DIR=%LOCALAPPDATA%\Programs\TRADIX"
if exist "%APP_DIR%" rmdir /s /q "%APP_DIR%" >nul 2>&1
mkdir "%APP_DIR%" >nul 2>&1
xcopy "%SRC_DIR%\*" "%APP_DIR%\" /E /I /Y >nul
if errorlevel 1 (
  echo [ERROR] Could not copy TRADIX to %APP_DIR%.
  goto fail
)

> "%APP_DIR%\Uninstall TRADIX.bat" echo @echo off
>> "%APP_DIR%\Uninstall TRADIX.bat" echo taskkill /f /im TRADIX.exe ^>nul 2^>^&1
>> "%APP_DIR%\Uninstall TRADIX.bat" echo timeout /t 2 ^>nul
>> "%APP_DIR%\Uninstall TRADIX.bat" echo rmdir /s /q "%APP_DIR%"

powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws=New-Object -ComObject WScript.Shell; $desk=[Environment]::GetFolderPath('Desktop'); $lnk=$ws.CreateShortcut((Join-Path $desk 'TRADIX.lnk')); $lnk.TargetPath=Join-Path $env:LOCALAPPDATA 'Programs\TRADIX\TRADIX.exe'; $lnk.WorkingDirectory=Join-Path $env:LOCALAPPDATA 'Programs\TRADIX'; $lnk.Save(); $menu=[Environment]::GetFolderPath('Programs'); $lnk2=$ws.CreateShortcut((Join-Path $menu 'TRADIX.lnk')); $lnk2.TargetPath=$lnk.TargetPath; $lnk2.WorkingDirectory=$lnk.WorkingDirectory; $lnk2.Save()"

echo.
echo [OK] TRADIX installed to:
echo %APP_DIR%
echo [OK] Desktop shortcut created.
echo [INFO] Uninstall: "%APP_DIR%\Uninstall TRADIX.bat"
start "" "%APP_DIR%\TRADIX.exe"
goto success

:success
echo.
echo Build completed.
pause
exit /b 0

:fail
echo.
echo Build failed. Send build-nsis.log and build-dir.log for diagnosis.
pause
exit /b 1
