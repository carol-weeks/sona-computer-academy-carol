# Sona Computer Academy

An accessible, offline-first basic-to-advanced computer and IT course covering **Windows**, **Linux (specifically Sona OS)**, and **IT Support & Administration** for both blind screen-reader users and sighted learners.

## Features

- **14 Structured Modules & 42 Full Lectures** across 4 levels:
  - Level 1: Basic Foundations (Computer Basics, Running Windows, Running Linux & Sona OS, Everyday Digital Mindset)
  - Level 2: Windows & Linux Bridge (Side-by-Side Transition, Windows CMD & PowerShell, Linux & Sona Bash Terminal)
  - Level 3: System Admin & Networking (Networking, Storage & Backups, Security & Firewalls)
  - Level 4: Advanced IT & Support (Services & Logs, Virtualization / Waydroid / Android ADB, Real-World IT Troubleshooting, IT Professional Mindset & AI-Assisted Diagnostics)
- **120 Graded Questions** (84 module quiz questions + 36 IT certification-style questions across 6 IT domains) with detailed explanations.
- **Interactive Learning Tools**:
  - **Windows to Linux & Sona Translator**: 32 side-by-side task comparisons showing exact Windows, standard Linux, and Sona OS steps.
  - **Command Lab**: 16 interactive Windows and Linux/Sona terminal challenges supporting both typed commands and accessible multiple-choice answers.
  - **Study Flashcards**: 36 flashcards grouped into 7 decks with spoken Read Aloud support.
- **Congratulatory Audio Feedback**: Synthesized musical feedback for right answers, task completions, passing modules, and finishing the entire course.
- **Dual Blind & Sighted Design**:
  - **Linux / Sona**: Native GTK 3 application (`sona-computer-academy`) built for Linda (Speech Dispatcher / RHVoice / OpenEVV / eSpeak NG), GStreamer sound effects, High Contrast, and Large Text modes.
  - **Android**: Native TalkBack WebView app (`SonaComputerAcademy.apk`) with live announcements, 48dp+ touch targets, dynamic system font scaling, Read Aloud button, and Light/Dark/High Contrast themes.
  - **Windows**: Electron desktop app (`SonaComputerAcademy-Setup.exe` & portable ZIP) compatible with NVDA, JAWS, Narrator, and sighted display modes.

## Building & Running

- **Linux / Sona**: `nix-build && ./result/bin/sona-computer-academy`
- **Tests**: `node tests/test_course.js && node tests/web_smoke.js`
- **Android**: `cd mobile/android && nix-shell sdk.nix --run ./build.sh`
- **Windows**: `nix-shell -p curl unzip zip nsis librsvg imagemagick --run ./windows/build.sh`

## License

GNU Affero General Public License v3.0 or later (see `LICENSE`).
