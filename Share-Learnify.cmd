@echo off
setlocal
cd /d "%~dp0"
where cloudflared.exe >nul 2>&1
if errorlevel 1 (
  echo Cloudflare Tunnel is needed to make Learnify publicly accessible.
  winget install --id Cloudflare.cloudflared --exact --source winget
  if errorlevel 1 goto failed
)
set "PATH=%PATH%;%ProgramFiles%\cloudflared;%ProgramFiles(x86)%\cloudflared;%LOCALAPPDATA%\Microsoft\WinGet\Links"
where cloudflared.exe >nul 2>&1
if errorlevel 1 (
  echo Reopen this launcher after the Cloudflare installation finishes.
  goto failed
)
call npm.cmd run build
if errorlevel 1 goto failed
node server.mjs --public
if errorlevel 1 goto failed
exit /b 0
:failed
echo Public sharing stopped. Check the message above.
pause
exit /b 1
