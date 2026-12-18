#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Sona Computer Academy for Android: download the newest source from GitHub,
# build the APK on a Linux computer, and put it on a phone plugged in by USB.
#
#   curl -fsSL https://raw.githubusercontent.com/jhdrummer3/sona-computer-academy/main/scripts/build-android.sh | bash
#
# It needs either Nix, or Java 17 or newer (the script then downloads the
# Android build tools itself, about 300 MB, into ~/.cache/sona-computer-academy).
# Your build is signed with your own new key, kept in
# ~/.config/sona-computer-academy, so it cannot install over the official APK.
# Uninstall the official app first if you have it.
#
# Set SCA_REF to build a tag instead of main, for example SCA_REF=v1.0.0.
# Set SCA_SOURCE to a folder to build from a copy you already have.
# Set SCA_NO_INSTALL=1 to only build the APK.
set -euo pipefail

REPO=jhdrummer3/sona-computer-academy
REF=${SCA_REF:-main}
CACHE=${XDG_CACHE_HOME:-$HOME/.cache}/sona-computer-academy
KEYS=${XDG_CONFIG_HOME:-$HOME/.config}/sona-computer-academy
OUTDIR=${SCA_OUTDIR:-$PWD}

say() { printf '%s\n' "$*"; }
die() { say "Error: $*" >&2; exit 1; }

# Run from an unpacked copy of the source? Then build that copy.
HERE=$(dirname "${BASH_SOURCE[0]:-/nonexistent/x}")
if [ -z "${SCA_SOURCE:-}" ] && [ -f "$HERE/../package.nix" ] && [ -d "$HERE/../www" ]; then
  SCA_SOURCE=$HERE/..
fi

WORK=$(mktemp -d "${TMPDIR:-/tmp}/sca-android.XXXXXX")
trap 'rm -rf "$WORK"' EXIT

if [ -n "${SCA_SOURCE:-}" ]; then
  mkdir -p "$WORK/src"
  cp -r "$SCA_SOURCE/www" "$SCA_SOURCE/mobile" "$WORK/src/"
  rm -rf "$WORK/src/mobile/android/build" "$WORK/src/mobile/android"/release.keystore*
  SRC=$WORK/src
  say "Building from $SCA_SOURCE."
else
  say "Downloading the source ($REF) from GitHub."
  case $REF in
    v[0-9]*) URL=https://github.com/$REPO/archive/refs/tags/$REF.tar.gz ;;
    *) URL=https://github.com/$REPO/archive/refs/heads/$REF.tar.gz ;;
  esac
  curl -fsSL --retry 3 "$URL" | tar xz -C "$WORK"
  SRC=$(echo "$WORK"/*/)
  SRC=${SRC%/}
fi
A=$SRC/mobile/android

# Use your own signing key, made once and kept for later updates.
mkdir -p "$KEYS"
chmod 700 "$KEYS"
[ -f "$KEYS/release.keystore" ] && cp "$KEYS/release.keystore" "$KEYS/release.keystore.password" "$A/"

if command -v nix-shell >/dev/null && [ -z "${SCA_NO_NIX:-}" ]; then
  say "Nix found. Building with Nix's Android tools. The first time takes a while."
  (cd "$A" && nix-shell sdk.nix --run ./build.sh)
else
  command -v java >/dev/null && command -v javac >/dev/null \
    || die "Java 17 or newer is missing. On Debian or Ubuntu: sudo apt install openjdk-17-jdk-headless unzip zip"
  for t in unzip zip curl; do command -v $t >/dev/null || die "$t is missing. Install it and try again."; done
  SDK=$CACHE/android-sdk
  if [ ! -x "$SDK/build-tools/35.0.0/aapt2" ] || [ ! -f "$SDK/platforms/android-35/android.jar" ]; then
    say "Downloading the Android build tools. This happens only once."
    mkdir -p "$SDK/cmdline-tools"
    T=commandlinetools-linux-17093898_latest.zip
    curl -fL --retry 3 -o "$WORK/$T" "https://dl.google.com/android/repository/$T"
    echo "004febf4fc1c08a429c3a8bb9811ce5b48c69652  $WORK/$T" | sha1sum -c - >/dev/null \
      || die "the Android tools download did not match its checksum."
    rm -rf "$SDK/cmdline-tools/latest"
    unzip -q "$WORK/$T" -d "$WORK/clt"
    mv "$WORK/clt/cmdline-tools" "$SDK/cmdline-tools/latest"
    say "Accepting the Android SDK license and installing the tools."
    yes | "$SDK/cmdline-tools/latest/bin/sdkmanager" --sdk_root="$SDK" --licenses >/dev/null || true
    "$SDK/cmdline-tools/latest/bin/sdkmanager" --sdk_root="$SDK" "build-tools;35.0.0" "platforms;android-35" >/dev/null
  fi
  (cd "$A" && ANDROID_HOME=$SDK ./build.sh)
fi

# Keep the key the first build made, so later builds can update the app.
if [ ! -f "$KEYS/release.keystore" ]; then
  cp "$A/release.keystore" "$A/release.keystore.password" "$KEYS/"
  chmod 600 "$KEYS"/release.keystore*
  say "Your signing key is saved in $KEYS. Keep it: later builds need it to update the app."
fi

cp "$A/build/SonaComputerAcademy.apk" "$OUTDIR/"
say "Built $OUTDIR/SonaComputerAcademy.apk"

if [ -z "${SCA_NO_INSTALL:-}" ] && command -v adb >/dev/null; then
  n=$(adb devices | awk 'NR>1 && $2=="device"' | wc -l)
  if [ "$n" = 1 ]; then
    say "Installing on your phone."
    adb install -r "$OUTDIR/SonaComputerAcademy.apk" && say "Installed. Open Sona Computer Academy on your phone."
  else
    say "To put it on your phone: plug the phone in with USB debugging on, then run: adb install -r $OUTDIR/SonaComputerAcademy.apk"
    say "Or copy the APK to the phone and open it there."
  fi
else
  say "Copy SonaComputerAcademy.apk to your phone and open it there to install."
fi
