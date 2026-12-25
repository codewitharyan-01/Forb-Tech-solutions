@echo off
setlocal
title ForbTech Solutions
cd /d "%~dp0"

echo ========================================
echo   ForbTech Solutions - Fast Launcher
echo ========================================
echo.

if not exist "node_modules" (
  echo [1/3] Installing dependencies...
  call npm install
  if errorlevel 1 (
    echo ERROR: npm install failed.
    pause
    exit /b 1
  )
)

if not exist ".next\BUILD_ID" (
  echo [2/3] Building production bundle ^(one-time^)...
  call npm run build
  if errorlevel 1 (
    echo ERROR: Production build failed.
    pause
    exit /b 1
  )
)

echo [3/3] Starting production server on http://localhost:3000 ...
start "ForbTech Server" /min cmd /c "npm run start"

powershell -NoProfile -Command "$u='http://localhost:3000'; for($i=0;$i -lt 40;$i++){ try { $r=Invoke-WebRequest -Uri $u -UseBasicParsing -TimeoutSec 1; if($r.StatusCode -eq 200){ Start-Process $u; exit 0 } } catch { Start-Sleep -Milliseconds 250 } }; Start-Process $u"

echo.
echo ForbTech is live at http://localhost:3000
echo Keep the minimized "ForbTech Server" window open while browsing.
exit /b 0
