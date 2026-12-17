#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Build Sona Computer Academy for Windows on Linux:
#   nix-shell -p curl unzip zip nsis librsvg imagemagick --run ./windows/build.sh
# Outputs windows/build/SonaComputerAcademy-Windows.zip and SonaComputerAcademy-Setup.exe
set -euo pipefail
cd "$(dirname "$0")"
EV=45.4.1
URL=https://github.com/electron/electron/releases/download/v$EV
ZIP=electron-v$EV-win32-x64.zip
VERSION=$(sed -n 's/.*"version": "\([^"]*\)".*/\1/p' app/package.json)

mkdir -p cache
rm -rf build
mkdir -p build/SonaComputerAcademy

[ -f "cache/$ZIP" ] || { curl -fL --retry 3 -o "cache/$ZIP.part" "$URL/$ZIP"; mv "cache/$ZIP.part" "cache/$ZIP"; }
curl -fsSL -o cache/SHASUMS256.txt "$URL/SHASUMS256.txt"
(cd cache && grep -F "*$ZIP" SHASUMS256.txt | sha256sum -c -)

D=build/SonaComputerAcademy
unzip -q "cache/$ZIP" -d "$D"
mv "$D/electron.exe" "$D/SonaComputerAcademy.exe"
mv "$D/LICENSE" "$D/LICENSE.electron.txt"
rm -f "$D/resources/default_app.asar"
cp ../LICENSE "$D/LICENSE-SONA-COMPUTER-ACADEMY.txt"
cp -r app "$D/resources/app"
cp -rL ../www "$D/resources/app/www"
rsvg-convert -w 256 -h 256 ../data/org.sona.ComputerAcademy.svg -o build/icon.png
magick build/icon.png -define icon:auto-resize=256,64,48,32,16 "$D/resources/app/icon.ico"
(cd build && zip -qr9 SonaComputerAcademy-Windows.zip SonaComputerAcademy)
makensis -V2 -DSRC=build/SonaComputerAcademy -DOUT=build/SonaComputerAcademy-Setup.exe -DVERSION="$VERSION" -NOCD installer.nsi
ls -lh build
