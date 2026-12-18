@echo off
rem SPDX-License-Identifier: AGPL-3.0-or-later
rem Sona Computer Academy for Windows. Double-click this file.
rem It gets the newest build script from GitHub, which downloads the source,
rem builds it and installs it for you. No administrator rights needed.
echo Sona Computer Academy: building from source. Please wait.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor 3072; $f = Join-Path $env:TEMP 'sca-build-windows.ps1'; Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/jhdrummer3/sona-computer-academy/main/scripts/build-windows.ps1' -OutFile $f; try { & $f } finally { Remove-Item -Force -ErrorAction SilentlyContinue $f }"
if errorlevel 1 (
  echo The build did not finish. Read the message above.
) else (
  echo Done.
)
pause
