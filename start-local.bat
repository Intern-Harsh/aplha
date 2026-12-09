@echo off
setlocal EnableExtensions DisableDelayedExpansion
title RoboFiesta - Local server
pushd "%~dp0" || (
    echo Could not open the folder containing start-local.bat.
    pause
    exit /b 1
)

where.exe /q node.exe || goto :need_node
where.exe /q npm.cmd || goto :need_node
node -e "const [major, minor] = process.versions.node.split('.').map(Number); process.exit(major > 22 || (major === 22 && minor >= 12) || (major === 20 && minor >= 19) ? 0 : 1)"
if errorlevel 1 goto :need_node

if not defined ROBOFIESTA_PORT set "ROBOFIESTA_PORT=5174"
node -e "const port = process.env.ROBOFIESTA_PORT; process.exit(/^[1-9][0-9]{0,4}$/.test(port) && Number(port) <= 65535 ? 0 : 1)"
if errorlevel 1 (
    echo ROBOFIESTA_PORT must be a port number between 1 and 65535.
    goto :failed
)
set "ROBOFIESTA_URL=http://127.0.0.1:%ROBOFIESTA_PORT%/"

rem A second double-click should reopen the site on the same origin as its saved passes.
powershell.exe -NoProfile -NonInteractive -Command ^
    "try {" ^
    "  $page = Invoke-WebRequest -UseBasicParsing -Uri $env:ROBOFIESTA_URL -TimeoutSec 2 -MaximumRedirection 0;" ^
    "  if ($page.Content.Contains('/@vite/client') -and $page.Content.Contains('<title>RoboFiesta')) { exit 0 }" ^
    "} catch { }" ^
    "exit 1"
if not errorlevel 1 (
    echo RoboFiesta is already running at %ROBOFIESTA_URL%
    start "" "%ROBOFIESTA_URL%"
    goto :done
)

if not exist "node_modules\.bin\vite.cmd" (
    echo Installing the dependencies from package-lock.json for the first run...
    call npm.cmd ci --include=dev --no-audit --no-fund
    if errorlevel 1 goto :failed
)

echo Starting RoboFiesta at %ROBOFIESTA_URL%
echo Keep this window open while using the site. Press Ctrl+C to stop the server.
call npm.cmd run dev -- --host 127.0.0.1 --port %ROBOFIESTA_PORT% --strictPort --open
if errorlevel 1 goto :failed

:done
popd
exit /b 0

:need_node
echo Install Node.js 22.12 or later, or Node.js 20.19.x or later in the 20.x line, with npm.

:failed
echo RoboFiesta could not start. See the message above.
pause
popd
exit /b 1
