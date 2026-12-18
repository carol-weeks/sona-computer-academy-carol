# SPDX-License-Identifier: AGPL-3.0-or-later
# Sona Computer Academy for Windows: download the newest source from GitHub,
# build it and install it for your user. No administrator rights needed.
#
# Easiest: download build-windows.cmd and double-click it.
# Or in PowerShell:
#   powershell -ExecutionPolicy Bypass -File build-windows.ps1
#
# Set SCA_REF to build a tag instead of main, for example v1.0.0.
# Set SCA_SOURCE to a folder to build from a copy you already have.
# Set SCA_INSTALL_DIR to install somewhere else.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

$Repo = 'jhdrummer3/sona-computer-academy'
$Ref = if ($env:SCA_REF) { $env:SCA_REF } else { 'main' }
$ElectronVersion = '45.4.1'
$IsWin = [Environment]::OSVersion.Platform -eq 'Win32NT'
$Dest = if ($env:SCA_INSTALL_DIR) { $env:SCA_INSTALL_DIR } else { Join-Path $env:LOCALAPPDATA 'Programs\Sona Computer Academy' }

function Say($Text) { Write-Host $Text }

$Work = Join-Path ([IO.Path]::GetTempPath()) ('sca-build-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $Work | Out-Null
try {
    if ($env:SCA_SOURCE) {
        $Src = (Resolve-Path $env:SCA_SOURCE).Path
        Say "Building from $Src."
    } else {
        Say "Downloading the source ($Ref) from GitHub."
        $Kind = if ($Ref -match '^v[0-9]') { 'tags' } else { 'heads' }
        $SrcZip = Join-Path $Work 'source.zip'
        Invoke-WebRequest -UseBasicParsing -Uri "https://github.com/$Repo/archive/refs/$Kind/$Ref.zip" -OutFile $SrcZip
        Expand-Archive -Path $SrcZip -DestinationPath (Join-Path $Work 'src')
        $Src = (Get-ChildItem (Join-Path $Work 'src') -Directory | Select-Object -First 1).FullName
    }

    $Zip = "electron-v$ElectronVersion-win32-x64.zip"
    $Url = "https://github.com/electron/electron/releases/download/v$ElectronVersion"
    Say "Downloading Electron $ElectronVersion, about 110 MB. This can take a few minutes."
    $ZipPath = Join-Path $Work $Zip
    Invoke-WebRequest -UseBasicParsing -Uri "$Url/$Zip" -OutFile $ZipPath
    Say 'Checking the download.'
    $Sums = (Invoke-WebRequest -UseBasicParsing -Uri "$Url/SHASUMS256.txt").Content
    if ($Sums -is [byte[]]) { $Sums = [Text.Encoding]::UTF8.GetString($Sums) }
    $Line = ($Sums -split "`n") | Where-Object { $_ -match ([regex]::Escape("*$Zip") + '\s*$') } | Select-Object -First 1
    if (-not $Line) { throw "No checksum found for $Zip." }
    $Want = ($Line -split '\s+')[0].ToLower()
    $Have = (Get-FileHash -Algorithm SHA256 -Path $ZipPath).Hash.ToLower()
    if ($Want -ne $Have) { throw 'The Electron download did not match its checksum. Try again later.' }

    Say 'Building the program.'
    $Build = Join-Path $Work 'SonaComputerAcademy'
    Expand-Archive -Path $ZipPath -DestinationPath $Build
    Move-Item (Join-Path $Build 'electron.exe') (Join-Path $Build 'SonaComputerAcademy.exe')
    Move-Item (Join-Path $Build 'LICENSE') (Join-Path $Build 'LICENSE.electron.txt')
    Remove-Item -Force -ErrorAction SilentlyContinue (Join-Path $Build 'resources\default_app.asar')
    Copy-Item (Join-Path $Src 'LICENSE') (Join-Path $Build 'LICENSE-SONA-COMPUTER-ACADEMY.txt')
    $App = Join-Path $Build 'resources\app'
    Copy-Item -Recurse (Join-Path $Src 'windows\app') $App
    Copy-Item -Recurse (Join-Path $Src 'www') (Join-Path $App 'www')

    Say "Installing into $Dest."
    if ($IsWin) {
        Get-Process SonaComputerAcademy -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "$Dest*" } | Stop-Process -Force
    }
    if (Test-Path $Dest) { Remove-Item -Recurse -Force $Dest }
    New-Item -ItemType Directory -Force -Path (Split-Path $Dest) | Out-Null
    Move-Item $Build $Dest

    $Exe = Join-Path $Dest 'SonaComputerAcademy.exe'
    if ($IsWin) {
        $Icon = Join-Path $Dest 'resources\app\icon.ico'
        $Shell = New-Object -ComObject WScript.Shell
        foreach ($Folder in @([Environment]::GetFolderPath('Programs'), [Environment]::GetFolderPath('Desktop'))) {
            $Link = $Shell.CreateShortcut((Join-Path $Folder 'Sona Computer Academy.lnk'))
            $Link.TargetPath = $Exe
            $Link.WorkingDirectory = $Dest
            if (Test-Path $Icon) { $Link.IconLocation = $Icon }
            $Link.Save()
        }
        Say 'Installed. Sona Computer Academy is in the Start menu and on the desktop.'
    } else {
        Say "Built. On Windows, run $Exe"
    }
    Say "To remove it later, delete the folder $Dest and the two shortcuts."
}
finally {
    Remove-Item -Recurse -Force -ErrorAction SilentlyContinue $Work
}
