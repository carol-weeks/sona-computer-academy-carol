// SPDX-License-Identifier: AGPL-3.0-or-later
// Full curriculum for Sona Computer Academy:
// 20 modules (including the Linux Course and the Mac Course), 60 lectures,
// 120 module quiz questions, 36 IT exam questions, 32 translator items,
// 16 Command Lab tasks, and 44 flashcards.

var LEVELS = [
  { id: "basic", name: "Level 1: Basic Foundations", summary: "Hardware, running Windows, and running Linux & Sona OS from scratch." },
  { id: "intermediate", name: "Level 2: Windows & Linux Bridge", summary: "Switching smoothly between Windows, standard Linux, and Sona terminals." },
  { id: "advanced", name: "Level 3: System Admin & Networking", summary: "Networking, drives, backups, accounts, firewalls, and security." },
  { id: "itpro", name: "Level 4: Advanced IT & Support", summary: "Services, logs, virtualization, Waydroid, ADB, and real-world IT support." }
];

var MODULES = [
  {
    id: "os-basics",
    number: 1,
    level: "basic",
    platform: "Cross-Platform",
    title: "Computer Basics & Hardware Essentials",
    summary: "Understand CPU, RAM, SSD storage, UEFI firmware, keyboards, and how operating systems manage hardware.",
    lectures: [
      {
        id: "os-basics-1",
        title: "Inside a Computer: CPU, RAM, Storage, and Motherboard",
        duration: "6 min",
        body: "Every modern computer—whether running Windows 11, standard Linux, or Sona OS—relies on the same core hardware parts working together on the motherboard. The processor, or CPU, acts like the brain that executes instructions step by step across multiple cores. Memory, or RAM, is the fast temporary workbench where open programs, your screen reader, and active documents sit while powered on. When you turn off the machine, RAM clears out.\n\nPermanent files, apps, and the operating system live on storage, usually a solid-state drive (SSD) or NVMe drive. Checking free RAM and storage early prevents slowdowns and failed updates. On Windows, you can inspect CPU and RAM in Task Manager or System Information. On Linux and Sona, quick terminal commands like lscpu, free -h, and df -h report the exact same hardware layout in plain text that screen readers read cleanly.",
        takeaways: [
          "CPU executes instructions across cores; RAM holds fast temporary working data.",
          "SSDs and NVMe drives keep files and your operating system permanently even when powered off.",
          "Windows Task Manager and Linux commands like free -h and df -h show real-time hardware usage."
        ],
        commands: [
          { label: "Check memory and CPU", windows: "systeminfo | findstr Memory", linux: "free -h && lscpu", sona: "free -h && lscpu" },
          { label: "Check free disk space", windows: "Get-PSDrive -PSProvider FileSystem", linux: "df -h", sona: "df -h" }
        ]
      },
      {
        id: "os-basics-2",
        title: "Firmware, UEFI BIOS, and How Booting Works",
        duration: "6 min",
        body: "Before Windows or Linux starts, a tiny built-in program on the motherboard called UEFI firmware (the modern replacement for legacy BIOS) wakes up and checks hardware in a step called POST, or Power-On Self Test. UEFI then looks at your EFI System Partition to find a bootloader—Windows Boot Manager for Windows, or GRUB or systemd-boot on Linux and Sona OS.\n\nUnderstanding UEFI helps when installing an OS from a USB drive or enabling hardware virtualization for virtual machines. Secure Boot ensures only trusted signed bootloaders run, while Boot Order decides whether the PC boots your internal NVMe SSD or a rescue USB drive. On Sona OS, systemd-boot keeps past system generations listed in the boot menu so if an update ever fails, you can pick an earlier working generation right at startup.",
        takeaways: [
          "UEFI firmware initializes hardware before loading Windows Boot Manager or Linux systemd-boot/GRUB.",
          "Booting from a USB installer uses the firmware one-time boot menu or UEFI Boot Order.",
          "Sona OS stores past system generations in the boot menu for reliable recovery."
        ],
        commands: [
          { label: "Reboot into UEFI firmware menu", windows: "shutdown /r /fw /t 0", linux: "systemctl reboot --firmware-setup", sona: "systemctl reboot --firmware-setup (or uefi-settings)" }
        ]
      },
      {
        id: "os-basics-3",
        title: "Keyboards, Shortcuts, and Accessibility First",
        duration: "5 min",
        body: "Mastering keyboard navigation makes every computer faster and gives both sighted and blind users direct control without hunting with a mouse. Across Windows, Linux, and Sona, core shortcuts share familiar muscle memory: Tab and Shift+Tab move forward and backward between controls, Enter activates buttons, Spacebar toggles checkboxes, and Escape cancels dialogs.\n\nModifier keys differ slightly in role: the Windows key (also called Super on Linux) opens the main menu, Alt+Tab switches windows, and Alt+F4 closes the active window. On Windows, Narrator starts with Control+Windows+Enter and NVDA starts with Control+Alt+N. On Sona OS, Linda runs automatically on desktop login using familiar NVDA-style navigation keys, making switching between Windows and Sona feel natural.",
        takeaways: [
          "Tab, Shift+Tab, Enter, Space, and Escape navigate dialogs consistently across Windows and Linux.",
          "Windows/Super opens the Start or Sona Menu; Alt+Tab switches apps; Alt+F4 closes windows.",
          "Sona's Linda screen reader builds on familiar keyboard navigation used by NVDA on Windows."
        ],
        commands: [
          { label: "Toggle built-in screen reader", windows: "Ctrl + Win + Enter (Narrator) / Ctrl + Alt + N (NVDA)", linux: "Alt + Super + S (Orca)", sona: "Linda starts automatically on Sona desktop" }
        ]
      }
    ],
    quiz: [
      { id: "ob-q1", q: "Which hardware component holds open apps temporarily and clears when the computer powers off?", choices: ["NVMe SSD", "RAM", "UEFI chip", "Power supply"], answer: 1, explain: "RAM is volatile working memory that holds active programs and clears on power off." },
      { id: "ob-q2", q: "What runs first when you press the power button before Windows or Linux loads?", choices: ["File Explorer", "UEFI firmware", "Task Manager", "Systemd-journald"], answer: 1, explain: "UEFI firmware runs hardware initialization and hands off to the OS bootloader." },
      { id: "ob-q3", q: "Which Linux/Sona command displays human-readable free RAM and swap?", choices: ["df -h", "free -h", "lsblk", "ip addr"], answer: 1, explain: "free -h reports total, used, and available RAM and swap in gigabytes/megabytes." },
      { id: "ob-q4", q: "Which keyboard key combination closes the active window on both Windows and Sona?", choices: ["Ctrl+C", "Alt+F4", "Shift+Tab", "Win+L"], answer: 1, explain: "Alt+F4 closes the focused application window on both Windows and Sona." },
      { id: "ob-q5", q: "What does Sona OS keep in its boot menu so you can recover from a bad system change?", choices: ["Browser cookies", "Past NixOS system generations", "Temporary RAM snapshots", "Printer spool logs"], answer: 1, explain: "Sona uses NixOS generations in systemd-boot so previous configurations remain bootable." },
      { id: "ob-q6", q: "Which Windows command immediately reboots into UEFI firmware settings?", choices: ["shutdown /r /fw /t 0", "ipconfig /flushdns", "sfc /scannow", "diskpart /clean"], answer: 0, explain: "The /r (reboot), /fw (firmware), and /t 0 flags reboot straight to UEFI setup." }
    ]
  },
  {
    id: "windows-basics",
    number: 2,
    level: "basic",
    platform: "Windows",
    title: "Running Windows — Everyday Mastery",
    summary: "Navigate the Windows desktop, File Explorer, Settings, updates, and built-in accessibility.",
    lectures: [
      {
        id: "wb-1",
        title: "Desktop, Start Menu, Taskbar, and Window Management",
        duration: "6 min",
        body: "When running Windows 10 or Windows 11, the desktop workspace revolves around three regions: the Start menu, the Taskbar, and the Desktop icons. Pressing the Windows key opens Start, where you can type any program name immediately and press Enter to launch it without scrolling through folders. Pressing Windows+D minimizes or restores all open windows so you can reach desktop shortcuts quickly.\n\nSwitching between running programs works with Alt+Tab, while Windows+Tab opens Task View. You can snap windows neatly side by side with Windows+Left Arrow or Windows+Right Arrow, or maximize with Windows+Up Arrow. Windows+T focuses the taskbar buttons directly so keyboard and screen reader users can inspect open or pinned apps effortlessly.",
        takeaways: [
          "Press Windows and start typing to search and launch any app or setting immediately.",
          "Windows+D shows the desktop; Windows+T jumps straight to the taskbar.",
          "Windows+Arrow keys snap and maximize windows cleanly for sighted and low-vision layouts."
        ],
        commands: [
          { label: "Open Windows Settings", windows: "Win + I", linux: "Super -> Settings", sona: "Super -> Sona Manager" },
          { label: "Jump to Quick Link admin menu", windows: "Win + X", linux: "Super -> Terminal / Settings", sona: "Alt + F2 or Super menu" }
        ]
      },
      {
        id: "wb-2",
        title: "File Explorer, Drives, Paths, and App Installs",
        duration: "6 min",
        body: "Windows organizes storage into drive letters such as C:\\ for your main system drive and D:\\ or E:\\ for USB drives or secondary disks. Pressing Windows+E opens File Explorer. Inside File Explorer, Alt+D or Control+L jumps directly to the address bar where you can type a path like C:\\Users\\Josh\\Downloads or cmd and press Enter.\n\nYour personal files live under C:\\Users\\<YourName> in folders like Desktop, Documents, and Downloads. Applications normally install into C:\\Program Files (for 64-bit apps) or %LOCALAPPDATA%\\Programs (for per-user apps). On modern Windows, installing trusted software from the command line using winget keeps apps up to date cleanly without clicking through ad-filled web installers.",
        takeaways: [
          "Windows uses drive letters like C:\\ and backslashes for paths; Linux uses / without drive letters.",
          "Control+L or Alt+D focuses the File Explorer address bar for fast path entry.",
          "winget installs and updates Windows apps reliably from the terminal."
        ],
        commands: [
          { label: "Open File Explorer", windows: "Win + E", linux: "Super -> Files (Thunar)", sona: "Super -> Files (Thunar)" },
          { label: "Install or update software", windows: "winget upgrade --all", linux: "sudo apt update && sudo apt upgrade", sona: "sona update" }
        ]
      },
      {
        id: "wb-3",
        title: "Windows Settings, Updates, Accessibility, and Narrator",
        duration: "6 min",
        body: "Pressing Windows+I opens the modern Settings app, replacing most legacy Control Panel pages. Inside Settings -> Accessibility (or Ease of Access on Windows 10), both blind and sighted users can tune Windows to their needs: Text Size, Contrast Themes, Magnifier (Windows+Plus), Mouse Pointer size, and Narrator.\n\nWindows+U opens Accessibility Settings directly on Windows 11, and Control+Windows+Enter toggles Narrator anytime, even on the sign-in screen. Windows Update lives under Settings -> Windows Update; checking updates regularly keeps security patches and Defender definitions current. For power users, Windows+X opens the Quick Link menu with instant access to Device Manager, Disk Management, Terminal, and Shutdown options.",
        takeaways: [
          "Windows+I opens Settings; Windows+U jumps straight to Accessibility settings.",
          "Control+Windows+Enter toggles Narrator; Windows+Plus zooms with Magnifier.",
          "Windows+X provides one-key access to Device Manager, Terminal, and Disk Management."
        ],
        commands: [
          { label: "Open Accessibility settings", windows: "Win + U", linux: "Super -> Accessibility", sona: "Sona Manager -> Speech & Display" },
          { label: "Open Power User menu", windows: "Win + X", linux: "Ctrl + Alt + T (Terminal)", sona: "Sona Menu -> Terminal" }
        ]
      }
    ],
    quiz: [
      { id: "wb-q1", q: "Which shortcut opens Windows Settings directly?", choices: ["Win + E", "Win + I", "Win + L", "Win + R"], answer: 1, explain: "Windows + I opens the Settings app in both Windows 10 and Windows 11." },
      { id: "wb-q2", q: "How do you jump directly to the address bar inside Windows File Explorer?", choices: ["Ctrl + L or Alt + D", "Ctrl + Q", "Alt + F1", "Win + M"], answer: 0, explain: "Ctrl+L and Alt+D focus the address bar in File Explorer (and most browsers)." },
      { id: "wb-q3", q: "What shortcut toggles the built-in Windows Narrator screen reader?", choices: ["Ctrl + Shift + N", "Ctrl + Win + Enter", "Alt + Shift + S", "Win + Space"], answer: 1, explain: "Control + Windows + Enter toggles Narrator on and off." },
      { id: "wb-q4", q: "Which menu opens when you press Windows + X?", choices: ["Emoji Picker", "Quick Link admin menu (Terminal, Device Manager, Disk Management)", "Clipboard History", "Game Bar"], answer: 1, explain: "Win + X opens the Quick Link menu for administrative tools." },
      { id: "wb-q5", q: "Which built-in command-line tool installs and updates Windows apps cleanly?", choices: ["winget", "systemctl", "nix-build", "apt-get"], answer: 0, explain: "winget is Microsoft's built-in Windows Package Manager CLI." },
      { id: "wb-q6", q: "Where do per-user Windows documents and downloads live by default?", choices: ["/home/<name>", "C:\\Users\\<name>", "C:\\Windows\\System32", "D:\\Root"], answer: 1, explain: "User profiles on Windows live under C:\\Users\\<name>." }
    ]
  },
  {
    id: "linux-sona-basics",
    number: 3,
    level: "basic",
    platform: "Linux / Sona",
    title: "Running Linux & Sona OS — Everyday Mastery",
    summary: "Learn how Linux works and how Sona OS uniquely pairs NixOS reliability with Linda speech.",
    lectures: [
      {
        id: "lsb-1",
        title: "What Makes Linux and Sona OS Special",
        duration: "6 min",
        body: "Linux is a family of open-source operating systems—including Ubuntu, Fedora, Arch, and NixOS—built around the Linux kernel and clean plain-text configuration. Instead of drive letters like C:\\, everything starts at a single root directory written as forward slash (/), with your personal files inside /home/yourname (for example, /home/josh).\n\nSona OS is built on NixOS specifically for accessibility and reliability. Unlike traditional Linux distros where upgrades overwrite system files unpredictably, Sona builds immutable system generations from declarative Nix files inside /etc/nixos. When you update Sona, your screen reader (Linda), Speech Dispatcher voices (like RHVoice and OpenEVV), PipeWire audio, and apps stay cleanly wired together without breaking.",
        takeaways: [
          "Linux uses one unified tree starting at / with user folders under /home/<username>.",
          "Sona OS is built on NixOS, meaning system settings live declaratively in /etc/nixos.",
          "Every Sona update creates a safe bootable generation so broken upgrades can be rolled back."
        ],
        commands: [
          { label: "Check your current folder", windows: "cd", linux: "pwd", sona: "pwd" },
          { label: "Check OS and kernel info", windows: "winver", linux: "uname -a && cat /etc/os-release", sona: "uname -a && nixos-version" }
        ]
      },
      {
        id: "lsb-2",
        title: "Navigating Sona Desktop, Sona Menu, and Linda",
        duration: "6 min",
        body: "When you log into Sona OS, the accessible desktop starts automatically with Linda speaking through Speech Dispatcher and PipeWire. Pressing the Windows/Super key or Alt+F1 opens the Sona Menu, organized into clear categories like Games, Education, Audio, Internet, and System. You can arrow through categories or start typing any program name.\n\nSona Manager acts as Sona's control center: from one accessible window you can toggle optional programs, manage Bluetooth or printers, configure VMware Guest Tools, check updates, and open Sona Studio or Sona Media Center. Standard desktop shortcuts work consistently: Alt+Tab switches windows, Alt+F4 closes windows, and Control+Alt+T (or launching Terminal from the menu) opens a Bash shell.",
        takeaways: [
          "Linda provides automatic screen-reader speech across the desktop, menus, and GTK apps.",
          "Sona Manager handles apps, hardware tools, speech voices, and system updates in one place.",
          "Alt+Tab switches windows and Alt+F4 closes them cleanly."
        ],
        commands: [
          { label: "Open system manager / settings", windows: "Win + I", linux: "Settings app", sona: "Sona Manager (or sona CLI)" },
          { label: "Open a terminal", windows: "Win + X -> Terminal", linux: "Ctrl + Alt + T", sona: "Sona Menu -> Terminal" }
        ]
      },
      {
        id: "lsb-3",
        title: "Managing Apps and Updating Sona OS",
        duration: "6 min",
        body: "Installing and updating software on Linux works differently from downloading random setup executables on Windows. Traditional Linux distros use package managers like apt (Ubuntu/Debian) or dnf (Fedora). On Sona OS, packages are managed reproducibly via Nix.\n\nFor personal tools and standalone packages, you can run nix profile list to see installed user packages, nix profile add to install one, or nix-build inside a project folder. For system-wide Sona updates, running 'sona update' (or 'sudo nix flake update sona --flake /etc/nixos && sudo nixos-rebuild switch --flake /etc/nixos#sona') fetches the newest Sona features, Linda improvements, and security updates cleanly.",
        takeaways: [
          "Linux installs verified packages through package managers rather than ad-hoc installers.",
          "On Sona, user profiles use 'nix profile list' and system updates use 'sona update' or 'nixos-rebuild switch'.",
          "Never delete working profiles blindly; Nix keeps packages isolated so apps never conflict."
        ],
        commands: [
          { label: "List user-installed packages", windows: "winget list", linux: "apt list --installed", sona: "nix profile list" },
          { label: "Update the whole OS", windows: "Settings -> Windows Update", linux: "sudo apt update && sudo apt upgrade", sona: "sudo nix flake update sona --flake /etc/nixos && sudo nixos-rebuild switch --flake /etc/nixos#sona" }
        ]
      }
    ],
    quiz: [
      { id: "lsb-q1", q: "Where do user home directories live on Linux and Sona OS?", choices: ["C:\\Users", "/home/<username>", "/etc/users", "/usr/bin"], answer: 1, explain: "Linux places each user's files under /home/<username>." },
      { id: "lsb-q2", q: "What underlying Linux distribution powers Sona OS?", choices: ["Windows PE", "NixOS", "FreeDOS", "macOS Darwin"], answer: 1, explain: "Sona OS is built on NixOS for declarative configuration and rollback safety." },
      { id: "lsb-q3", q: "What is the name of Sona OS's built-in screen reader?", choices: ["Narrator", "JAWS", "Linda", "VoiceOver"], answer: 2, explain: "Linda is Sona's built-in screen reader working with Speech Dispatcher." },
      { id: "lsb-q4", q: "Where are Sona's system flake and NixOS configuration files located?", choices: ["/etc/nixos", "C:\\Windows\\System32", "/var/cache/apt", "/tmp/config"], answer: 0, explain: "/etc/nixos holds configuration.nix, flake.nix, flake.lock, and sona-*.json." },
      { id: "lsb-q5", q: "Which command shows packages installed in your Sona user Nix profile?", choices: ["winget list", "nix profile list", "regedit /list", "choco info"], answer: 1, explain: "nix profile list displays active packages in your user profile." },
      { id: "lsb-q6", q: "What does 'sudo nixos-rebuild switch --flake /etc/nixos#sona' do?", choices: ["Erases your home directory", "Applies the Sona configuration live and creates a boot entry", "Formats your USB drive", "Turns off Speech Dispatcher"], answer: 1, explain: "nixos-rebuild switch builds, activates, and registers a new boot generation." }
    ]
  },
  {
    id: "windows-to-linux",
    number: 4,
    level: "intermediate",
    platform: "Windows & Linux",
    title: "Moving Between Windows and Linux Side-by-Side",
    summary: "Compare Windows and Linux paths, file permissions, software, and daily workflows directly.",
    lectures: [
      {
        id: "wtl-1",
        title: "Drive Letters vs Single Tree & Path Rules",
        duration: "6 min",
        body: "One of the biggest shifts when moving between Windows and Linux is how paths work. Windows uses backslashes (\\), drive letters (C:\\, D:\\), and is case-insensitive—meaning README.txt and readme.txt refer to the same file. Linux and Sona use forward slashes (/), no drive letters, and are strictly case-sensitive—meaning Notes.txt and notes.txt are two different files!\n\nOn Linux, additional USB drives and secondary SSDs appear as folders under /run/media/<user>/ or /mnt/ rather than getting a letter like E:\\. Understanding case sensitivity avoids 90% of 'file not found' errors when running scripts or referencing files across platforms.",
        takeaways: [
          "Windows uses backslashes and case-insensitive drive letters; Linux uses forward slashes and case-sensitive paths.",
          "USB drives mount inside /run/media/<user>/ or /mnt/ on Linux instead of E:\\ or F:\\.",
          "Typing quotes around paths with spaces works on both Windows and Linux."
        ],
        commands: [
          { label: "List mounted drives", windows: "wmic logicaldisk get name,size,freespace", linux: "lsblk -f", sona: "lsblk -f" },
          { label: "Jump to home directory", windows: "cd %USERPROFILE%", linux: "cd ~", sona: "cd ~" }
        ]
      },
      {
        id: "wtl-2",
        title: "Permissions, UAC vs sudo, and Executable Files",
        duration: "6 min",
        body: "Windows protects system folders using User Account Control (UAC) prompts and Access Control Lists (ACLs), and decides whether a file can run mainly by its extension (.exe, .bat, .ps1). Linux and Sona enforce clear ownership and permission bits (read r, write w, execute x) for User, Group, and Others.\n\nTo run administrative tasks on Windows, you open an elevated Administrator Terminal. On Linux and Sona, you prefix individual commands with sudo ('superuser do') so only that command gets admin privileges. And if you download or write a Linux script, it will not run until you mark it executable with chmod +x script.sh—an extra safety guard against accidental execution.",
        takeaways: [
          "Windows uses UAC and file extensions (.exe); Linux uses r/w/x permissions and sudo.",
          "chmod +x marks a script executable on Linux and Sona.",
          "Using sudo runs only one command as root instead of running your whole session as admin."
        ],
        commands: [
          { label: "Make a script runnable", windows: "Unblock-File .\\script.ps1", linux: "chmod +x script.sh", sona: "chmod +x script.sh" },
          { label: "Run with admin rights", windows: "Start-Process powershell -Verb RunAs", linux: "sudo <command>", sona: "sudo <command>" }
        ]
      },
      {
        id: "wtl-3",
        title: "Windows Software Equivalents on Linux & Sona",
        duration: "6 min",
        body: "Almost every everyday Windows tool has a fast, accessible counterpart on Linux and Sona OS. File Explorer maps to Thunar (Sona's accessible file manager). Notepad maps to Mousepad or nano/micro in the terminal. Task Manager maps to htop or ps/kill. Windows Media Player and VLC map to VLC and Sona Media Center.\n\nFor specialized Windows-only audio games or NVDA apps, Sona supports Wine (for lightweight Windows .exe apps) and full virtualization via VMware Workstation or QEMU/KVM so you can run a real Windows 11 environment inside Sona whenever needed.",
        takeaways: [
          "Thunar, VLC, LibreOffice, and htop cover everyday Windows workflows natively on Sona.",
          "Wine runs compatible Windows programs directly; VMware or KVM runs full Windows VMs.",
          "Plain-text formats (JSON, CSV, Markdown, TXT) move cleanly between both operating systems."
        ],
        commands: [
          { label: "View running tasks", windows: "tasklist (or Ctrl+Shift+Esc)", linux: "ps aux (or htop)", sona: "ps aux (or htop)" },
          { label: "Close a frozen app by name", windows: "taskkill /IM notepad.exe /F", linux: "pkill -f appname", sona: "pkill -f appname" }
        ]
      }
    ],
    quiz: [
      { id: "wtl-q1", q: "Which statement about file names on Linux compared to Windows is TRUE?", choices: ["Linux ignores uppercase and lowercase letters", "Linux is case-sensitive (File.txt and file.txt are distinct)", "Linux requires .exe on all files", "Windows uses forward slashes for drives"], answer: 1, explain: "Linux filesystems like ext4 are case-sensitive, unlike Windows NTFS defaults." },
      { id: "wtl-q2", q: "Which command makes a shell script executable on Linux and Sona?", choices: ["attrib +x script.sh", "chmod +x script.sh", "sudo run script.sh", "mkdir +x script.sh"], answer: 1, explain: "chmod +x adds the execute bit so the file can run as a program." },
      { id: "wtl-q3", q: "What is the Linux equivalent of Windows UAC elevation for a single command?", choices: ["runas /all", "sudo", "chmod 000", "passwd"], answer: 1, explain: "sudo runs a specific command with elevated root privileges." },
      { id: "wtl-q4", q: "Where do removable USB drives typically appear on Linux desktops?", choices: ["Drive E:\\", "/run/media/<username>/ or /mnt/", "C:\\USB\\", "/dev/windows"], answer: 1, explain: "Removable drives mount as directories inside /run/media/<user>/ or /mnt/." },
      { id: "wtl-q5", q: "Which Windows command force-stops a program by executable name?", choices: ["taskkill /IM name.exe /F", "pkill -f name", "systemctl stop name", "rm -rf name"], answer: 0, explain: "taskkill /IM <image> /F forcefully terminates matching processes on Windows." },
      { id: "wtl-q6", q: "Which Sona tool lets you run Android apps natively alongside Linux?", choices: ["Diskpart", "Waydroid", "Regedit", "Notepad"], answer: 1, explain: "Sona integrates Waydroid (accessible-waydroid) to run Android apps on Linux." }
    ]
  },
  {
    id: "windows-cli",
    number: 5,
    level: "intermediate",
    platform: "Windows",
    title: "Windows Command Prompt & PowerShell Essentials",
    summary: "Use CMD and PowerShell effectively for files, diagnostics, repairs, and automation.",
    lectures: [
      {
        id: "wcli-1",
        title: "Command Prompt (CMD) vs PowerShell",
        duration: "6 min",
        body: "Windows includes two built-in command shells: classic Command Prompt (cmd.exe) and modern PowerShell (pwsh or powershell.exe), both hosted cleanly inside Windows Terminal. Command Prompt handles classic batch commands like dir, copy, move, del, ipconfig, and system repairs. PowerShell is an object-oriented shell using Verb-Noun cmdlets like Get-ChildItem, Get-Process, and Test-NetConnection.\n\nNotice how PowerShell includes helpful aliases so familiar commands work right away: dir and ls both list files, cd changes folders, and cls or clear clears the screen. Screen readers read Windows Terminal cleanly because output flows in plain text lines rather than cluttered graphics.",
        takeaways: [
          "CMD handles classic batch tools; PowerShell passes structured objects with Verb-Noun cmdlets.",
          "Common aliases like ls, cd, cat, and clear work inside PowerShell.",
          "Windows Terminal hosts both CMD and PowerShell with accessible copy/paste (Ctrl+Shift+C/V)."
        ],
        commands: [
          { label: "List files including hidden", windows: "dir /a (CMD) | Get-ChildItem -Force (PS)", linux: "ls -la", sona: "ls -la" },
          { label: "Show current IP settings", windows: "ipconfig /all", linux: "ip addr", sona: "ip addr" }
        ]
      },
      {
        id: "wcli-2",
        title: "Inspecting Files, Text Search, and Environment Variables",
        duration: "6 min",
        body: "Working cleanly in the Windows shell means reading files, searching text, and understanding environment variables like %USERPROFILE%, %APPDATA%, and %PATH%. In CMD, type prints a file to the screen, findstr searches inside files or command output, and set displays environment variables. In PowerShell, Get-Content reads files, Select-String searches text patterns, and $env:PATH prints your command search path.\n\nWhenever you install a developer tool like Python or ADB on Windows and get a 'not recognized' error, checking your PATH environment variable tells you right away whether Windows knows which folder holds that executable.",
        takeaways: [
          "findstr (CMD) and Select-String (PowerShell) filter text inside files and command outputs.",
          "%USERPROFILE% and $env:USERPROFILE point to your Windows user folder.",
          "Checking PATH explains why a newly installed CLI tool is or is not found."
        ],
        commands: [
          { label: "Search text in files", windows: "findstr /s /i \"error\" *.log", linux: "grep -ri \"error\" *.log", sona: "grep -ri \"error\" *.log" },
          { label: "View PATH variable", windows: "echo %PATH% (CMD) | $env:PATH (PS)", linux: "echo $PATH", sona: "echo $PATH" }
        ]
      },
      {
        id: "wcli-3",
        title: "Repairing Windows with SFC, DISM, and Scheduled Control",
        duration: "6 min",
        body: "Every Windows IT technician relies on three built-in command-line repair tools when a PC acts up. First, DISM (Deployment Image Servicing and Management) checks and repairs the underlying Windows component store using 'DISM /Online /Cleanup-Image /RestoreHealth'. Second, System File Checker ('sfc /scannow') verifies protected Windows system files and replaces corrupted copies.\n\nThird, 'chkdsk C: /scan' inspects NTFS filesystem integrity without interrupting normal work until needed. Combined with 'winget upgrade --all' and 'shutdown /r /t 0', these commands fix sluggish or broken Windows installations far more reliably than third-party 'PC cleaner' apps.",
        takeaways: [
          "Run DISM /RestoreHealth before sfc /scannow when repairing damaged Windows files.",
          "chkdsk checks NTFS disk health and bad sectors.",
          "Built-in Windows tools beat risky third-party registry cleaners."
        ],
        commands: [
          { label: "Repair Windows component store", windows: "DISM /Online /Cleanup-Image /RestoreHealth", linux: "nix-store --verify --check-contents", sona: "sudo nix-store --verify --check-contents" },
          { label: "Verify protected Windows files", windows: "sfc /scannow", linux: "rpm -Va / dpkg --verify", sona: "sudo nixos-rebuild switch --flake /etc/nixos#sona" }
        ]
      }
    ],
    quiz: [
      { id: "wcli-q1", q: "Which naming pattern do PowerShell cmdlets follow?", choices: ["Noun_Verb", "Verb-Noun (like Get-Process)", "ALLCAPS only", "dot.notation"], answer: 1, explain: "PowerShell cmdlets use Verb-Noun naming such as Get-Process and Set-Location." },
      { id: "wcli-q2", q: "Which CMD command displays full IP addresses, DNS servers, and MAC addresses?", choices: ["ping /all", "ipconfig /all", "netstat /dns", "tracert /ip"], answer: 1, explain: "ipconfig /all shows detailed adapter configuration including DNS, DHCP, and MAC." },
      { id: "wcli-q3", q: "Which Windows command verifies and repairs protected OS system files?", choices: ["sfc /scannow", "format C:", "ipconfig /renew", "tasklist /fix"], answer: 0, explain: "System File Checker (sfc /scannow) checks and restores protected Windows files." },
      { id: "wcli-q4", q: "Which tool should you run BEFORE sfc /scannow if the Windows repair cache itself is corrupted?", choices: ["regedit", "DISM /Online /Cleanup-Image /RestoreHealth", "mspaint", "calc"], answer: 1, explain: "DISM repairs the Windows component image so sfc /scannow has healthy source files." },
      { id: "wcli-q5", q: "What does the %USERPROFILE% variable represent in Windows Command Prompt?", choices: ["C:\\Windows\\System32", "The current user's home folder (e.g., C:\\Users\\Josh)", "The optical DVD drive", "The Recycle Bin"], answer: 1, explain: "%USERPROFILE% expands to the logged-in user's directory." },
      { id: "wcli-q6", q: "Which PowerShell cmdlet searches for text patterns inside files?", choices: ["Select-String", "Get-Date", "Start-Sleep", "Remove-Item"], answer: 0, explain: "Select-String works like grep in PowerShell to match text or regex patterns." }
    ]
  },
  {
    id: "linux-cli",
    number: 6,
    level: "intermediate",
    platform: "Linux / Sona",
    title: "Linux & Sona Terminal (Bash) Essentials",
    summary: "Navigate folders, compose pipes and redirects, edit text files, and master Sona Nix commands.",
    lectures: [
      {
        id: "lcli-1",
        title: "Essential Bash Navigation and File Manipulation",
        duration: "6 min",
        body: "The Bash terminal is the fastest, most accessible power tool on Linux and Sona OS. Start with four everyday verbs: pwd prints your current folder, ls -la lists every file including hidden dotfiles (names starting with a dot like .bashrc), cd changes directories (cd .. moves up one level, cd ~ jumps home), and mkdir creates folders.\n\nCopy files with cp source dest, move or rename with mv old new, and remove carefully with rm file (or rm -r folder). Because rm permanently deletes without a Recycle Bin, always double-check paths or run ls first before removing wildcards! Tab completion saves keystrokes and prevents typos by finishing file and command names automatically.",
        takeaways: [
          "pwd, ls -la, cd, and mkdir handle almost all directory navigation.",
          "Hidden files on Linux start with a dot (e.g., .gitignore, .config).",
          "Press Tab to autocomplete commands and filenames; rm deletes permanently without Trash."
        ],
        commands: [
          { label: "List all files with sizes and permissions", windows: "dir /a", linux: "ls -la", sona: "ls -la" },
          { label: "Create nested folders", windows: "mkdir a\\b\\c", linux: "mkdir -p a/b/c", sona: "mkdir -p a/b/c" }
        ]
      },
      {
        id: "lcli-2",
        title: "Pipes, Redirection, grep, and Finding Files",
        duration: "6 min",
        body: "Linux commands follow a classic Unix design: small focused tools that snap together with pipes (|) and redirection (> and >>). Output redirection with > saves output into a new file (overwriting it), while >> appends to the end of an existing log. A pipe | sends the output of one command directly into the input of the next.\n\nFor instance, 'dmesg | grep -i usb' filters kernel messages for USB lines, while 'ps aux | grep linda' checks whether Linda is running. To search filenames anywhere under a directory tree, use 'find /home/josh -name \"*.apk\"'. Learning grep, head, tail, and wc -l turns giant terminal logs into short, clean, speakable answers.",
        takeaways: [
          "The pipe | sends one command's output straight into the next command.",
          "> overwrites a file with output; >> appends safely to the end.",
          "grep searches text inside files or streams; find locates files by name or date."
        ],
        commands: [
          { label: "Search text recursively", windows: "findstr /s /i \"term\" *", linux: "grep -rn \"term\" .", sona: "grep -rn \"term\" ." },
          { label: "Watch the end of a growing log", windows: "Get-Content app.log -Wait -Tail 20", linux: "tail -f app.log", sona: "tail -f app.log" }
        ]
      },
      {
        id: "lcli-3",
        title: "Sona & Nix Commands Every Power User Should Know",
        duration: "6 min",
        body: "Because Sona OS builds on NixOS, a few extra commands give you superpowers. Run 'nix-shell -p python3' to temporarily try a tool without cluttering your system. Inside any project with a default.nix or shell.nix, 'nix-build' builds a reproducible package in /nix/store and creates a ./result symlink.\n\nWhen you want to install a Nix package permanently into your personal environment, use 'nix profile add'. For system changes in /etc/nixos/configuration.nix, 'sudo nixos-rebuild boot --flake /etc/nixos#sona' prepares the next boot safely without disturbing running apps, while 'sudo nixos-rebuild switch --flake /etc/nixos#sona' activates changes right away.",
        takeaways: [
          "nix-shell -p <pkg> gives temporary tools without altering the base system.",
          "nix-build compiles a project cleanly into /nix/store; nix profile add installs it for your user.",
          "nixos-rebuild boot tests changes on next reboot; nixos-rebuild switch activates them immediately."
        ],
        commands: [
          { label: "Try a package temporarily", windows: "Portable EXE", linux: "nix-shell -p <package>", sona: "nix-shell -p <package>" },
          { label: "Rebuild Sona system safely", windows: "Windows Update", linux: "sudo nixos-rebuild switch", sona: "sudo nixos-rebuild switch --flake /etc/nixos#sona" }
        ]
      }
    ],
    quiz: [
      { id: "lcli-q1", q: "Which ls flag includes hidden files starting with a dot (.) and full details?", choices: ["ls -s", "ls -la", "ls -x", "ls -q"], answer: 1, explain: "-l shows long details and -a shows all entries including hidden dotfiles." },
      { id: "lcli-q2", q: "What does the pipe symbol (|) do in Bash?", choices: ["Deletes the file", "Sends output of the left command as input to the right command", "Runs the command as root", "Opens a new window"], answer: 1, explain: "Pipes connect stdout of one command into stdin of the next." },
      { id: "lcli-q3", q: "Which redirection operator appends output to a file without erasing existing lines?", choices: [">", ">>", "<", "|"], answer: 1, explain: ">> appends to an existing file whereas > overwrites it." },
      { id: "lcli-q4", q: "Which command watches new lines appended to a log file in real time?", choices: ["head -1", "tail -f", "pwd -w", "chmod +r"], answer: 1, explain: "tail -f follows a log file as new lines are written." },
      { id: "lcli-q5", q: "On Sona OS, what does 'nix-shell -p nodejs' do?", choices: ["Permanently wipes Node.js", "Opens a temporary shell with Node.js available", "Formats the SSD", "Restarts NetworkManager"], answer: 1, explain: "nix-shell -p provides temporary access to packages in an isolated shell." },
      { id: "lcli-q6", q: "Which command locates files matching '*.apk' inside /home/josh?", choices: ["grep *.apk /home/josh", "find /home/josh -name \"*.apk\"", "cd *.apk", "cat /home/josh/*.apk"], answer: 1, explain: "find searches directory trees by filename, size, or modification time." }
    ]
  }
];

MODULES.push(
  {
    id: "networking",
    number: 7,
    level: "advanced",
    platform: "Cross-Platform",
    title: "Networking Fundamentals (Windows & Linux)",
    summary: "Master IP addresses, DNS, ports, SSH, Wi-Fi troubleshooting, and cross-platform network diagnostics.",
    lectures: [
      {
        id: "net-1",
        title: "IP Addresses, Subnets, Gateways, and DNS",
        duration: "6 min",
        body: "Whenever your computer opens a webpage, pulls a GitHub repo, or updates Sona, four network settings make it work: an IP address (identifying your computer on the network), a subnet mask (defining which addresses are local), a default gateway (your router's address to reach the outside internet), and DNS servers (which translate human names like github.com into numeric IP addresses).\n\nMost home and office networks hand out those four values automatically using DHCP. If websites fail to load while ping 1.1.1.1 succeeds, your connection itself works and only DNS is misconfigured. Checking gateway reachability first and DNS resolution second isolates almost any outage in seconds.",
        takeaways: [
          "DHCP assigns IP address, subnet mask, default gateway, and DNS automatically.",
          "If pinging an IP works while pinging a hostname fails, troubleshoot DNS.",
          "127.0.0.1 (localhost) always points back to your own computer for local tests."
        ],
        commands: [
          { label: "Inspect IP, gateway, and DNS", windows: "ipconfig /all", linux: "ip addr && ip route", sona: "ip addr && nmcli dev show" },
          { label: "Test DNS lookup", windows: "nslookup github.com", linux: "dig github.com (or getent hosts github.com)", sona: "getent hosts github.com" }
        ]
      },
      {
        id: "net-2",
        title: "Testing Connectivity, Ports, and Wi-Fi Tools",
        duration: "6 min",
        body: "IT pros test networks from bottom to top: link up, local gateway ping, internet IP ping, DNS lookup, and finally TCP/UDP port connectivity. On Windows, ping, tracert, netstat -ano, and PowerShell's Test-NetConnection -Port 443 pinpoint blocked ports or listening servers. On Linux and Sona, ping, ss -tuln, curl -I, and nmcli do the exact same job.\n\nNetworkManager controls Wi-Fi and Ethernet on Sona OS. Running 'nmcli device wifi list' scans wireless networks cleanly in plain text, and 'nmcli device wifi connect \"SSID\" password \"pass\"' joins a network without needing complex graphical trays.",
        takeaways: [
          "netstat -ano (Windows) and ss -tuln (Linux/Sona) show which apps are listening on which ports.",
          "Common well-known ports: 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 445 (SMB file sharing).",
          "nmcli lets Sona users inspect and connect Wi-Fi networks completely from the keyboard."
        ],
        commands: [
          { label: "List listening TCP/UDP ports", windows: "netstat -ano", linux: "ss -tuln", sona: "ss -tuln" },
          { label: "Scan and manage Wi-Fi", windows: "netsh wlan show networks", linux: "nmcli device wifi list", sona: "nmcli device wifi list" }
        ]
      },
      {
        id: "net-3",
        title: "SSH Remote Control and Safe File Transfer",
        duration: "6 min",
        body: "Secure Shell (SSH) encrypts remote terminal connections over port 22, letting you manage another Linux, macOS, or Windows OpenSSH machine safely from your keyboard. Instead of typing passwords every time, SSH keys (created with ssh-keygen -t ed25519) pair a private key kept safely in ~/.ssh on your computer with a public key stored in ~/.ssh/authorized_keys on the target host.\n\nOnce SSH works, scp and rsync copy files over the same encrypted tunnel. Even GitHub pushes rely on either SSH keys or authenticated HTTPS tokens (via gh auth) so nobody on your Wi-Fi can intercept your credentials or code.",
        takeaways: [
          "SSH runs encrypted terminal sessions over TCP port 22.",
          "Ed25519 SSH keys authenticate securely without sending passwords.",
          "scp and rsync transfer files securely between Windows and Linux machines."
        ],
        commands: [
          { label: "Connect to a remote host", windows: "ssh user@192.168.1.50", linux: "ssh user@192.168.1.50", sona: "ssh user@192.168.1.50" },
          { label: "Generate a modern SSH key", windows: "ssh-keygen -t ed25519", linux: "ssh-keygen -t ed25519", sona: "ssh-keygen -t ed25519" }
        ]
      }
    ],
    quiz: [
      { id: "net-q1", q: "Which service translates domain names like github.com into numeric IP addresses?", choices: ["DHCP", "DNS", "SSH", "BIOS"], answer: 1, explain: "DNS (Domain Name System) resolves readable domain names to IP addresses." },
      { id: "net-q2", q: "What does it usually mean when 'ping 1.1.1.1' succeeds but 'ping github.com' fails?", choices: ["Your Ethernet cable is unplugged", "Your internet works, but DNS resolution is failing", "Your RAM is full", "Your CPU overheated"], answer: 1, explain: "Raw IP reachability proves routing works, isolating the issue to DNS lookup." },
      { id: "net-q3", q: "Which Linux/Sona command lists open listening TCP and UDP ports cleanly?", choices: ["ss -tuln", "lsblk -f", "chmod +x", "free -h"], answer: 0, explain: "ss -tuln shows TCP (-t), UDP (-u), listening (-l), and numeric ports (-n)." },
      { id: "net-q4", q: "Which TCP port does SSH use by default?", choices: ["21", "22", "80", "3389"], answer: 1, explain: "SSH defaults to TCP port 22." },
      { id: "net-q5", q: "Which command lists available Wi-Fi networks on Sona OS from the terminal?", choices: ["ipconfig /wifi", "nmcli device wifi list", "apt search wifi", "systemctl wifi"], answer: 1, explain: "NetworkManager's nmcli utility scans and manages Wi-Fi cleanly in text mode." },
      { id: "net-q6", q: "What does the loopback address 127.0.0.1 always refer to?", choices: ["Your home Wi-Fi router", "Your own local computer", "Google DNS", "The nearest cell tower"], answer: 1, explain: "127.0.0.1 (localhost) loops network traffic back to the local machine." }
    ]
  },
  {
    id: "storage-backups",
    number: 8,
    level: "advanced",
    platform: "Cross-Platform",
    title: "Storage, Drives, USBs, and Backups",
    summary: "Understand partitions, NTFS vs ext4 vs exFAT/FAT32, USB imaging, and bulletproof backups.",
    lectures: [
      {
        id: "sb-1",
        title: "Partitions, GPT, and Filesystems (NTFS, ext4, FAT32, exFAT)",
        duration: "6 min",
        body: "Before an operating system stores files on a drive, the disk needs a partition table—modern UEFI computers use GPT (GUID Partition Table)—and each partition is formatted with a filesystem. Windows boots from NTFS, which supports Windows permissions and files larger than 4 GB. Linux and Sona normally use ext4 (or Btrfs), supporting POSIX permissions and fast journaling recovery.\n\nFor USB flash drives shared between Windows, Linux, and Android, FAT32 works everywhere (including UEFI boot drives) but caps single files at 4 GB, whereas exFAT works on modern Windows, Linux, and Android without the 4 GB file cap. Never confuse writing a raw ISO image with copying files onto a filesystem!",
        takeaways: [
          "GPT is the standard partition layout for UEFI systems; NTFS is Windows native and ext4 is common on Linux.",
          "FAT32 has a 4 GB max file size limit; exFAT handles large files across Windows, Linux, and Android.",
          "Always verify the target device path before formatting or writing an image so you never wipe the wrong disk."
        ],
        commands: [
          { label: "Inspect disks and partitions safely", windows: "Get-Disk | Format-Table", linux: "lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT", sona: "lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT" }
        ]
      },
      {
        id: "sb-2",
        title: "Creating Bootable USB Drives Safely and Verifying Checksums",
        duration: "6 min",
        body: "Writing an operating system ISO (like Windows 11 or Sona OS) onto a USB flash drive overwrites the drive's partition table at the block level. Before writing, always check lsblk carefully to confirm which device is the USB stick (such as /dev/sda) versus your internal NVMe SSD (/dev/nvme0n1), and unmount any mounted USB partitions first.\n\nAlways verify a downloaded ISO using its SHA-256 hash—using sha256sum on Linux or Get-FileHash on Windows PowerShell—and flush writes with sync before unplugging. Verification ensures your installer won't fail mid-install due to a half-downloaded file or bad USB block.",
        takeaways: [
          "Check lsblk and unmount partitions before writing a raw ISO to a USB drive.",
          "Verify downloads with sha256sum (Linux) or Get-FileHash (Windows PowerShell).",
          "Run sync and safely eject/unmount before pulling a USB drive out."
        ],
        commands: [
          { label: "Verify a file's SHA-256 checksum", windows: "Get-FileHash file.iso -Algorithm SHA256", linux: "sha256sum file.iso", sona: "sha256sum file.iso" },
          { label: "Safely unmount a USB drive", windows: "Eject via Tray or mountvol", linux: "sudo umount /dev/sdX1 && sync", sona: "udisksctl unmount -b /dev/sdX1 && sync" }
        ]
      },
      {
        id: "sb-3",
        title: "The 3-2-1 Backup Rule, Git, and System Snapshots",
        duration: "6 min",
        body: "Hardware eventually fails and human mistakes happen, so IT pros follow the 3-2-1 backup rule: keep 3 copies of important data, on 2 different media types (like internal SSD plus external drive), with 1 copy stored off-site (such as cloud storage or GitHub for code).\n\nOn Windows, File History and System Restore protect documents and settings. On Sona OS, Timeshift snapshots your user data while /etc/nixos plus GitHub tracks your OS configuration and personal projects. Note a golden IT rule: RAID or dual-syncing is redundancy, not a backup—if you delete a file by mistake, syncing deletes both copies unless you keep versioned snapshots!",
        takeaways: [
          "3-2-1 rule: 3 copies, 2 media types, 1 off-site location.",
          "Git + GitHub protects source code and config history; Timeshift/rsync back up whole folders.",
          "Always test restoring a backed-up file before trusting any backup system."
        ],
        commands: [
          { label: "Sync folders preserving attributes", windows: "robocopy C:\\Src D:\\Backup /MIR", linux: "rsync -avh --progress ~/Docs /mnt/backup/", sona: "rsync -avh --progress ~/Docs /run/media/$USER/backup/" }
        ]
      }
    ],
    quiz: [
      { id: "sb-q1", q: "Which filesystem limit causes an error when copying a 5 GB ISO file onto a standard FAT32 USB drive?", choices: ["FAT32 allows at most 100 files", "FAT32 limits single files to 4 GB", "FAT32 only works on Windows 7", "FAT32 does not allow folders"], answer: 1, explain: "FAT32 cannot store any single file larger than 4 GB minus 1 byte; use exFAT or NTFS instead." },
      { id: "sb-q2", q: "Which Linux command shows drives, sizes, filesystems, and mount points safely without changing data?", choices: ["mkfs.vfat", "lsblk -f", "dd if=/dev/zero", "rm -rf"], answer: 1, explain: "lsblk -f lists block devices, partition labels, filesystems, and mount points." },
      { id: "sb-q3", q: "Which PowerShell cmdlet computes a SHA-256 checksum to verify an ISO download on Windows?", choices: ["Get-FileHash file.iso -Algorithm SHA256", "Get-Process", "Check-Sum", "New-Item"], answer: 0, explain: "Get-FileHash computes cryptographic hashes such as SHA256 natively in PowerShell." },
      { id: "sb-q4", q: "In the 3-2-1 backup rule, what does the '1' stand for?", choices: ["1 password for all accounts", "1 copy stored off-site or in the cloud", "1 backup per year", "1 external cable"], answer: 1, explain: "3 copies, 2 media types, and at least 1 off-site copy protects against local fire or theft." },
      { id: "sb-q5", q: "Why should you run 'sync' and unmount before unplugging a USB drive on Linux?", choices: ["To erase the drive", "To flush cached writes cleanly so files aren't corrupted", "To speed up Wi-Fi", "To reset UEFI"], answer: 1, explain: "Linux caches disk writes in RAM; unmounting and syncing guarantees all data reaches flash storage." },
      { id: "sb-q6", q: "Which Windows built-in command mirrors folders reliably for backups?", choices: ["robocopy", "notepad", "ipconfig", "sfc"], answer: 0, explain: "robocopy (Robust File Copy) copies directory trees reliably with retries and mirroring." }
    ]
  },
  {
    id: "security",
    number: 9,
    level: "advanced",
    platform: "Cross-Platform",
    title: "Security, Accounts, Firewalls, and Privacy",
    summary: "Protect Windows and Linux systems with least privilege, Defender, firewalls, key hygiene, and encryption.",
    lectures: [
      {
        id: "sec-1",
        title: "Least Privilege, Passwords, Passkeys, and 2FA",
        duration: "6 min",
        body: "Good computer security starts with two habits: least privilege and unique authentication. Least privilege means using a normal user account day to day and elevating with UAC on Windows or sudo on Linux only when installing system updates or changing hardware settings. If a browser or downloaded script gets tricked, it cannot silently rewrite core system files.\n\nNever reuse passwords across sites. Use a password manager or hardware/authenticator two-factor authentication (2FA), and keep signing keys—like Android release keystores (.keystore) or SSH private keys (~/.ssh/id_ed25519)—strictly private (permissions 600 on Linux) and backed up safely out of Git repositories.",
        takeaways: [
          "Least privilege limits daily work to a standard account and elevates only when needed.",
          "Never commit passwords, API tokens, or release keystores to Git repositories.",
          "Enable two-factor authentication (2FA) on GitHub, email, and cloud accounts."
        ],
        commands: [
          { label: "Lock down private key permissions", windows: "icacls key /inheritance:r", linux: "chmod 600 ~/.ssh/id_ed25519", sona: "chmod 600 ~/.ssh/id_ed25519" }
        ]
      },
      {
        id: "sec-2",
        title: "Firewalls, Malware Protection, and Verifying Software",
        duration: "6 min",
        body: "A firewall inspects incoming and outgoing network traffic, blocking unexpected connection attempts from the internet or untrusted Wi-Fi networks. Windows Defender Firewall and Microsoft Defender Antivirus protect Windows out of the box—keep Real-Time Protection and SmartScreen enabled instead of disabling security to run suspicious downloads.\n\nOn Linux and Sona OS, nftables/iptables firewalls protect network ports while Nix builds packages reproducibly from pinned hashes in flake.lock. Across every OS, install software only from official sources (Windows Store/winget, verified GitHub releases, or Sona/Nix channels) and verify checksums.",
        takeaways: [
          "Keep Windows Defender Firewall and Real-Time Protection enabled on Windows.",
          "Linux uses nftables/ufw/firewalld plus cryptographic package hashes for supply-chain safety.",
          "Check URLs carefully before logging in or downloading updates to avoid phishing."
        ],
        commands: [
          { label: "Check firewall status", windows: "netsh advfirewall show allprofiles", linux: "sudo nft list ruleset (or ufw status)", sona: "sudo nft list ruleset" }
        ]
      },
      {
        id: "sec-3",
        title: "Full-Disk Encryption, Lock Screens, and Safe Disposal",
        duration: "5 min",
        body: "If a laptop is lost or stolen, passwords alone do not stop someone from pulling out the SSD and reading unencrypted files on another machine. Full-disk encryption scrambles every block on the drive so files remain unreadable without your key. Windows uses BitLocker (or Device Encryption); Linux and Sona OS use LUKS (dm-crypt) at install time.\n\nAlways store your BitLocker recovery key or LUKS passphrase somewhere safe offline, lock your screen quickly when stepping away (Windows+L on Windows), and wipe drives thoroughly before donating or selling hardware.",
        takeaways: [
          "BitLocker (Windows) and LUKS (Linux/Sona) encrypt drives against physical theft.",
          "Keep recovery keys backed up safely outside the encrypted machine.",
          "Windows+L locks a Windows desktop instantly."
        ],
        commands: [
          { label: "Check disk encryption status", windows: "manage-bde -status", linux: "lsblk -f (look for crypto_LUKS)", sona: "lsblk -f" }
        ]
      }
    ],
    quiz: [
      { id: "sec-q1", q: "What does the principle of 'least privilege' mean?", choices: ["Give every app Administrator rights", "Use standard permissions normally and elevate only for admin tasks", "Disable all user passwords", "Turn off the firewall"], answer: 1, explain: "Least privilege restricts daily processes so bugs or malware cannot modify system files easily." },
      { id: "sec-q2", q: "Which file permission on Linux restricts a private SSH key so only the owner can read or write it?", choices: ["chmod 777", "chmod 600", "chmod 444", "chmod +x"], answer: 1, explain: "600 gives read+write to the owner and zero access to group or others." },
      { id: "sec-q3", q: "What protects data on a laptop SSD if the drive is physically removed and placed in another PC?", choices: ["Desktop wallpaper", "Full-disk encryption (BitLocker or LUKS)", "Clearing browser history", "Screen saver"], answer: 1, explain: "Full-disk encryption keeps blocks unreadable without the unlock key." },
      { id: "sec-q4", q: "Which shortcut immediately locks your Windows computer when stepping away?", choices: ["Win + L", "Win + E", "Ctrl + S", "Alt + F4"], answer: 0, explain: "Windows + L locks the current Windows session." },
      { id: "sec-q5", q: "Why should Android release.keystore and password files be listed in .gitignore?", choices: ["They are too big for Wi-Fi", "Publishing signing keys lets attackers impersonate your app updates", "Git cannot store binary files", "Android requires deleting them"], answer: 1, explain: "Keeping signing keys private protects app authenticity and update integrity." },
      { id: "sec-q6", q: "Which Windows command shows the status of BitLocker drive encryption?", choices: ["manage-bde -status", "ipconfig /all", "winget list", "dir /s"], answer: 0, explain: "manage-bde -status reports encryption state and protection status on Windows drives." }
    ]
  },
  {
    id: "admin-services",
    number: 10,
    level: "itpro",
    platform: "Cross-Platform",
    title: "Processes, Services, Logs, and Performance Tuning",
    summary: "Manage background daemons with systemd and Windows Services, read system logs, and diagnose bottlenecks.",
    lectures: [
      {
        id: "as-1",
        title: "Systemd Services on Linux/Sona vs Windows Services",
        duration: "6 min",
        body: "Background system capabilities—audio servers, Bluetooth, networking, printers, and SSH—run as services (called daemons on Linux). On Windows, services.msc, Get-Service, and sc.exe start, stop, or inspect startup types (Automatic, Manual, Disabled). On Linux and Sona OS, systemd manages services cleanly with systemctl.\n\nFor example, 'systemctl status NetworkManager' shows whether networking is active and its recent log lines, while 'systemctl --user status pipewire' checks your personal audio service. Because Sona OS declaratively defines services in /etc/nixos, checking systemctl tells you immediately if a background helper like speech-dispatcher or bluetoothd failed.",
        takeaways: [
          "Windows uses Get-Service and services.msc; Linux/Sona uses systemctl.",
          "System-wide units use 'systemctl status <name>'; per-user units (like PipeWire) use 'systemctl --user'.",
          "Never disable critical system services unless you know what depends on them."
        ],
        commands: [
          { label: "Check service status", windows: "Get-Service <name>", linux: "systemctl status <name>", sona: "systemctl status <name>" },
          { label: "List failed services", windows: "Get-Service | Where Status -eq Stopped", linux: "systemctl --failed", sona: "systemctl --failed" }
        ]
      },
      {
        id: "as-2",
        title: "Reading Event Viewer, journalctl, and Kernel Messages",
        duration: "6 min",
        body: "When a program crashes, a USB device fails to initialize, or a system reboots unexpectedly, logs tell the exact story. On Windows, Event Viewer (eventvwr.msc) and PowerShell's Get-WinEvent separate logs into System, Application, and Security events—filtering for Error and Critical levels finds failures fast.\n\nOn Linux and Sona, systemd collects everything into one fast queryable journal: 'journalctl -b 0 -p err' prints errors from the current boot, 'journalctl -b -1 -n 50' shows the last 50 lines before the previous reboot or crash, and 'journalctl -k' (or dmesg) shows kernel hardware events like USB and audio detection.",
        takeaways: [
          "Windows Event Viewer / Get-WinEvent logs System and Application errors.",
          "journalctl -b 0 -p err shows current boot errors; journalctl -b -1 inspects the previous boot.",
          "dmesg / journalctl -k reveals kernel driver, USB, and storage messages immediately."
        ],
        commands: [
          { label: "Check recent system errors", windows: "Get-WinEvent -LogName System -MaxEvents 20", linux: "journalctl -b 0 -p err --no-pager", sona: "journalctl -b 0 -p err --no-pager" },
          { label: "Inspect previous boot tail", windows: "Get-WinEvent -FilterHashtable @{LogName='System'; Level=1,2}", linux: "journalctl -b -1 -n 50 --no-pager", sona: "journalctl -b -1 -n 50 --no-pager" }
        ]
      },
      {
        id: "as-3",
        title: "Spotting CPU, RAM, Disk I/O, and Startup Bottlenecks",
        duration: "6 min",
        body: "When a computer feels sluggish, diagnose which of the four resources is saturated: CPU, RAM/swap, disk I/O, or network. On Windows, Task Manager (Control+Shift+Esc) and Resource Monitor (resmon) highlight heavy background updaters, startup apps, or 100% disk activity. Disabling unnecessary startup entries speeds up boot dramatically.\n\nOn Linux and Sona, 'ps aux --sort=-%cpu | head' and 'ps aux --sort=-%mem | head' immediately tell your screen reader which processes use the most CPU or memory, while 'systemd-analyze blame' reveals which services take longest during boot.",
        takeaways: [
          "Always measure CPU, RAM, and disk bottlenecks instead of guessing.",
          "Control+Shift+Esc opens Windows Task Manager directly; ps/top/htop inspect Linux processes.",
          "systemd-analyze blame measures boot-time service delays on Linux and Sona."
        ],
        commands: [
          { label: "Show top memory-using processes", windows: "Get-Process | Sort WorkingSet -Desc | Select -First 10", linux: "ps aux --sort=-%mem | head -n 10", sona: "ps aux --sort=-%mem | head -n 10" }
        ]
      }
    ],
    quiz: [
      { id: "as-q1", q: "Which Linux/Sona command shows only Error-level and higher logs from the current boot?", choices: ["journalctl -b 0 -p err", "ls -la /var/log", "ps aux -err", "cat /etc/passwd"], answer: 0, explain: "-b 0 selects the current boot and -p err filters for error and critical priorities." },
      { id: "as-q2", q: "What flag tells systemctl to inspect personal user services like PipeWire or PulseAudio?", choices: ["--root", "--user", "--fast", "--all-users"], answer: 1, explain: "systemctl --user talks to your user systemd manager instead of PID 1." },
      { id: "as-q3", q: "Which keyboard shortcut opens Windows Task Manager directly?", choices: ["Ctrl + Shift + Esc", "Win + I", "Alt + Space", "Ctrl + Alt + N"], answer: 0, explain: "Control + Shift + Escape launches Task Manager immediately." },
      { id: "as-q4", q: "What does 'journalctl -b -1' inspect on Linux and Sona?", choices: ["Next week's schedule", "Logs from the previous boot before the last restart", "Windows Event Viewer", "Browser bookmarks"], answer: 1, explain: "-b -1 selects the boot immediately preceding the current boot." },
      { id: "as-q5", q: "Which PowerShell cmdlet lists Windows background services and their Running/Stopped state?", choices: ["Get-Service", "Get-ChildItem", "Test-Path", "Out-Null"], answer: 0, explain: "Get-Service queries Windows services cleanly from PowerShell." },
      { id: "as-q6", q: "Which command shows which systemd units took the longest time during boot?", choices: ["systemd-analyze blame", "free -h", "df -h", "uname -a"], answer: 0, explain: "systemd-analyze blame lists services sorted by initialization time." }
    ]
  },
  {
    id: "virtualization-adb",
    number: 11,
    level: "itpro",
    platform: "Cross-Platform",
    title: "Virtualization, Waydroid, Android ADB & Automation",
    summary: "Run VMs safely, understand KVM vs VMware conflicts, manage Android devices with ADB, and automate tasks.",
    lectures: [
      {
        id: "va-1",
        title: "Hypervisors, VT-x, and Running Windows VMs on Linux",
        duration: "6 min",
        body: "Virtualization lets one physical host run full guest operating systems—such as running Windows 11 inside Sona Linux using VMware Workstation or QEMU/KVM. Hardware virtualization (Intel VT-x or AMD-V) must be enabled in UEFI firmware so guest VMs run near native speed. Allocate sensible resources: leaving enough host RAM (for example, 4 GB RAM and 4 cores for a VM on a 16 GB host) keeps both host and guest responsive.\n\nAn important Linux kernel detail for IT admins: modern kernels load kvm_intel with hardware VT-x claiming enabled early, and Intel Panther Lake CPUs also enable newer kernel features like FRED and IBT. Using kernel boot options like kvm.enable_virt_at_load=0, ibt=off, and clearcpuid=fred prevents VMware's vmmon module from clashing with the host kernel!",
        takeaways: [
          "Enable VT-x / AMD-V in UEFI so hypervisors can accelerate guest virtual machines.",
          "Leave plenty of host RAM and CPU cores free so neither host nor VM starves.",
          "On modern Linux kernels, VMware Workstation needs kvm_intel yielding (enable_virt_at_load=0) or KVM-native QEMU."
        ],
        commands: [
          { label: "Check CPU virtualization flags", windows: "systeminfo | findstr Hyper-V", linux: "lscpu | grep -i virtualization", sona: "lscpu | grep -i virtualization" },
          { label: "Check running VMware VMs", windows: "vmrun list", linux: "vmrun -T ws list", sona: "vmrun -T ws list" }
        ]
      },
      {
        id: "va-2",
        title: "Android ADB & Waydroid Integration on Sona and Windows",
        duration: "6 min",
        body: "Android Debug Bridge (adb) connects your computer directly to an Android phone over USB or Wi-Fi (or to Sona's built-in Waydroid Android container). With USB Debugging turned on in Developer Options on your phone, 'adb devices' verifies the connection, 'adb install -r App.apk' updates an app cleanly while preserving user data and settings, and 'adb shell dumpsys package <id>' checks installed version names and codes.\n\nRemember Android's golden signing rule: Android only upgrades an app in place with 'adb install -r' if the new APK uses the exact same cryptographic signing key and an equal or higher versionCode. If two builders used different keys, you will see INSTALL_FAILED_UPDATE_INCOMPATIBLE.",
        takeaways: [
          "adb devices verifies USB debugging status ('device' vs 'unauthorized').",
          "adb install -r updates an app while keeping data, provided the signing key matches.",
          "Waydroid lets Sona run Android apps locally inside Linux without a separate phone."
        ],
        commands: [
          { label: "Check attached Android phones", windows: "adb devices -l", linux: "adb devices -l", sona: "adb devices -l" },
          { label: "Update an APK keeping app data", windows: "adb install -r App.apk", linux: "adb install -r App.apk", sona: "adb install -r App.apk" }
        ]
      },
      {
        id: "va-3",
        title: "Git, GitHub CLI, and Cross-Platform Build Automation",
        duration: "6 min",
        body: "IT professionals automate repetitive tasks with scripts and track every project change with Git. Basic Git workflow uses four commands: git status (see modified files), git add -A (stage changes), git commit -m \"message\" (save a snapshot), and git push (publish to GitHub). With GitHub CLI (gh), you can inspect pull requests, sync mirrors, and upload Windows, Linux, and Android releases right from the terminal.\n\nNotice how cleanly a single shared core codebase can target Linux (GTK/GJS), Android (WebView + TalkBack), and Windows (Electron + NVDA)—letting you test once in Node/Python and ship consistent updates everywhere.",
        takeaways: [
          "git status, git add, git commit, and git push keep source history safe and synced.",
          "gh release create uploads packaged Windows, Linux, and Android builds straight from CLI.",
          "Always run automated tests and build checks before committing or publishing releases."
        ],
        commands: [
          { label: "Check repo status and push", windows: "git status && git push origin main", linux: "git status && git push origin main", sona: "git status && git push origin main" }
        ]
      }
    ],
    quiz: [
      { id: "va-q1", q: "What does 'adb install -r App.apk' do on a connected Android phone?", choices: ["Replaces the app while preserving existing user data", "Wipes the whole phone", "Unlocks the bootloader", "Turns off TalkBack"], answer: 0, explain: "The -r flag reinstalls/upgrades an existing app while keeping its saved data." },
      { id: "va-q2", q: "What causes ADB to fail with INSTALL_FAILED_UPDATE_INCOMPATIBLE?", choices: ["USB cable is unplugged", "The new APK was signed with a different release keystore than the installed app", "Battery is below 50%", "Wi-Fi is off"], answer: 1, explain: "Android requires matching signing certificates for in-place upgrades." },
      { id: "va-q3", q: "What does 'adb devices' show when USB Debugging has not yet been tapped 'Allow' on the phone?", choices: ["device", "unauthorized", "ready", "recovery"], answer: 1, explain: "ADB prints 'unauthorized' until the user approves the RSA fingerprint prompt on the Android screen." },
      { id: "va-q4", q: "Why can loading kvm_intel with enable_virt_at_load=Y conflict with VMware Workstation on modern Linux?", choices: ["KVM already claims hardware VT-x root mode, clashing with vmmon", "It disables Ethernet", "It deletes the ISO file", "It changes the screen resolution"], answer: 0, explain: "Both KVM and VMware vmmon want exclusive control over CPU virtualization extensions." },
      { id: "va-q5", q: "Which command shows your uncommitted file changes in a Git repository?", choices: ["git push", "git status", "git tag", "git clone"], answer: 1, explain: "git status lists staged, modified, and untracked files." },
      { id: "va-q6", q: "Which command lists currently running VMware Workstation virtual machines?", choices: ["vmrun -T ws list", "systemctl list-vms", "adb list-vm", "winget vm"], answer: 0, explain: "vmrun -T ws list queries Workstation for active powered-on VMs." }
    ]
  },
  {
    id: "it-troubleshooting",
    number: 12,
    level: "itpro",
    platform: "Cross-Platform",
    title: "Real-World IT Troubleshooting & Accessible Support",
    summary: "Apply a systematic 6-step IT troubleshooting method for audio, speech, display, boot, and network issues.",
    lectures: [
      {
        id: "itt-1",
        title: "The 6-Step IT Troubleshooting Methodology",
        duration: "6 min",
        body: "Great IT technicians never guess blindly—they follow six disciplined steps: (1) Identify the problem and recent changes; (2) Establish a theory of probable cause (check the simplest layer first, like power, cables, or mute state); (3) Test the theory to confirm root cause; (4) Establish a plan of action and back up before risky edits; (5) Verify full system functionality after fixing; and (6) Document what happened and why.\n\nChecking logs before changing settings saves hours. Whether an app crashed due to a missing dependency, a permissions mismatch, or a conflicting background service, reading the exact error line turns mystery bugs into repeatable fixes.",
        takeaways: [
          "Follow the 6 steps: Identify, Theorize, Test, Plan/Apply, Verify, and Document.",
          "Always test the simplest physical or configuration layer first (power, cable, volume, PATH).",
          "Save backups or verify rollbacks before modifying critical boot or OS files."
        ],
        commands: [
          { label: "Check disk, memory, and errors fast", windows: "chkdsk C: /scan && sfc /scannow", linux: "df -h && free -h && journalctl -b 0 -p err -n 20", sona: "df -h && free -h && journalctl -b 0 -p err -n 20" }
        ]
      },
      {
        id: "itt-2",
        title: "Fixing Audio, Speech Synthesis, and Screen Reader Issues",
        duration: "6 min",
        body: "For blind users and multimedia setups, losing speech or audio feels urgent—knowing the audio chain fixes it fast. On Windows, sound goes from the app -> Windows Audio service (Audiosrv) -> default playback device; check Windows+Ctrl+V or mmsys.cpl and restart Audiosrv if audio vanishes.\n\nOn Linux and Sona OS, apps send audio through PipeWire (pipewire, pipewire-pulse, wireplumber), while Linda sends speech through Speech Dispatcher (speech-dispatcher) using RHVoice, OpenEVV, or eSpeak NG. Checking 'wpctl status' verifies which speakers or headphones are active and unmuted, while 'spd-say \"test\"' tests Speech Dispatcher directly!",
        takeaways: [
          "On Sona/Linux, PipeWire handles audio routing (check with wpctl status) and Speech Dispatcher handles TTS.",
          "Test speech directly with 'spd-say \"hello\"' or 'espeak-ng \"hello\"' to isolate app vs system speech.",
          "Never run audio-blocking commands or restart PipeWire mid-session without checking active devices."
        ],
        commands: [
          { label: "Inspect audio sinks and volume", windows: "mmsys.cpl (Sound settings)", linux: "wpctl status (or pactl info)", sona: "wpctl status" },
          { label: "Test Speech Dispatcher directly", windows: "Narrator / NVDA Speech Viewer", linux: "spd-say \"audio check\"", sona: "spd-say \"audio check\"" }
        ]
      },
      {
        id: "itt-3",
        title: "Dual-Accessible Design & Recovery Planning",
        duration: "6 min",
        body: "Supporting both blind and sighted users side by side means designing systems and software that expose clear structure everywhere: semantic buttons and labels for TalkBack, Linda, and NVDA; clean visual contrast, readable typography, and color-blind-safe badges for sighted users; and helpful audio cues that reinforce success without interrupting speech.\n\nWhen recovering from a broken boot on Windows, Startup Repair and Safe Mode recover drivers. On Sona OS, selecting an earlier generation in the systemd-boot menu brings your entire working desktop and Linda speech back in seconds—and running 'nixos-rebuild boot' lets you test major changes safely before switching live.",
        takeaways: [
          "Accessible design benefits everyone: clear labels, keyboard shortcuts, high contrast, and plain-text tools.",
          "Sona OS boot generations offer instant recovery without reinstalling the entire OS.",
          "Always verify functionality with both screen reader navigation and visual inspection before closing a ticket."
        ],
        commands: [
          { label: "List Sona system generations", windows: "bcdedit /enum", linux: "nixos-rebuild list-generations", sona: "nixos-rebuild list-generations" }
        ]
      }
    ],
    quiz: [
      { id: "itt-q1", q: "In the 6-step IT troubleshooting process, what should you do right after applying a fix?", choices: ["Walk away immediately", "Verify full system functionality and then document the solution", "Format the hard drive", "Delete all logs"], answer: 1, explain: "Verification confirms the problem is truly resolved and prevents regressions." },
      { id: "itt-q2", q: "Which Linux/Sona command lists PipeWire audio devices, sinks, and volume levels in plain text?", choices: ["wpctl status", "lsblk", "ip addr", "chmod +x"], answer: 0, explain: "wpctl status shows PipeWire/WirePlumber audio sources, sinks, and mute/volume states." },
      { id: "itt-q3", q: "Which command sends a quick test phrase through Speech Dispatcher on Linux and Sona?", choices: ["spd-say \"hello\"", "ping speech", "winget say", "tail speech"], answer: 0, explain: "spd-say tests Speech Dispatcher synthesis directly from the command line." },
      { id: "itt-q4", q: "If a new Sona system rebuild causes trouble on reboot, how do you return to a working system fast?", choices: ["Buy a new SSD", "Pick the previous working NixOS generation in the boot menu", "Delete /etc/nixos", "Run format C:"], answer: 1, explain: "systemd-boot keeps prior NixOS generations selectable at startup." },
      { id: "itt-q5", q: "Why should you test the simplest layer first (cables, mute switch, Wi-Fi toggle) in IT support?", choices: ["Because hardware switches and cables cause many failures and take seconds to verify", "Because logs never work", "To make the repair take longer", "Only sighted users check cables"], answer: 0, explain: "Verifying physical and basic states first avoids unnecessary invasive changes." },
      { id: "itt-q6", q: "What makes an educational app work well for both blind and sighted users?", choices: ["Only images with no text", "Keyboard shortcuts, semantic screen-reader labels, high contrast, large text, and clear audio cues", "Turning off sound completely", "Hiding buttons off-screen"], answer: 1, explain: "Semantic labels, keyboard support, scalable visual themes, and helpful audio serve both groups cleanly." }
    ]
  }
);

var IT_QUESTIONS = [
  // Topic 1: Hardware & UEFI (6)
  { id: "it-hw-1", topic: "Hardware & UEFI", difficulty: "Basic", q: "Which type of storage connects directly over PCIe lanes and is significantly faster than legacy spinning hard drives?", choices: ["NVMe M.2 SSD", "1.44 MB Floppy", "CD-ROM", "PS/2 Drive"], answer: 0, explain: "NVMe SSDs connect over PCIe for multi-gigabyte-per-second throughput." },
  { id: "it-hw-2", topic: "Hardware & UEFI", difficulty: "Basic", q: "What happens during POST right after powering on a PC?", choices: ["Windows Update installs drivers", "UEFI firmware checks core hardware like RAM, CPU, and video before booting", "Git pushes commits", "TalkBack starts"], answer: 1, explain: "POST (Power-On Self Test) verifies essential hardware before loading the bootloader." },
  { id: "it-hw-3", topic: "Hardware & UEFI", difficulty: "Intermediate", q: "Which UEFI feature must be enabled to run hardware-accelerated 64-bit VMs in VMware or KVM on Intel CPUs?", choices: ["Intel VT-x", "Bluetooth LE", "Caps Lock", "HDMI ARC"], answer: 0, explain: "Intel VT-x (or AMD-V on AMD CPUs) provides hardware virtualization extensions." },
  { id: "it-hw-4", topic: "Hardware & UEFI", difficulty: "Intermediate", q: "Which partition table standard supports drives larger than 2 TB and is required for standard UEFI booting?", choices: ["MBR", "GPT", "FAT12", "ISO9660"], answer: 1, explain: "GPT (GUID Partition Table) replaces legacy MBR for UEFI systems and drives over 2 TB." },
  { id: "it-hw-5", topic: "Hardware & UEFI", difficulty: "Advanced", q: "Which filesystem must the EFI System Partition (ESP) use so UEFI firmware can read bootloaders across OSes?", choices: ["NTFS", "FAT32 (vfat)", "ext4", "swap"], answer: 1, explain: "UEFI specifications mandate FAT32 support for the EFI System Partition." },
  { id: "it-hw-6", topic: "Hardware & UEFI", difficulty: "IT Pro", q: "A desktop turns on with fans spinning, no display, and repeated short beeps. Which hardware is most important to reseat first?", choices: ["USB mouse", "RAM modules (and GPU power if discrete)", "Ethernet cable", "DVD drive"], answer: 1, explain: "POST beep codes with no video commonly indicate unseated or faulty RAM or GPU." },

  // Topic 2: Windows IT Support (6)
  { id: "it-win-1", topic: "Windows IT Support", difficulty: "Basic", q: "Which built-in Windows tool shows startup apps, CPU, RAM, disk, and GPU usage in real time?", choices: ["Notepad", "Task Manager (Ctrl+Shift+Esc)", "Paint", "WordPad"], answer: 1, explain: "Task Manager monitors live processes, resource usage, and startup impact." },
  { id: "it-win-2", topic: "Windows IT Support", difficulty: "Intermediate", q: "Which command refreshes a Windows computer's DHCP IP lease after a router change?", choices: ["ipconfig /release && ipconfig /renew", "sfc /scannow", "winget list", "dir /s"], answer: 0, explain: "ipconfig /release drops the old lease and /renew requests a fresh DHCP lease." },
  { id: "it-win-3", topic: "Windows IT Support", difficulty: "Intermediate", q: "What is the correct order for repairing corrupted Windows OS system files online?", choices: ["Format C: then install Notepad", "DISM /Online /Cleanup-Image /RestoreHealth, then sfc /scannow", "Delete System32 then reboot", "ipconfig /flushdns only"], answer: 1, explain: "Repairing the component store with DISM first ensures sfc /scannow has valid files to restore." },
  { id: "it-win-4", topic: "Windows IT Support", difficulty: "Advanced", q: "A user runs 'adb' in PowerShell and gets 'not recognized as the name of a cmdlet'. What setting is usually missing?", choices: ["Screen brightness", "The folder containing adb.exe in the PATH environment variable", "Windows Defender Firewall", "Dark Mode"], answer: 1, explain: "Commands without a full path require their parent directory to be listed in PATH." },
  { id: "it-win-5", topic: "Windows IT Support", difficulty: "Advanced", q: "How does Windows 11 Setup allow installation inside a VM without a hardware TPM chip during lab testing?", choices: ["Disable keyboard", "Setting LabConfig\\BypassTPMCheck=1 in Windows PE via autounattend or regedit", "Deleting C:\\Windows", "Turning off audio"], answer: 1, explain: "Windows Setup checks HKLM\\SYSTEM\\Setup\\LabConfig\\BypassTPMCheck during windowsPE." },
  { id: "it-win-6", topic: "Windows IT Support", difficulty: "IT Pro", q: "Which Windows tool diagnoses driver warnings (yellow triangles) and lets you roll back a bad driver?", choices: ["Device Manager (devmgmt.msc)", "Calculator", "Snipping Tool", "Clock"], answer: 0, explain: "Device Manager displays hardware status, driver versions, and rollback controls." },

  // Topic 3: Linux & Sona Admin (6)
  { id: "it-lin-1", topic: "Linux & Sona Admin", difficulty: "Basic", q: "Which symbol represents the very top root directory of a Linux and Sona filesystem?", choices: ["C:\\", "/", "~", ".."], answer: 1, explain: "All directories and mounted drives on Linux branch from /." },
  { id: "it-lin-2", topic: "Linux & Sona Admin", difficulty: "Intermediate", q: "On Sona OS, which file controls your system packages, boot options, and kernelParams declaratively?", choices: ["/etc/nixos/configuration.nix", "C:\\boot.ini", "~/.bashrc", "/tmp/settings.txt"], answer: 0, explain: "/etc/nixos/configuration.nix (with flake.nix) defines your Sona system configuration." },
  { id: "it-lin-3", topic: "Linux & Sona Admin", difficulty: "Intermediate", q: "What is the difference between 'nixos-rebuild boot' and 'nixos-rebuild switch'?", choices: ["boot only prepares the next boot menu entry without touching live services; switch activates now", "boot deletes NixOS", "switch turns off the PC immediately", "They are identical"], answer: 0, explain: "Using 'boot' prepares a safe new boot entry without restarting running desktop sessions." },
  { id: "it-lin-4", topic: "Linux & Sona Admin", difficulty: "Advanced", q: "Which command shows the last 40 lines of the kernel ring buffer or hardware driver logs?", choices: ["dmesg | tail -n 40", "free -h", "pwd", "mkdir -p log"], answer: 0, explain: "dmesg (or journalctl -k) prints kernel hardware and driver messages." },
  { id: "it-lin-5", topic: "Linux & Sona Admin", difficulty: "Advanced", q: "Why should you test-build 'carol-programs.nix' with 'nix-build --no-out-link' BEFORE removing an active profile?", choices: ["So existing working apps stay untouched if a package fails to build", "Because nix-build deletes /home", "To disable PipeWire", "It is required to format USBs"], answer: 0, explain: "Building first verifies compilation cleanly before modifying your active Nix profile." },
  { id: "it-lin-6", topic: "Linux & Sona Admin", difficulty: "IT Pro", q: "Which command verifies every Nix store path signature and contents against corruption?", choices: ["nix-store --verify --check-contents", "rm -rf /nix/store", "chmod 777 /nix", "ping nixos.org"], answer: 0, explain: "nix-store --verify --check-contents checks checksums of Nix store paths." },

  // Topic 4: Networking & Protocols (6)
  { id: "it-net-1", topic: "Networking & Protocols", difficulty: "Basic", q: "Which protocol secures HTTPS web traffic on TCP port 443?", choices: ["TLS encryption", "Telnet", "FTP", "TFTP"], answer: 0, explain: "HTTPS wraps HTTP traffic inside TLS encryption on port 443." },
  { id: "it-net-2", topic: "Networking & Protocols", difficulty: "Intermediate", q: "What IP address range is reserved for private home and office networks (RFC 1918)?", choices: ["192.168.0.0/16 and 10.0.0.0/8", "8.8.8.0/24", "1.1.1.0/24", "256.1.1.1"], answer: 0, explain: "10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 are private non-routable ranges." },
  { id: "it-net-3", topic: "Networking & Protocols", difficulty: "Intermediate", q: "Which command traces each router hop packets take between your PC and a destination server?", choices: ["tracert (Windows) / traceroute or tracepath (Linux)", "ipconfig /flushdns", "arp -d", "chmod +t"], answer: 0, explain: "tracert and traceroute/tracepath show intermediate router hops and latency." },
  { id: "it-net-4", topic: "Networking & Protocols", difficulty: "Advanced", q: "When troubleshooting why a local web server on port 8080 isn't reachable from another PC on LAN, what two checks come first?", choices: ["Check if it binds 0.0.0.0 vs 127.0.0.1 and check host firewall rules", "Reinstall Windows", "Replace the CPU", "Clear browser cache only"], answer: 0, explain: "A server bound only to 127.0.0.1 or blocked by firewall rejects LAN connections." },
  { id: "it-net-5", topic: "Networking & Protocols", difficulty: "Advanced", q: "Which Windows command clears stale cached DNS answers when a site moves to a new IP?", choices: ["ipconfig /flushdns", "sfc /scannow", "net user", "diskpart"], answer: 0, explain: "ipconfig /flushdns empties the local Windows DNS resolver cache." },
  { id: "it-net-6", topic: "Networking & Protocols", difficulty: "IT Pro", q: "Which protocol allows Windows file sharing and network printers on TCP port 445?", choices: ["SMB (Server Message Block)", "SSH", "SMTP", "NTP"], answer: 0, explain: "SMB uses TCP port 445 for Windows shared folders and printers." },

  // Topic 5: Security, Backups & Help Desk (6)
  { id: "it-sec-1", topic: "Security, Backups & Help Desk", difficulty: "Basic", q: "Which attack tricks users into entering passwords on a fake lookalike website?", choices: ["Phishing", "Defragmentation", "Compression", "Partitioning"], answer: 0, explain: "Phishing uses deceptive emails or lookalike sites to steal credentials." },
  { id: "it-sec-2", topic: "Security, Backups & Help Desk", difficulty: "Intermediate", q: "Why is cloud folder sync (one-way or live mirror) NOT a complete substitute for versioned backups?", choices: ["Cloud sync immediately mirrors accidental deletions or ransomware encryption", "Cloud sync uses too much RAM", "Cloud sync only works on Ethernet", "Sync changes font size"], answer: 0, explain: "Without versioned snapshots, deleting or encrypting a file spreads to the synced copy." },
  { id: "it-sec-3", topic: "Security, Backups & Help Desk", difficulty: "Intermediate", q: "Why should a technician check checksums (SHA-256) after downloading or writing a system installer?", choices: ["To confirm the file was not corrupted in transit or tampered with", "To double download speed", "To change screen colors", "To remove UEFI"], answer: 0, explain: "Matching SHA-256 hashes guarantees bit-for-bit file integrity." },
  { id: "it-sec-4", topic: "Security, Backups & Help Desk", difficulty: "Advanced", q: "On Linux, a user reports 'Permission denied' when running ./backup.sh they just created. What is the first check?", choices: ["Run ls -l backup.sh and add execute bit with chmod +x backup.sh", "Reinstall Linux", "Run ipconfig", "Delete the file"], answer: 0, explain: "Newly created text scripts lack the execute (+x) permission until chmod +x is run." },
  { id: "it-sec-5", topic: "Security, Backups & Help Desk", difficulty: "Advanced", q: "Which principle explains why you inspect an error log from the previous boot (journalctl -b -1) after a sudden reboot?", choices: ["Establishing root cause from evidence before guessing fixes", "Disabling backups", "Ignoring user reports", "Overclocking RAM"], answer: 0, explain: "Checking prior boot logs reveals kernel panics, driver errors, or power events." },
  { id: "it-sec-6", topic: "Security, Backups & Help Desk", difficulty: "IT Pro", q: "A blind user on Sona reports that desktop apps open silently with no speech. Which two services should you verify first?", choices: ["Speech Dispatcher / Linda and PipeWire user audio (wpctl status)", "Only Bluetooth", "Only GPU fan speed", "Only Windows Update"], answer: 0, explain: "Speech requires both the screen reader / speech-dispatcher pipeline and active PipeWire audio output." }
];

var TRANSLATOR_ITEMS = [
  { id: "tr-1", category: "Files & Paths", task: "Open File Manager", windows: "Win + E (File Explorer)", linux: "Files / Thunar / Dolphin", sona: "Sona Menu -> Files (Thunar)", tip: "In both File Explorer and Thunar, Ctrl+L focuses the path bar." },
  { id: "tr-2", category: "Files & Paths", task: "Home Folder Location", windows: "C:\\Users\\<name> (%USERPROFILE%)", linux: "/home/<name> (~)", sona: "/home/<name> (~)", tip: "Use ~ in Bash and $env:USERPROFILE in PowerShell." },
  { id: "tr-3", category: "Files & Paths", task: "List All Files Including Hidden", windows: "dir /a (CMD) | ls -Force (PS)", linux: "ls -la", sona: "ls -la", tip: "Linux hidden files begin with a dot (.)." },
  { id: "tr-4", category: "Files & Paths", task: "Show Current Working Directory", windows: "cd (CMD) | pwd (PS)", linux: "pwd", sona: "pwd", tip: "pwd stands for Print Working Directory." },
  { id: "tr-5", category: "Files & Paths", task: "Search Inside Text Files", windows: "findstr /s /i \"word\" *", linux: "grep -rn \"word\" .", sona: "grep -rn \"word\" .", tip: "Add -i in grep to ignore uppercase vs lowercase." },
  { id: "tr-6", category: "Files & Paths", task: "Find Files by Name", windows: "dir /s /b *.apk", linux: "find . -name \"*.apk\"", sona: "find . -name \"*.apk\"", tip: "Quote wildcard patterns like \"*.apk\" in Bash." },
  { id: "tr-7", category: "Files & Paths", task: "Copy or Mirror Folders Safely", windows: "robocopy src dst /E", linux: "rsync -avh src/ dst/", sona: "rsync -avh src/ dst/", tip: "rsync resumes cleanly and copies only changed bytes." },
  { id: "tr-8", category: "System & Settings", task: "System Settings Panel", windows: "Win + I (Settings)", linux: "Desktop Settings", sona: "Sona Manager (or /etc/nixos)", tip: "Sona Manager configures apps, voices, printers, and hardware tools accessibly." },
  { id: "tr-9", category: "System & Settings", task: "Open Terminal Window", windows: "Win + X -> Terminal", linux: "Ctrl + Alt + T", sona: "Sona Menu -> Terminal", tip: "Inside terminal, Ctrl+Shift+C copies and Ctrl+Shift+V pastes." },
  { id: "tr-10", category: "System & Settings", task: "Run With Admin Privileges", windows: "Run as Administrator (UAC)", linux: "sudo <command>", sona: "sudo <command>", tip: "Never stay logged in as root; elevate only single commands with sudo." },
  { id: "tr-11", category: "System & Settings", task: "Install or Update Apps", windows: "winget install / upgrade --all", linux: "sudo apt install / dnf install", sona: "nix profile add / Sona Manager", tip: "Sona keeps personal profiles in nix profile list and system packages in /etc/nixos." },
  { id: "tr-12", category: "System & Settings", task: "Full System Update", windows: "Settings -> Windows Update", linux: "sudo apt update && sudo apt upgrade", sona: "sona update (or nixos-rebuild switch)", tip: "Sona creates a new boot generation on every system rebuild." },
  { id: "tr-13", category: "Accessibility", task: "Built-in Screen Reader", windows: "Narrator (Ctrl+Win+Enter) / NVDA", linux: "Orca (Alt+Super+S)", sona: "Linda (auto-starts on desktop)", tip: "Sona uses Speech Dispatcher with RHVoice, OpenEVV, or eSpeak NG." },
  { id: "tr-14", category: "Accessibility", task: "Test Speech Engine Quickly", windows: "NVDA Speech Viewer / Narrator", linux: "spd-say \"hello\"", sona: "spd-say \"hello\"", tip: "espeak-ng \"hello\" works even if Speech Dispatcher is stopped." },
  { id: "tr-15", category: "Accessibility", task: "Close Active Window", windows: "Alt + F4", linux: "Alt + F4", sona: "Alt + F4", tip: "Works consistently across Windows, Linux, and Sona." },
  { id: "tr-16", category: "Processes & Logs", task: "View Running Processes", windows: "Ctrl+Shift+Esc / tasklist", linux: "ps aux / htop", sona: "ps aux / htop", tip: "Use ps aux --sort=-%mem | head to find top RAM consumers." },
  { id: "tr-17", category: "Processes & Logs", task: "Force Stop a Frozen App", windows: "taskkill /IM app.exe /F", linux: "pkill -f appname", sona: "pkill -f appname", tip: "Always try normal quit or SIGTERM before kill -9." },
  { id: "tr-18", category: "Processes & Logs", task: "Manage Background Services", windows: "services.msc / Get-Service", linux: "systemctl status <service>", sona: "systemctl status <service>", tip: "Add --user for user audio services like pipewire." },
  { id: "tr-19", category: "Processes & Logs", task: "Inspect System Error Logs", windows: "Event Viewer (eventvwr.msc)", linux: "journalctl -b 0 -p err", sona: "journalctl -b 0 -p err", tip: "Use -b -1 to inspect logs from before the last reboot." },
  { id: "tr-20", category: "Networking", task: "View IP Address & Routes", windows: "ipconfig /all", linux: "ip addr && ip route", sona: "ip addr && ip route", tip: "Short form 'ip a' prints all interfaces quickly." },
  { id: "tr-21", category: "Networking", task: "Check Wi-Fi Networks", windows: "netsh wlan show networks", linux: "nmcli device wifi list", sona: "nmcli device wifi list", tip: "Connect via nmcli device wifi connect \"SSID\" password \"PW\"." },
  { id: "tr-22", category: "Networking", task: "List Listening Network Ports", windows: "netstat -ano", linux: "ss -tuln", sona: "ss -tuln", tip: "ss -tulnp with sudo also reveals which program owns each port." },
  { id: "tr-23", category: "Networking", task: "Check DNS Resolution", windows: "nslookup example.com", linux: "dig example.com / getent hosts", sona: "getent hosts example.com", tip: "getent respects /etc/hosts and system DNS identically to real apps." },
  { id: "tr-24", category: "Storage & Hardware", task: "Inspect Disks & USB Drives", windows: "diskmgmt.msc / Get-Disk", linux: "lsblk -f", sona: "lsblk -f", tip: "Always check lsblk before running dd or formatting." },
  { id: "tr-25", category: "Storage & Hardware", task: "Check Free Disk Space", windows: "Get-PSDrive", linux: "df -h", sona: "df -h", tip: "-h prints human-readable GB and MB sizes." },
  { id: "tr-26", category: "Storage & Hardware", task: "Check RAM & Swap Usage", windows: "systeminfo / Task Manager", linux: "free -h", sona: "free -h", tip: "Watch the 'available' column rather than just 'free' on Linux." },
  { id: "tr-27", category: "Storage & Hardware", task: "Verify File SHA-256 Hash", windows: "Get-FileHash file -Alg SHA256", linux: "sha256sum file", sona: "sha256sum file", tip: "Always match hashes after downloading OS ISOs." },
  { id: "tr-28", category: "Android & VMs", task: "Install APK onto Phone via USB", windows: "adb install -r App.apk", linux: "adb install -r App.apk", sona: "adb install -r App.apk", tip: "adb devices must show 'device' (not 'unauthorized') first." }
];

var LAB_TASKS = [
  { id: "lab-1", os: "Windows", level: "Basic", title: "Inspect Windows Network Config", scenario: "Type the Windows Command Prompt command to show full IP, subnet, gateway, DNS, and MAC details.", accepted: ["ipconfig /all"], choices: ["ipconfig /all", "dir /all", "sfc /all", "ping /all"], answer: 0, hint: "Starts with ipconfig followed by a slash switch.", explain: "ipconfig /all shows detailed adapter configuration including DHCP and DNS." },
  { id: "lab-2", os: "Windows", level: "Basic", title: "Open Windows System File Repair", scenario: "Type the Windows command that verifies and restores protected Windows system files.", accepted: ["sfc /scannow"], choices: ["chkdsk /all", "sfc /scannow", "winget fix", "taskkill /fix"], answer: 1, hint: "Three letters for System File Checker plus /scannow.", explain: "sfc /scannow scans protected OS files and replaces corrupted ones." },
  { id: "lab-3", os: "Windows", level: "Intermediate", title: "Repair Component Store First", scenario: "Type the full DISM command to restore Windows image health online.", accepted: ["dism /online /cleanup-image /restorehealth"], choices: ["dism /online /cleanup-image /restorehealth", "dism /offline /clean", "sfc /online /restore", "netsh winsock reset"], answer: 0, hint: "Uses /Online, /Cleanup-Image, and /RestoreHealth.", explain: "DISM /Online /Cleanup-Image /RestoreHealth fixes the Windows repair store before running SFC." },
  { id: "lab-4", os: "Windows", level: "Intermediate", title: "Update Installed Windows Apps", scenario: "Type the winget command to upgrade all outdated Windows apps at once.", accepted: ["winget upgrade --all"], choices: ["winget delete --all", "winget upgrade --all", "ipconfig /upgrade", "choco remove"], answer: 1, hint: "winget followed by upgrade and --all.", explain: "winget upgrade --all updates supported Windows software cleanly." },
  { id: "lab-5", os: "Windows", level: "Advanced", title: "Flush Windows DNS Cache", scenario: "A website moved to a new server IP. Type the Windows command to clear stale cached DNS entries.", accepted: ["ipconfig /flushdns"], choices: ["ipconfig /flushdns", "netstat /dns", "ping /clear", "tracert /flush"], answer: 0, hint: "Uses ipconfig with /flushdns.", explain: "ipconfig /flushdns clears the Windows local DNS resolver cache." },
  { id: "lab-6", os: "Windows", level: "Advanced", title: "List Listening Ports with Process IDs", scenario: "Type the Windows command that shows active network connections and listening ports along with PIDs.", accepted: ["netstat -ano"], choices: ["netstat -ano", "ipconfig -p", "tasklist -net", "ping -ano"], answer: 0, hint: "netstat with flags -a, -n, and -o.", explain: "netstat -ano displays all connections, numeric ports, and owning Process IDs." },
  { id: "lab-7", os: "Windows", level: "IT Pro", title: "Compute SHA-256 Hash in PowerShell", scenario: "Type the PowerShell command to compute the SHA256 hash of windows.iso.", accepted: ["get-filehash windows.iso -algorithm sha256", "get-filehash windows.iso"], choices: ["get-filehash windows.iso -algorithm sha256", "get-process windows.iso", "sha256 windows.iso", "certutil -format windows.iso"], answer: 0, hint: "PowerShell cmdlet Get-FileHash on windows.iso.", explain: "Get-FileHash verifies downloaded installers against official SHA-256 checksums." },
  { id: "lab-8", os: "Windows", level: "IT Pro", title: "Reboot Straight to UEFI Setup", scenario: "Type the Windows command to restart immediately into UEFI BIOS firmware settings.", accepted: ["shutdown /r /fw /t 0"], choices: ["shutdown /r /fw /t 0", "shutdown /s /t 0", "reboot --bios", "logoff /fw"], answer: 0, hint: "shutdown with /r (reboot), /fw (firmware), and /t 0.", explain: "shutdown /r /fw /t 0 restarts directly into UEFI firmware without timing an F2 key press." },
  { id: "lab-9", os: "Linux / Sona", level: "Basic", title: "Check Free Memory in Human Units", scenario: "Type the Linux/Sona command to view total, used, and available RAM and swap in gigabytes.", accepted: ["free -h"], choices: ["free -h", "df -h", "pwd -h", "ls -h"], answer: 0, hint: "Four-letter word 'free' plus -h.", explain: "free -h prints human-readable memory and swap statistics." },
  { id: "lab-10", os: "Linux / Sona", level: "Basic", title: "List All Files Including Hidden Dotfiles", scenario: "Type the Linux/Sona command to list every file in the current directory including hidden files and details.", accepted: ["ls -la", "ls -al"], choices: ["ls -la", "cd -la", "pwd -a", "cat -la"], answer: 0, hint: "ls with -l and -a.", explain: "ls -la lists permissions, sizes, timestamps, and hidden dotfiles." },
  { id: "lab-11", os: "Linux / Sona", level: "Intermediate", title: "Make a Script Executable", scenario: "Type the command to add execute permission to backup.sh so you can run ./backup.sh.", accepted: ["chmod +x backup.sh"], choices: ["chmod +x backup.sh", "chown +x backup.sh", "sudo run backup.sh", "mkdir +x backup.sh"], answer: 0, hint: "Uses chmod with +x.", explain: "chmod +x marks a script executable on Linux and Sona." },
  { id: "lab-12", os: "Linux / Sona", level: "Intermediate", title: "Check Sona User Profile Packages", scenario: "Type the Nix command to list packages installed in your personal Sona Nix profile.", accepted: ["nix profile list"], choices: ["nix profile list", "apt list", "winget list", "nix-build --list"], answer: 0, hint: "Starts with nix profile.", explain: "nix profile list shows user-installed packages such as carol-programs and Sona tools." },
  { id: "lab-13", os: "Linux / Sona", level: "Advanced", title: "Inspect Storage Partitions and Filesystems", scenario: "Type the Linux/Sona command to inspect all disks, partitions, filesystems, and mount points.", accepted: ["lsblk -f"], choices: ["lsblk -f", "free -f", "ip -f", "mkfs -f"], answer: 0, hint: "lsblk with -f.", explain: "lsblk -f displays disk devices, UUIDs, filesystem types, and mount points safely." },
  { id: "lab-14", os: "Linux / Sona", level: "Advanced", title: "Check Listening TCP & UDP Ports", scenario: "Type the modern Linux socket command to display numeric listening TCP and UDP ports.", accepted: ["ss -tuln", "ss -lntu"], choices: ["ss -tuln", "ip -tuln", "ls -tuln", "nmcli -tuln"], answer: 0, hint: "Two letters 'ss' followed by -tuln.", explain: "ss -tuln lists active TCP and UDP listening sockets cleanly." },
  { id: "lab-15", os: "Linux / Sona", level: "IT Pro", title: "Inspect Previous Boot Logs Before a Crash", scenario: "Your PC rebooted unexpectedly. Type the journalctl command to read the last 50 lines from the previous boot.", accepted: ["journalctl -b -1 -n 50", "journalctl -b -1 -n 50 --no-pager"], choices: ["journalctl -b -1 -n 50", "dmesg -b 1", "tail -n 50 /etc/fstab", "systemctl -b -1"], answer: 0, explain: "journalctl -b -1 -n 50 inspects the tail of the boot right before the current one." },
  { id: "lab-16", os: "Linux / Sona", level: "IT Pro", title: "Apply Sona Configuration Safely for Next Boot", scenario: "Type the Sona command to build your /etc/nixos#sona config into the next boot entry without restarting running services.", accepted: ["sudo nixos-rebuild boot --flake /etc/nixos#sona"], choices: ["sudo nixos-rebuild boot --flake /etc/nixos#sona", "sudo nixos-rebuild format", "sudo apt upgrade /etc/nixos", "nix profile remove sona"], answer: 0, hint: "Uses sudo nixos-rebuild boot --flake /etc/nixos#sona.", explain: "nixos-rebuild boot writes the new systemd-boot generation safely for the next reboot." }
];

var FLASHCARDS = [
  { id: "fc-1", deck: "Hardware", front: "What does RAM do vs SSD storage?", back: "RAM holds active apps temporarily while powered on (clears on shut down); SSD keeps files and OS permanently." },
  { id: "fc-2", deck: "Hardware", front: "What is UEFI?", back: "Modern motherboard firmware that initializes hardware (POST) and loads the Windows or Linux bootloader." },
  { id: "fc-3", deck: "Hardware", front: "What is Intel VT-x / AMD-V?", back: "CPU hardware virtualization extensions needed to run virtual machines at fast native speed." },
  { id: "fc-4", deck: "Hardware", front: "GPT vs MBR", back: "GPT is the modern UEFI partition standard supporting disks over 2 TB; MBR is legacy BIOS partitioning." },
  { id: "fc-5", deck: "Hardware", front: "FAT32 vs exFAT vs NTFS vs ext4", back: "FAT32 caps files at 4 GB (used on EFI partitions); exFAT handles big USB files cross-platform; NTFS is Windows native; ext4 is Linux native." },
  { id: "fc-6", deck: "Windows", front: "Control + Windows + Enter", back: "Toggles Windows Narrator screen reader on or off anywhere, including the sign-in screen." },
  { id: "fc-7", deck: "Windows", front: "Windows + X", back: "Opens the Quick Link admin menu (Terminal, Device Manager, Disk Management, Shutdown)." },
  { id: "fc-8", deck: "Windows", front: "Windows + I and Windows + U", back: "Win+I opens Windows Settings; Win+U jumps directly to Accessibility Settings." },
  { id: "fc-9", deck: "Windows", front: "DISM then SFC order", back: "Run 'DISM /Online /Cleanup-Image /RestoreHealth' first, then 'sfc /scannow' to fix corrupted Windows files." },
  { id: "fc-10", deck: "Windows", front: "winget", back: "Microsoft's built-in Windows command-line package manager (e.g., 'winget upgrade --all')." },
  { id: "fc-11", deck: "Windows", front: "ipconfig /all vs ipconfig /flushdns", back: "/all prints full IP, gateway, DNS, and MAC details; /flushdns clears stale cached DNS answers." },
  { id: "fc-12", deck: "Linux & Sona", front: "What makes Sona OS unique?", back: "Built on NixOS for atomic rollbacks, declarative /etc/nixos configs, Linda screen reader, and Speech Dispatcher integration." },
  { id: "fc-13", deck: "Linux & Sona", front: "What is Linda on Sona OS?", back: "Sona's built-in screen reader built on NVDA-style navigation, speaking through Speech Dispatcher and PipeWire." },
  { id: "fc-14", deck: "Linux & Sona", front: "/etc/nixos/configuration.nix & flake.nix", back: "The declarative files controlling Sona's system packages, kernelParams, boot loader, and users." },
  { id: "fc-15", deck: "Linux & Sona", front: "nix profile list / add / remove", back: "Manages your personal user-installed packages on Sona (such as carol-programs or standalone apps)." },
  { id: "fc-16", deck: "Linux & Sona", front: "nixos-rebuild boot vs switch", back: "'boot' prepares the next boot menu entry without touching running apps; 'switch' activates live immediately." },
  { id: "fc-17", deck: "Linux & Sona", front: "chmod +x script.sh", back: "Marks a shell script executable on Linux and Sona so it can run directly with ./script.sh." },
  { id: "fc-18", deck: "Linux & Sona", front: "Pipe (|) vs > vs >>", back: "| sends stdout into the next command; > writes/overwrites a file; >> appends to a file." },
  { id: "fc-19", deck: "Linux & Sona", front: "wpctl status and spd-say", back: "wpctl status inspects PipeWire audio devices/volume; spd-say tests Speech Dispatcher directly." },
  { id: "fc-20", deck: "Linux & Sona", front: "journalctl -b 0 -p err vs -b -1", back: "-b 0 -p err shows errors from current boot; -b -1 inspects logs from before the previous reboot." },
  { id: "fc-21", deck: "Networking", front: "What are the 4 core DHCP network settings?", back: "IP address, subnet mask, default gateway (router), and DNS server addresses." },
  { id: "fc-22", deck: "Networking", front: "Port 22, 53, 80, 443, 445", back: "22 = SSH, 53 = DNS, 80 = HTTP, 443 = HTTPS (TLS), 445 = SMB Windows file sharing." },
  { id: "fc-23", deck: "Networking", front: "127.0.0.1 (localhost)", back: "The loopback IP address that always refers back to your own local machine." },
  { id: "fc-24", deck: "Networking", front: "nmcli device wifi list", back: "Scans and lists nearby Wi-Fi networks in plain text via NetworkManager on Linux and Sona." },
  { id: "fc-25", deck: "Networking", front: "ss -tuln (Linux) / netstat -ano (Windows)", back: "Lists open listening TCP/UDP network ports and active connections." },
  { id: "fc-26", deck: "Security", front: "Principle of Least Privilege", back: "Run normal tasks under a standard user account and elevate with UAC or sudo only when necessary." },
  { id: "fc-27", deck: "Security", front: "3-2-1 Backup Rule", back: "Keep 3 copies of data, on 2 different media types, with at least 1 off-site copy." },
  { id: "fc-28", deck: "Security", front: "BitLocker vs LUKS", back: "Full-disk encryption systems for Windows (BitLocker) and Linux/Sona (LUKS) protecting against stolen drives." },
  { id: "fc-29", deck: "Security", front: "sha256sum / Get-FileHash", back: "Computes SHA-256 cryptographic checksums to verify downloads are complete and untampered." },
  { id: "fc-30", deck: "Shortcuts", front: "Tab / Shift+Tab / Enter / Space / Esc", back: "Universal keyboard navigation across Windows, Linux, Sona, and web dialogs." },
  { id: "fc-31", deck: "Shortcuts", front: "Ctrl+L or Alt+D", back: "Jumps directly to the address/path bar in File Explorer, Thunar, and web browsers." },
  { id: "fc-32", deck: "Shortcuts", front: "adb install -r App.apk", back: "Updates an Android app over ADB while keeping user data (requires matching signing keystore)." }
];

MODULES.push(
  {
    id: "digital-literacy-mindset",
    number: 13,
    level: "basic",
    platform: "Cross-Platform",
    title: "Essential Everyday Computer & Digital Mindset",
    summary: "Build calm confidence for everyday computing, avoiding scams, keeping backups, and using AI safely as a beginner.",
    lectures: [
      {
        id: "dlm-1",
        title: "Confident Everyday Computer Habits",
        duration: "6 min",
        body: "Many new computer users worry that pressing the wrong key will break their machine. In reality, modern Windows and Linux/Sona OS protect system files from everyday mistakes, and most actions have a quick safety net: Control+Z undoes your last text or file move, Escape cancels dialogs without saving changes, and Alt+F4 closes a window cleanly.\n\nBuild three calming daily habits: first, read dialog messages slowly from top to bottom (with Linda, TalkBack, NVDA, or your eyes) before pressing Enter; second, organize documents into clear folders like Documents, Music, and Downloads with descriptive names rather than leaving everything on the Desktop; and third, lean on consistent keyboard shortcuts so both Windows and Sona feel predictable every day.",
        takeaways: [
          "Control+Z undoes mistakes and Escape cancels dialogs safely without applying changes.",
          "Read prompts completely before pressing Yes or Delete.",
          "Descriptive folder names inside Documents keep files easy to locate by search or screen reader."
        ],
        commands: [
          { label: "Undo last edit or file move", windows: "Ctrl + Z", linux: "Ctrl + Z", sona: "Ctrl + Z" },
          { label: "Open search across your files", windows: "Win key -> type filename", linux: "find ~ -iname \"*name*\"", sona: "find ~ -iname \"*name*\"" }
        ]
      },
      {
        id: "dlm-2",
        title: "Staying Calm When Apps Freeze, Avoiding Scams, and Smart Maintenance",
        duration: "6 min",
        body: "Even reliable computers occasionally freeze on an app, lose sound briefly, or pop up confusing messages. When something stalls, wait a few seconds before mashing keys, then check one layer at a time: is the volume muted, did focus move to another window (check Alt+Tab), or is one program stuck?\n\nBe calm and skeptical of scary pop-ups claiming 'Your computer is infected—call this number!' Real Windows Defender, Android Play Protect, and Sona OS never ask you to call strangers or pay with gift cards. Keep your system and apps updated from trusted places—Windows Update, Sona Manager / sona update, and Google Play or official GitHub releases—and restart cleanly once in a while so updates finish applying.",
        takeaways: [
          "Tech-support popups demanding phone calls or gift cards are always scams—close the browser tab with Ctrl+W or Alt+F4.",
          "When audio or focus seems stuck, check Alt+Tab, mute keys, and screen-reader status first.",
          "Install updates only from official OS updaters and trusted repositories."
        ],
        commands: [
          { label: "Close a scam browser tab safely", windows: "Ctrl + W (or Alt + F4)", linux: "Ctrl + W (or Alt + F4)", sona: "Ctrl + W (or Alt + F4)" }
        ]
      },
      {
        id: "dlm-3",
        title: "Using AI Assistants Wisely as a Beginner",
        duration: "6 min",
        body: "Built-in AI helpers—like the AI Document Reader right inside this app—can summarize long manuals, explain confusing error messages, and generate practice quizzes so learning feels effortless. To get clear, helpful answers, ask specific questions: mention which OS you use (Windows 11, Sona Linux, or Android), what goal you want, and paste the exact text or file.\n\nJust remember two smart boundaries: first, treat AI as a study partner and double-check commands before running anything marked admin or delete; second, never paste banking numbers, passwords, private recovery keys, or sensitive personal records into public cloud AI websites. Offline tools like this app's AI Tutor keep your documents right on your own device.",
        takeaways: [
          "Good prompts name your OS (Windows, Sona, or Android), your goal, and the exact message or file.",
          "Keep passwords, private keys, and financial secrets out of public online AI chats.",
          "Read and verify AI suggestions before running elevated admin commands."
        ],
        commands: [
          { label: "Read a text file locally before asking AI", windows: "Get-Content notes.txt", linux: "cat notes.txt", sona: "cat notes.txt" }
        ]
      }
    ],
    quiz: [
      { id: "dlm-q1", q: "Which shortcut safely cancels most open dialogs or menus without saving changes?", choices: ["Delete", "Escape", "Ctrl+A", "Win+L"], answer: 1, explain: "Escape backs out of dialogs and menus cleanly without confirming." },
      { id: "dlm-q2", q: "A full-screen browser window yells 'Your PC is locked! Call support now!' What should you do?", choices: ["Call the number immediately", "Close the browser tab/window with Ctrl+W or Alt+F4—it is a scam", "Send your Windows password", "Unplug the CPU"], answer: 1, explain: "Real OS security alerts never show urgent phone numbers asking you to call strangers." },
      { id: "dlm-q3", q: "Which shortcut undoes an accidental text deletion or file move in most Windows and Linux file managers?", choices: ["Ctrl + Z", "Alt + F4", "Shift + Del", "Win + E"], answer: 0, explain: "Control+Z triggers Undo in editors and file managers." },
      { id: "dlm-q4", q: "What should you NEVER paste into a public cloud AI prompt?", choices: ["A general Windows shortcut question", "Passwords, private SSH/signing keys, or banking info", "A sample Linux error message", "A study flashcard topic"], answer: 1, explain: "Never share credentials, private signing keys, or sensitive financial data with external services." },
      { id: "dlm-q5", q: "What makes a prompt to an AI assistant much more accurate?", choices: ["Typing one word like 'broken'", "Naming your OS (Windows, Sona, Android), what happened, and the exact error text", "Turning off your screen reader", "Using all capital letters only"], answer: 1, explain: "Specific OS context and exact error lines lead straight to accurate steps." },
      { id: "dlm-q6", q: "Why is Sona Computer Academy's built-in AI Document Reader privacy-friendly?", choices: ["It mails your files to strangers", "It analyzes files locally right inside the app without uploading them online", "It deletes files after reading", "It requires a credit card"], answer: 1, explain: "The AI Tutor reads and analyzes documents locally offline on your device." }
    ]
  },
  {
    id: "it-pro-mindset-ai",
    number: 14,
    level: "itpro",
    platform: "Cross-Platform",
    title: "The IT Professional Mindset & AI-Assisted Diagnostics",
    summary: "Think like a senior systems engineer: evidence-first triage, change control, inclusive support, and safe AI workflows.",
    lectures: [
      {
        id: "ipm-1",
        title: "Thinking Like a Senior IT Engineer: Evidence Before Edits",
        duration: "6 min",
        body: "What separates an IT beginner from a reliable systems engineer is discipline under pressure. Beginners guess randomly and change five settings at once, making it impossible to tell what broke or fixed the machine. Senior IT engineers reproduce the symptom first, read actual logs (journalctl, Event Viewer, or application logs), form one testable hypothesis, and change ONE variable at a time.\n\nBefore touching boot loaders, partitions, or OS configs—like editing /etc/nixos/configuration.nix or Windows registry keys—always prepare a rollback path: keep a backup copy, use nixos-rebuild boot before switch for risky kernel changes, or verify backups first. Verify the fix after applying it rather than assuming a command succeeded.",
        takeaways: [
          "Reproduce the bug, inspect logs for proof, and change one variable at a time.",
          "Always verify backups or a boot rollback path before editing critical system configs.",
          "Never claim a fix worked until you run a post-edit verification test."
        ],
        commands: [
          { label: "Verify diff before overwriting config", windows: "fc old.txt new.txt", linux: "diff -u old.conf new.conf", sona: "diff -u /etc/nixos/configuration.nix /tmp/new.nix" }
        ]
      },
      {
        id: "ipm-2",
        title: "Runbooks, Clear Communication, and Accessible Support",
        duration: "6 min",
        body: "Great IT support treats clarity and accessibility as core engineering requirements, not afterthoughts. When writing status updates, checklists, or support notes for blind and sighted teammates alike, keep text clean, concise, and structured—avoid garbled symbols, explain exact file paths and error codes, and report honest progress milestones.\n\nIn team workflows, document repeatable steps in READMEs and scripts, run automated test suites before pushing to GitHub, and respect upstream vs fork boundaries: test locally, push cleanly to your organization and personal mirrors, and keep secrets out of version control.",
        takeaways: [
          "Write clear, honest, speakable status reports with exact paths and observed test results.",
          "Automate repeated checks in test scripts and run them before every commit.",
          "Respect fork and repository boundaries and never commit keystores or tokens."
        ],
        commands: [
          { label: "Check repo cleanliness before commit", windows: "git status --short && git diff", linux: "git status --short && git diff", sona: "git status --short && git diff" }
        ]
      },
      {
        id: "ipm-3",
        title: "AI in Modern IT Workflows: Power With Verification",
        duration: "6 min",
        body: "Modern IT pros pair local knowledge with AI tools to triage multi-thousand-line crash journals, translate commands between Windows and Linux, summarize unfamiliar configuration files, and build study quizzes for team onboarding. Using the AI Document Reader in this app, you can inspect a NixOS configuration, Windows PowerShell maintenance script, or crash log in seconds.\n\nYet AI is a force multiplier, never an excuse to skip verification. Always review every generated command—especially destructive tools like rm, dd, diskpart, or chmod 777—confirm package names exist, protect private signing keys, and test the real command output yourself before declaring success.",
        takeaways: [
          "AI shines at reading logs, summarizing configs, spotting dangerous flags, and accelerating cross-OS translation.",
          "Always verify destructive flags (rm, dd, format, chmod 777) and test commands in safe read-only checks first.",
          "Pair AI analysis with real tests (nix-build, aapt2, dumpsys, node tests) to guarantee reliability."
        ],
        commands: [
          { label: "Read-only system health triage", windows: "systeminfo && sfc /verifyonly", linux: "uname -a && free -h && df -h && systemctl --failed", sona: "uname -a && free -h && df -h && systemctl --failed" }
        ]
      }
    ],
    quiz: [
      { id: "ipm-q1", q: "Why should an IT engineer change only ONE variable or setting at a time while troubleshooting?", choices: ["To waste time", "So you know with certainty which exact change fixed or affected the behavior", "Because Linux forbids two edits", "Because RAM resets"], answer: 1, explain: "Changing one variable at a time isolates cause and effect cleanly." },
      { id: "ipm-q2", q: "Before writing a major kernel parameter change into Sona OS, which rebuild command lets you test safely on the next boot without disrupting live apps?", choices: ["sudo nixos-rebuild boot --flake /etc/nixos#sona", "rm -rf /etc/nixos", "dd if=/dev/zero of=/dev/nvme0n1", "shutdown /s"], answer: 0, explain: "nixos-rebuild boot writes the new boot generation cleanly without restarting active desktop services." },
      { id: "ipm-q3", q: "Which dangerous Linux command flag in an AI-suggested script should immediately raise a red flag during review?", choices: ["ls -la", "chmod 777 or unverified rm -rf /", "free -h", "git status"], answer: 1, explain: "chmod 777 makes files world-writable and rm -rf / wipes entire filesystems." },
      { id: "ipm-q4", q: "What must every IT fix go through before reporting 'Done' to a user?", choices: ["Guessing it probably worked", "Running post-fix verification and observing passing output", "Closing the terminal immediately", "Deleting all tests"], answer: 1, explain: "Observed verification after the final edit proves the fix works." },
      { id: "ipm-q5", q: "When documenting fixes or writing UI messages for a screen-reader user like Linda, what style works best?", choices: ["Dense ASCII boxes and giant emoji tables", "Short, concise, structured plain text with clear labels and exact filenames", "Unlabeled icon buttons", "All-caps paragraphs with no punctuation"], answer: 1, explain: "Concise, well-structured plain text reads smoothly in Linda, TalkBack, and NVDA." },
      { id: "ipm-q6", q: "How should an IT professional use AI when reading an unfamiliar configuration or log file?", choices: ["Blindly run every command AI prints as root", "Use AI to summarize structure, highlight errors/risks, and verify every command manually before running", "Upload private Android release keystores to public sites", "Skip reading log lines completely"], answer: 1, explain: "AI speeds up triage and understanding while human verification protects production systems." }
    ]
  }
);

IT_QUESTIONS.push(
  { id: "it-ai-1", topic: "IT Mindset & Safe AI", difficulty: "Basic", q: "What is the safest first reaction when a computer dialog pops up asking to permanently delete or format a drive?", choices: ["Press Enter fast", "Pause, read the full drive name and prompt carefully, and press Escape if unsure", "Pull the power cord", "Type your password blindly"], answer: 1, explain: "Reading carefully and canceling with Escape prevents accidental data loss." },
  { id: "it-ai-2", topic: "IT Mindset & Safe AI", difficulty: "Basic", q: "When asking an AI assistant for computer help, which detail helps avoid wrong instructions?", choices: ["Only say 'help'", "State whether you are on Windows 11, Linux/Sona OS, or Android and include exact error text", "Hide what went wrong", "Ask in one single letter"], answer: 1, explain: "Specifying the OS and exact error text ensures relevant steps." },
  { id: "it-ai-3", topic: "IT Mindset & Safe AI", difficulty: "Intermediate", q: "Why should an IT pro inspect 'diff -u' before overwriting /etc/nixos/configuration.nix or a production config?", choices: ["To confirm only intended lines changed and nothing important was accidentally deleted", "Because diff formats the SSD", "To disable TalkBack", "To speed up Bluetooth"], answer: 0, explain: "Reviewing unified diffs catches accidental deletions or typos before applying system edits." },
  { id: "it-ai-4", topic: "IT Mindset & Safe AI", difficulty: "Intermediate", q: "If an AI tool recommends running 'chmod 777 ~/.ssh/id_ed25519', why MUST you reject that advice?", choices: ["777 makes your private SSH key readable and writable by everyone (and SSH itself rejects keys with open permissions)", "777 deletes the file", "777 only works on Windows", "SSH keys need 000"], answer: 0, explain: "Private keys require 600 (owner read/write only); 777 is insecure and rejected by OpenSSH." },
  { id: "it-ai-5", topic: "IT Mindset & Safe AI", difficulty: "Advanced", q: "After a sudden host reboot during a VM launch, which combination shows an IT engineer mindset?", choices: ["Immediately launch the VM again 5 times", "Inspect previous boot logs and kernel flags, identify the root conflict (e.g., FRED/IBT/KVM), fix it safely, and verify before re-launching", "Delete the OS", "Disable all logging"], answer: 1, explain: "Evidence-based log review identifies root causes and prevents repeat crashes." },
  { id: "it-ai-6", topic: "IT Mindset & Safe AI", difficulty: "IT Pro", q: "What makes a cross-platform tool truly ready to ship to both blind and sighted users?", choices: ["Passing automated unit tests, verifying screen-reader labels (Linda/TalkBack/NVDA) AND visual contrast/sizing, and checking the built bundles", "Skipping tests to save 10 seconds", "Shipping only screenshots", "Hardcoding passwords into Git"], answer: 0, explain: "Full test passes, accessibility verification, visual clarity, and clean build checks define production quality." }
);

TRANSLATOR_ITEMS.push(
  { id: "tr-29", category: "IT Mindset & AI", task: "Undo Last Edit / Cancel Dialog", windows: "Ctrl + Z / Escape", linux: "Ctrl + Z / Escape", sona: "Ctrl + Z / Escape", tip: "Escape safely backs out of dialogs without confirming risky actions." },
  { id: "tr-30", category: "IT Mindset & AI", task: "Compare Two Config Files Before Applying", windows: "fc file1.txt file2.txt", linux: "diff -u file1 file2", sona: "diff -u file1 file2", tip: "Always inspect diff -u before updating /etc/nixos/configuration.nix." },
  { id: "tr-31", category: "IT Mindset & AI", task: "Open Native File for AI Document Analysis", windows: "Sona Computer Academy -> AI Tutor -> Open File", linux: "Sona Computer Academy -> AI Tutor -> Open File", sona: "Sona Computer Academy -> AI Tutor -> Open File", tip: "Works offline on Windows, Android, and Sona Linux without uploading secrets online." },
  { id: "tr-32", category: "IT Mindset & AI", task: "Safe Read-Only System Checkup", windows: "systeminfo && sfc /verifyonly", linux: "uname -a && free -h && df -h", sona: "uname -a && free -h && systemctl --failed", tip: "Always run read-only diagnostics before editing system files." }
);

FLASHCARDS.push(
  { id: "fc-33", deck: "IT Mindset & AI", front: "Evidence Before Edits", back: "Reproduce the issue, read real logs (journalctl / Event Viewer), change one variable at a time, and keep a rollback plan." },
  { id: "fc-34", deck: "IT Mindset & AI", front: "AI Safety Red Flags", back: "Never run unverified destructive commands (rm -rf /, dd, format, chmod 777) or paste passwords/keystores into public clouds." },
  { id: "fc-35", deck: "IT Mindset & AI", front: "Beginner Calm Habit: Ctrl+Z & Escape", back: "Control+Z undoes edits/moves; Escape backs out of dialogs safely when unsure." },
  { id: "fc-36", deck: "IT Mindset & AI", front: "Verify After Fixing", back: "Never call an IT fix complete until you run tests or inspect logs after the final edit and observe success." }
);

// ---- Linux Course and Mac Course (added in 1.2.0) ----
// Two full courses of their own: 6 modules, 18 lectures, 36 quiz questions,
// and 8 flashcards. Commands in these lessons also carry a "mac" field.

LEVELS.push(
  { id: "linux-course", name: "Linux Course: From First Steps to Admin", summary: "A full Linux course for any distribution: the folder tree, screen readers, packages, users, permissions, services, scripts, and troubleshooting." },
  { id: "mac-course", name: "Mac Course: From First Steps to Support", summary: "A full Mac course: VoiceOver, Finder, System Settings, Terminal, Homebrew, Time Machine, security, and fixing problems." }
);

MODULES.push(
  {
    id: "linux-course-start",
    number: 15,
    level: "linux-course",
    platform: "Linux / Sona",
    title: "Linux Course 1: Getting Started with Linux",
    summary: "What Linux is, how distributions differ, the Linux folder tree, and the screen readers and keys that make Linux accessible.",
    lectures: [
      {
        id: "linux-course-start-1",
        title: "The Kernel, Distributions, and Where Sona Fits",
        duration: "6 min",
        body: "Linux is really the name of the kernel, the core program that talks to the processor, memory, drives, and sound card. A distribution, or distro, wraps that kernel with a desktop, a package manager, and ready-made settings. Popular families are Debian and Ubuntu (which use apt), Fedora (dnf), Arch (pacman), and openSUSE (zypper). Sona OS is built on NixOS, which describes the whole system in configuration files and can roll back to an earlier version at boot.\n\nBecause every distro shares the same kernel and most of the same tools, skills you learn on one carry over to the others. Commands like ls, cd, grep, and systemctl work almost everywhere. What changes most between distros is how you install software and where some settings live. To find out which distro and kernel a computer is running, read /etc/os-release and run uname -r. Both print plain text that a screen reader reads easily.",
        takeaways: [
          "Linux is the kernel; a distribution adds a desktop, a package manager, and default settings.",
          "Debian and Ubuntu use apt, Fedora uses dnf, Arch uses pacman, and Sona (NixOS) uses Nix.",
          "cat /etc/os-release names the distro and uname -r shows the kernel version."
        ],
        commands: [
          { label: "Show the system name and version", windows: "winver (or systeminfo)", linux: "cat /etc/os-release", sona: "cat /etc/os-release", mac: "sw_vers" },
          { label: "Show the kernel version", windows: "ver", linux: "uname -r", sona: "uname -r", mac: "uname -r" }
        ]
      },
      {
        id: "linux-course-start-2",
        title: "The Linux Folder Tree: /, /home, /etc, /var, and /dev",
        duration: "6 min",
        body: "Linux has no drive letters. Everything hangs from one root folder written as a single slash. Your own files live in /home/yourname, which the shell also calls ~ (tilde). System settings are plain text files in /etc. Logs and changing data live in /var, with many logs under /var/log. Programs usually live in /usr/bin, temporary files go in /tmp, and USB drives appear under /media or /run/media when they are plugged in.\n\nSome folders are not real files at all. /dev holds devices, such as /dev/sda for the first drive. /proc and /sys are windows into the running kernel: cat /proc/cpuinfo describes the processor. Sona keeps its programs in /nix/store and links the active ones from /run/current-system/sw/bin, but your home folder and /etc work the same way as on other distros. When you are lost, pwd tells you where you are and cd ~ takes you home.",
        takeaways: [
          "One tree starts at / ; your files are in /home/yourname, also written as ~.",
          "/etc holds system settings, /var/log holds logs, /dev holds devices, and /tmp holds temporary files.",
          "Sona stores programs in /nix/store, but home folders and /etc work like other distros."
        ],
        commands: [
          { label: "Show where you are", windows: "cd (CMD) | pwd (PowerShell)", linux: "pwd", sona: "pwd", mac: "pwd" },
          { label: "List drives and partitions", windows: "Get-Volume", linux: "lsblk", sona: "lsblk", mac: "diskutil list" }
        ]
      },
      {
        id: "linux-course-start-3",
        title: "Accessible Linux: Orca, Linda, Speakup, and BRLTTY",
        duration: "6 min",
        body: "Linux has several screen readers. On GNOME and many other desktops, Orca reads graphical apps, and Super+Alt+S turns it on and off. Orca uses Insert as its modifier key on the desktop layout, or Caps Lock on the laptop layout, and Orca+Space opens its preferences. Sona OS includes Linda, which starts by itself when you log in and uses navigation keys familiar to NVDA users on Windows.\n\nOutside the desktop, Speakup reads the text console, and BRLTTY drives refreshable braille displays in the console. All of them send speech through Speech Dispatcher, so spd-say \"hello\" is a quick way to test that speech works at all. Graphical apps report their buttons and labels over the accessibility bus, called AT-SPI. If apps are silent but spd-say talks, the problem is usually the screen reader or the accessibility bus, not the sound card.",
        takeaways: [
          "Orca is the common desktop screen reader; Super+Alt+S toggles it on GNOME.",
          "Linda starts on Sona at login; Speakup reads the console and BRLTTY drives braille displays.",
          "spd-say \"hello\" tests Speech Dispatcher separately from the screen reader."
        ],
        commands: [
          { label: "Test the speech engine", windows: "NVDA Speech Viewer / Narrator", linux: "spd-say \"hello\"", sona: "spd-say \"hello\"", mac: "say \"hello\"" },
          { label: "Turn the screen reader on or off", windows: "Ctrl+Win+Enter (Narrator)", linux: "Super+Alt+S (Orca on GNOME)", sona: "Linda starts at login (check with sona-reader)", mac: "Command+F5 (VoiceOver)" }
        ]
      }
    ],
    quiz: [
      { id: "lc1-q1", q: "What does the word Linux name, strictly speaking?", choices: ["A web browser", "The kernel at the core of the system", "A brand of laptop", "A file format"], answer: 1, explain: "Linux is the kernel; distributions add the desktop, tools, and package manager." },
      { id: "lc1-q2", q: "Which package manager do Debian and Ubuntu use?", choices: ["pacman", "dnf", "apt", "brew"], answer: 2, explain: "Debian, Ubuntu, and their relatives install packages with apt." },
      { id: "lc1-q3", q: "Which file names the distribution and its version?", choices: ["/etc/os-release", "/tmp/version.txt", "C:\\Windows\\win.ini", "/dev/sda"], answer: 0, explain: "cat /etc/os-release prints the distro name, version, and ID." },
      { id: "lc1-q4", q: "Where do Linux system settings files usually live?", choices: ["/home", "/etc", "/tmp", "/media"], answer: 1, explain: "/etc holds system-wide configuration as plain text files." },
      { id: "lc1-q5", q: "Which key combination turns Orca on and off on the GNOME desktop?", choices: ["Ctrl+Alt+Delete", "Super+Alt+S", "Alt+F4", "Command+F5"], answer: 1, explain: "Super+Alt+S toggles Orca in GNOME." },
      { id: "lc1-q6", q: "Apps are silent, but spd-say \"hello\" speaks. Where is the problem most likely?", choices: ["The sound card is broken", "The screen reader or the accessibility bus", "The keyboard", "The Wi-Fi"], answer: 1, explain: "spd-say proves speech and sound work, so look at the screen reader and AT-SPI." }
    ]
  },
  {
    id: "linux-course-admin",
    number: 16,
    level: "linux-course",
    platform: "Linux / Sona",
    title: "Linux Course 2: Packages, Users, and Permissions",
    summary: "Install software on any distro, manage users and groups with sudo, and read and change file permissions safely.",
    lectures: [
      {
        id: "linux-course-admin-1",
        title: "Package Managers on Every Distro (apt, dnf, pacman, Flatpak, Nix)",
        duration: "7 min",
        body: "A package manager downloads software from a trusted repository, checks its signature, installs everything it needs, and keeps it updated. On Debian and Ubuntu you run sudo apt update and then sudo apt install followed by the package name. Fedora uses sudo dnf install, and Arch uses sudo pacman -S. To search, use apt search, dnf search, or pacman -Ss. Flatpak works on most distros and installs desktop apps from Flathub in their own sandbox.\n\nSona does things the Nix way. nix search nixpkgs followed by a word finds packages, nix profile add installs one just for you, and Sona Manager adds apps without typing. System-wide packages are written into the configuration in /etc/nixos, and sona update applies them, creating a new boot entry you can go back to. Whatever the distro, avoid downloading random install scripts from websites when a package exists: the package manager keeps updates and removal clean.",
        takeaways: [
          "apt (Debian, Ubuntu), dnf (Fedora), and pacman (Arch) install signed packages from repositories.",
          "Flatpak installs sandboxed desktop apps from Flathub on most distros.",
          "On Sona, nix profile add or Sona Manager installs apps, and sona update applies system changes."
        ],
        commands: [
          { label: "Search for a program", windows: "winget search vlc", linux: "apt search vlc (dnf search vlc / pacman -Ss vlc)", sona: "nix search nixpkgs vlc", mac: "brew search vlc" },
          { label: "Install a program", windows: "winget install VideoLAN.VLC", linux: "sudo apt install vlc", sona: "nix profile add nixpkgs#vlc", mac: "brew install --cask vlc" }
        ]
      },
      {
        id: "linux-course-admin-2",
        title: "Users, Groups, and sudo",
        duration: "6 min",
        body: "Linux is a multi-user system. Every file and process belongs to a user, and users belong to groups that grant extra rights, such as the audio group or the wheel or sudo group that may run administrator commands. whoami prints your user name, id shows your user number and every group you belong to, and groups lists just the group names.\n\nThe all-powerful account is root. Instead of logging in as root, you put sudo in front of one command, type your own password, and only that command runs with full rights. On Debian-style systems a new user is made with sudo adduser, and sudo usermod -aG followed by a group and a user name adds someone to a group; the -a matters, because without it the user is removed from their other groups. Group changes take effect at the next login. On Sona, users and their groups are declared in the configuration in /etc/nixos instead.",
        takeaways: [
          "whoami, id, and groups show who you are and which groups you belong to.",
          "Use sudo for single commands instead of logging in as root.",
          "usermod -aG adds a group; leaving out -a removes the user's other groups."
        ],
        commands: [
          { label: "Show your user and groups", windows: "whoami /groups", linux: "id", sona: "id", mac: "id" },
          { label: "Run one command as administrator", windows: "Run as Administrator (UAC)", linux: "sudo <command>", sona: "sudo <command>", mac: "sudo <command>" }
        ]
      },
      {
        id: "linux-course-admin-3",
        title: "Permissions and Ownership: rwx, chmod, and chown",
        duration: "7 min",
        body: "Every file has an owner, a group, and three sets of permissions: one for the owner, one for the group, and one for everyone else. Each set can allow r (read), w (write), and x (execute, or enter for folders). ls -l shows them as a string like -rwxr-xr-x. Read it in groups of three: the owner may read, write, and run; the group and others may read and run.\n\nchmod changes permissions. chmod u+x script.sh lets the owner run a script. Numbers are a shortcut where read is 4, write is 2, and execute is 1, added together for each set: chmod 755 means rwx for the owner and r-x for the rest, and chmod 600 keeps a private file readable only by you. chown changes the owner, as in sudo chown josh:josh file.txt. Never use chmod 777 to make an error go away: it lets every user and program change the file, which is a security hole.",
        takeaways: [
          "Permissions come in three sets (owner, group, others), each with read, write, and execute.",
          "In number form read is 4, write is 2, execute is 1: 755 for programs, 644 for normal files, 600 for private files.",
          "chown changes the owner; chmod 777 is almost never the right fix."
        ],
        commands: [
          { label: "Show permissions of files", windows: "icacls file.txt", linux: "ls -l", sona: "ls -l", mac: "ls -l" },
          { label: "Make a script runnable", windows: "(Windows runs .ps1 by policy: Set-ExecutionPolicy RemoteSigned -Scope CurrentUser)", linux: "chmod u+x script.sh", sona: "chmod u+x script.sh", mac: "chmod u+x script.sh" }
        ]
      }
    ],
    quiz: [
      { id: "lc2-q1", q: "Which command installs a package on Fedora?", choices: ["sudo dnf install name", "sudo pacman -S name", "winget install name", "brew install name"], answer: 0, explain: "Fedora uses dnf; Arch uses pacman -S." },
      { id: "lc2-q2", q: "Which tool installs sandboxed desktop apps from Flathub on most distros?", choices: ["Flatpak", "regedit", "diskpart", "Time Machine"], answer: 0, explain: "Flatpak installs desktop apps from Flathub in their own sandbox." },
      { id: "lc2-q3", q: "Why should you use sudo instead of logging in as root?", choices: ["sudo is faster", "Only the one command gets full rights, and you stay a normal user otherwise", "root cannot install packages", "sudo turns off the firewall"], answer: 1, explain: "Least privilege: elevate single commands only when needed." },
      { id: "lc2-q4", q: "What happens if you run usermod -G audio josh without -a?", choices: ["Nothing", "Josh is removed from his other extra groups", "Josh is deleted", "The audio group is deleted"], answer: 1, explain: "Without -a, usermod replaces the user's group list instead of adding to it." },
      { id: "lc2-q5", q: "What does chmod 755 give?", choices: ["Everyone can write", "Owner read, write, execute; group and others read and execute", "Only others can read", "Nobody can read"], answer: 1, explain: "7 = 4+2+1 (rwx) for the owner, 5 = 4+1 (r-x) for group and others." },
      { id: "lc2-q6", q: "A script fails with 'Permission denied'. What is the safe fix?", choices: ["chmod 777 /", "chmod u+x script.sh", "Delete the script", "Reboot"], answer: 1, explain: "Add only the execute bit for the owner; 777 opens the file to everyone." }
    ]
  },
  {
    id: "linux-course-power",
    number: 17,
    level: "linux-course",
    platform: "Linux / Sona",
    title: "Linux Course 3: Services, Scripts, and Troubleshooting",
    summary: "Control systemd services and timers, write safe Bash scripts, and track down problems with logs, disk, and network tools.",
    lectures: [
      {
        id: "linux-course-power-1",
        title: "systemd: Services, Timers, and Startup",
        duration: "7 min",
        body: "Almost every modern distro, Sona included, starts and watches background programs with systemd. Each background program is a unit, such as NetworkManager.service or bluetooth.service. systemctl status followed by a name tells you whether it is running and shows its last log lines. sudo systemctl restart restarts it, and sudo systemctl enable --now both starts it and starts it again at every boot. systemctl --failed lists units that crashed.\n\nThings that belong to your login, like PipeWire sound or Speech Dispatcher, run as user units: add --user and leave out sudo, as in systemctl --user status pipewire. systemd timers replace many old cron jobs; systemctl list-timers shows when each one runs next. On Sona, services are switched on in /etc/nixos rather than by enable, so a rebuild keeps them the way you declared them. Always read status before restarting anything that your screen reader or sound depends on.",
        takeaways: [
          "systemctl status, restart, and enable --now control services; systemctl --failed lists crashed units.",
          "Login services such as PipeWire use systemctl --user without sudo.",
          "systemctl list-timers shows scheduled jobs; on Sona, services are declared in /etc/nixos."
        ],
        commands: [
          { label: "Check a service", windows: "Get-Service Spooler", linux: "systemctl status bluetooth", sona: "systemctl status bluetooth", mac: "launchctl list | grep -i bluetooth" },
          { label: "List failed services", windows: "Get-Service | Where-Object Status -eq 'Stopped'", linux: "systemctl --failed", sona: "systemctl --failed", mac: "launchctl list (non-zero status column)" }
        ]
      },
      {
        id: "linux-course-power-2",
        title: "Your First Bash Scripts",
        duration: "7 min",
        body: "A script is a text file of commands that run in order. Start it with the line #!/usr/bin/env bash so the system knows which shell to use, and add set -euo pipefail on the next line so the script stops at the first error instead of carrying on and doing damage. Save it, run chmod u+x on it, and start it with ./ followed by its name.\n\nVariables hold text: name=\"Josh\" (with no spaces around the equals sign), then use it as \"$name\". Always put variables in double quotes so file names with spaces work. $1 is the first word typed after the script name. An if test looks like if [ -f notes.txt ]; then echo found; fi, and a loop looks like for f in *.txt; do echo \"$f\"; done. Every command returns an exit code, where 0 means success; echo $? shows the last one. Test scripts on copies of your files first, and never put passwords inside them.",
        takeaways: [
          "Begin scripts with #!/usr/bin/env bash and set -euo pipefail, then chmod u+x and run with ./name.",
          "Quote variables as \"$name\"; $1 is the first argument and $? the last exit code (0 means success).",
          "Test on copies first and keep passwords out of scripts."
        ],
        commands: [
          { label: "Run a script in the current folder", windows: ".\\backup.ps1", linux: "./backup.sh", sona: "./backup.sh", mac: "./backup.sh" },
          { label: "Show the last exit code", windows: "$LASTEXITCODE (PowerShell)", linux: "echo $?", sona: "echo $?", mac: "echo $?" }
        ]
      },
      {
        id: "linux-course-power-3",
        title: "Troubleshooting Linux: Logs, Disk, Memory, and Network",
        duration: "7 min",
        body: "Good troubleshooting starts with evidence. journalctl -b -p err lists only errors since this boot, and journalctl -u followed by a service name shows one service's story. dmesg (or journalctl -k) holds kernel and driver messages, which is where unplugged drives and failing hardware show up. If the computer restarted by surprise, journalctl -b -1 shows the boot before.\n\nA full disk breaks updates and saving, so check df -h, then find what is big with du -sh * | sort -h inside a folder. free -h shows memory, and top or htop lists the busiest processes. For the network, work from the bottom up: ip a shows addresses, ip route shows the gateway, ping 1.1.1.1 tests the internet without DNS, ping example.com tests DNS too, and ss -tulpn lists programs listening on ports. nmcli device wifi list shows Wi-Fi networks. Change one thing at a time and write down what you did.",
        takeaways: [
          "journalctl -b -p err, journalctl -u NAME, and dmesg show errors with evidence.",
          "df -h and du -sh * | sort -h find full disks; free -h and top find memory and CPU hogs.",
          "Test the network from the bottom up: ip a, ip route, ping an IP, then ping a name."
        ],
        commands: [
          { label: "Show errors since boot", windows: "Get-WinEvent -LogName System -MaxEvents 30", linux: "journalctl -b -p err", sona: "journalctl -b -p err", mac: "log show --last 1h --predicate 'messageType == error'" },
          { label: "Find what fills the disk", windows: "Get-ChildItem | Sort-Object Length -Descending", linux: "du -sh * | sort -h", sona: "du -sh * | sort -h", mac: "du -sh * | sort -h" }
        ]
      }
    ],
    quiz: [
      { id: "lc3-q1", q: "Which command starts a service now and at every boot on most distros?", choices: ["sudo systemctl enable --now name", "systemctl list-timers", "ls -l", "sudo reboot"], answer: 0, explain: "enable --now both starts the unit and enables it for future boots." },
      { id: "lc3-q2", q: "How do you check PipeWire, which runs as part of your login?", choices: ["sudo systemctl status pipewire", "systemctl --user status pipewire", "pacman -Ss pipewire", "chmod pipewire"], answer: 1, explain: "Login services are user units: add --user and leave out sudo." },
      { id: "lc3-q3", q: "What does set -euo pipefail do near the top of a script?", choices: ["Makes it run faster", "Stops the script at the first error or unset variable", "Hides all output", "Gives it root rights"], answer: 1, explain: "It makes Bash stop on errors, unset variables, and failed pipes." },
      { id: "lc3-q4", q: "Why should variables be written as \"$name\" in double quotes?", choices: ["It looks nicer", "So values with spaces stay as one piece", "Bash requires it for numbers", "It encrypts the value"], answer: 1, explain: "Unquoted variables split on spaces, breaking file names like 'My Notes.txt'." },
      { id: "lc3-q5", q: "The computer rebooted by surprise. Which command shows the boot before this one?", choices: ["journalctl -b -1", "df -h", "ip a", "whoami"], answer: 0, explain: "journalctl -b -1 shows logs from the previous boot." },
      { id: "lc3-q6", q: "ping 1.1.1.1 works but ping example.com fails. What is most likely broken?", choices: ["The network cable", "DNS name lookup", "The monitor", "The keyboard"], answer: 1, explain: "Reaching an IP but not a name points to DNS." }
    ]
  },
  {
    id: "mac-course-start",
    number: 18,
    level: "mac-course",
    platform: "Mac",
    title: "Mac Course 1: Getting Started with the Mac",
    summary: "Find your way around macOS with the keyboard, use VoiceOver, and manage settings, apps, and updates.",
    lectures: [
      {
        id: "mac-course-start-1",
        title: "The Mac Desktop: Finder, Dock, Menu Bar, and Spotlight",
        duration: "6 min",
        body: "A Mac keyboard has Command, Option, and Control keys. Command does most of what Control does on Windows and Linux: Command+C copies, Command+V pastes, Command+Z undoes, Command+W closes a window, and Command+Q quits the whole app, because on a Mac closing the last window often leaves the app running. Command+Tab switches apps, and Command+Option+Escape opens Force Quit.\n\nThe menu bar for the active app is always along the top of the screen, not inside each window. The Dock holds favorite and running apps. Finder is the file manager and is always running. The quickest way to open anything is Spotlight: press Command+Space, type a few letters of an app, file, or setting, and press Return. With keyboard navigation turned on in System Settings, Keyboard, Tab moves between all controls, Control+F2 moves to the menu bar, and Control+F3 moves to the Dock.",
        takeaways: [
          "Command replaces Control for most shortcuts; Command+Q quits an app, Command+W closes a window.",
          "Command+Space opens Spotlight to launch apps, files, and settings by name.",
          "Turn on keyboard navigation in System Settings, Keyboard, so Tab reaches every control."
        ],
        commands: [
          { label: "Search and open anything", windows: "Win key, then type", linux: "Super key, then type", sona: "Sona Menu, then type", mac: "Command+Space (Spotlight)" },
          { label: "Close a frozen app", windows: "Ctrl+Shift+Esc (Task Manager)", linux: "kill <PID> (from ps or top)", sona: "kill <PID> (from ps or top)", mac: "Command+Option+Escape (Force Quit)" }
        ]
      },
      {
        id: "mac-course-start-2",
        title: "VoiceOver: The Mac Screen Reader",
        duration: "7 min",
        body: "VoiceOver is built into every Mac. Command+F5 turns it on and off; on Macs with Touch ID you can also hold Command and press the Touch ID button three times. VoiceOver commands use the VO keys, Control and Option held together (you can also choose Caps Lock). VO+Right Arrow and VO+Left Arrow move to the next and previous item, VO+Space presses a button, and VO+Shift+Down Arrow interacts with a group, such as a table or web area, while VO+Shift+Up Arrow stops interacting.\n\nThe Rotor, opened with VO+U, lists headings, links, form controls, and windows so you can jump straight to one with the arrow keys. VO+H opens the Help menu, and VO+K starts keyboard help so you can press keys and hear what they do. VoiceOver Utility, opened with VO+F8, changes voices, speaking rate, verbosity, and braille displays. People coming from NVDA or Linda will find the ideas familiar, even though the keys are different.",
        takeaways: [
          "Command+F5 turns VoiceOver on and off; the VO keys are Control+Option (or Caps Lock).",
          "VO+arrows move, VO+Space activates, VO+Shift+Down Arrow interacts with a group.",
          "VO+U opens the Rotor, VO+H the Help menu, and VO+F8 VoiceOver Utility."
        ],
        commands: [
          { label: "Turn the screen reader on or off", windows: "Ctrl+Win+Enter (Narrator)", linux: "Super+Alt+S (Orca on GNOME)", sona: "Linda starts at login (check with sona-reader)", mac: "Command+F5" },
          { label: "List headings and links on a page", windows: "NVDA+F7 (NVDA Elements List)", linux: "Alt+Shift+H (Orca headings list)", sona: "H and K move by heading and link (NVDA-style browse keys in Linda)", mac: "VO+U (Rotor)" }
        ]
      },
      {
        id: "mac-course-start-3",
        title: "System Settings, Apps, and Software Updates",
        duration: "6 min",
        body: "System Settings, opened from the Apple menu or with Spotlight, holds every Mac setting. Older Macs call it System Preferences. Accessibility has its own section with VoiceOver, Zoom, Display options like increased contrast and reduced motion, and Spoken Content. Pressing Option+Command+F5 opens the Accessibility Shortcuts panel from anywhere.\n\nApps come from the App Store, which checks and updates them, or from developers' websites as disk images (.dmg files) that you open and drag into the Applications folder. To remove most apps, move them from Applications to the Trash. macOS updates are in System Settings, General, Software Update. In Terminal, softwareupdate --list shows waiting updates and sudo softwareupdate --install --all installs them. Before any big update, make a Time Machine backup and plug in the power adapter. On Linux and Sona the matching jobs are your package manager and sona update.",
        takeaways: [
          "System Settings (System Preferences on older Macs) has an Accessibility section; Option+Command+F5 opens shortcuts.",
          "Apps install from the App Store or by dragging from a .dmg into Applications.",
          "Software Update lives in System Settings, General, or in Terminal with softwareupdate --list."
        ],
        commands: [
          { label: "List waiting system updates", windows: "Settings -> Windows Update", linux: "apt list --upgradable", sona: "sona update (applies the newest Sona)", mac: "softwareupdate --list" },
          { label: "Show computer hardware details", windows: "systeminfo", linux: "lscpu && free -h", sona: "lscpu && free -h", mac: "system_profiler SPHardwareDataType" }
        ]
      }
    ],
    quiz: [
      { id: "mc1-q1", q: "On a Mac, which shortcut quits the whole app, not just the window?", choices: ["Command+W", "Command+Q", "Control+Q", "Alt+F4"], answer: 1, explain: "Command+Q quits; Command+W only closes the current window." },
      { id: "mc1-q2", q: "Which shortcut opens Spotlight search?", choices: ["Command+Space", "Control+Escape", "Command+F5", "Option+Tab"], answer: 0, explain: "Command+Space opens Spotlight for apps, files, and settings." },
      { id: "mc1-q3", q: "Which shortcut turns VoiceOver on and off?", choices: ["Command+F5", "Ctrl+Win+Enter", "Super+Alt+S", "Command+Tab"], answer: 0, explain: "Command+F5 toggles VoiceOver." },
      { id: "mc1-q4", q: "Which keys make up the VoiceOver (VO) modifier by default?", choices: ["Shift+Command", "Control+Option", "Command+Tab", "Fn+Shift"], answer: 1, explain: "VO is Control+Option held together (Caps Lock can be chosen too)." },
      { id: "mc1-q5", q: "What does the VoiceOver Rotor (VO+U) do?", choices: ["Rotates the screen", "Lists headings, links, controls, and windows to jump to", "Restarts the Mac", "Changes the wallpaper"], answer: 1, explain: "The Rotor lets you pick a list of headings, links, and more, then jump with arrows." },
      { id: "mc1-q6", q: "Which Terminal command lists waiting macOS updates?", choices: ["sudo apt upgrade", "softwareupdate --list", "winget upgrade", "brew doctor"], answer: 1, explain: "softwareupdate --list shows available macOS updates." }
    ]
  },
  {
    id: "mac-course-files",
    number: 19,
    level: "mac-course",
    platform: "Mac",
    title: "Mac Course 2: Files, Terminal, and Homebrew",
    summary: "Manage files in Finder, learn the Mac folder layout, use Terminal and zsh, and install tools with Homebrew.",
    lectures: [
      {
        id: "mac-course-files-1",
        title: "Finder, Folders, and the Mac File System",
        duration: "6 min",
        body: "macOS is built on a Unix core, so like Linux it has one folder tree starting at / with no drive letters. Your files are in /Users/yourname, also written as ~, with Desktop, Documents, and Downloads inside. Apps live in /Applications. Your app settings are in ~/Library, which Finder hides. Other drives and USB sticks appear under /Volumes. Modern Macs format their drives with APFS.\n\nIn Finder, Command+Shift+H opens your home folder, Command+Shift+A opens Applications, and Command+Shift+G opens Go to Folder, where you can type any path. Command+Down Arrow opens the selected item, Command+Up Arrow goes to the parent folder, Return renames, and Command+Delete moves an item to the Trash. Command+Shift+Period shows or hides hidden files. Command+I opens Get Info with size, kind, and permissions. Because the tree is Unix-style, paths you learned on Linux and Sona look very similar on a Mac.",
        takeaways: [
          "One tree from / : home is /Users/yourname (~), apps in /Applications, other drives in /Volumes.",
          "Command+Shift+G goes to any path; Command+Down Arrow opens and Command+Up Arrow goes up.",
          "Return renames, Command+Delete moves to Trash, Command+Shift+Period shows hidden files."
        ],
        commands: [
          { label: "Open the current folder in the file manager", windows: "explorer .", linux: "xdg-open .", sona: "xdg-open .", mac: "open ." },
          { label: "List all files including hidden", windows: "dir /a", linux: "ls -la", sona: "ls -la", mac: "ls -la" }
        ]
      },
      {
        id: "mac-course-files-2",
        title: "Terminal and the zsh Shell",
        duration: "7 min",
        body: "Terminal is in Applications, Utilities, or one Spotlight search away. Since macOS Catalina the default shell is zsh, which behaves almost exactly like Bash for everyday work, and its settings file is ~/.zshrc. ls, cd, pwd, mkdir, cp, mv, grep, find, and man all work as they do on Linux. VoiceOver reads Terminal output; VO+Shift+Down Arrow interacts with the text so you can read it line by line.\n\nThe Mac also has commands of its own. open opens a file or folder as if you double-clicked it, and open -a TextEdit notes.txt picks the app. pbcopy and pbpaste connect the clipboard to the shell, so ls | pbcopy copies a folder list. mdfind searches with Spotlight from the command line. say \"hello\" speaks text aloud, which makes a handy alert at the end of a long job. Some Mac tools use options that differ from Linux, so read man pages before copying commands from a Linux guide.",
        takeaways: [
          "zsh is the default shell since Catalina; its settings are in ~/.zshrc.",
          "open, pbcopy, pbpaste, mdfind, and say are handy Mac-only commands.",
          "Most Linux commands work, but some options differ, so check man pages."
        ],
        commands: [
          { label: "Copy command output to the clipboard", windows: "dir | clip", linux: "ls | xclip -selection clipboard", sona: "ls | xclip -selection clipboard", mac: "ls | pbcopy" },
          { label: "Search files by content and name", windows: "findstr /s /i \"word\" *", linux: "grep -rn \"word\" .", sona: "grep -rn \"word\" .", mac: "mdfind \"word\"" }
        ]
      },
      {
        id: "mac-course-files-3",
        title: "Homebrew and Developer Tools",
        duration: "6 min",
        body: "macOS has no built-in package manager for command line tools, so most Mac users install Homebrew from brew.sh. First install Apple's Command Line Tools with xcode-select --install, which brings git, make, and compilers. On Apple silicon Macs Homebrew lives in /opt/homebrew; on Intel Macs it uses /usr/local.\n\nbrew search finds packages, brew install adds a command line tool such as wget or ffmpeg, and brew install --cask installs a full desktop app such as VLC or Firefox. brew update refreshes the list of packages, brew upgrade updates everything you installed, brew list shows what you have, and brew uninstall removes something. brew doctor checks for common setup problems. Homebrew is to the Mac what apt is to Ubuntu, winget is to Windows, and nix profile is to Sona. Install only what you need, and read what a formula does before you install it.",
        takeaways: [
          "Run xcode-select --install first to get git and compilers.",
          "brew install adds tools; brew install --cask adds desktop apps; brew upgrade updates them.",
          "Homebrew lives in /opt/homebrew on Apple silicon and /usr/local on Intel Macs."
        ],
        commands: [
          { label: "Update every installed package", windows: "winget upgrade --all", linux: "sudo apt update && sudo apt upgrade", sona: "nix profile upgrade --all", mac: "brew update && brew upgrade" },
          { label: "Install developer tools", windows: "winget install Git.Git", linux: "sudo apt install build-essential git", sona: "nix-shell -p git gcc", mac: "xcode-select --install" }
        ]
      }
    ],
    quiz: [
      { id: "mc2-q1", q: "Where is your home folder on a Mac?", choices: ["C:\\Users\\name", "/Users/name", "/home/name", "/Applications"], answer: 1, explain: "macOS keeps home folders in /Users; Linux uses /home." },
      { id: "mc2-q2", q: "Which Finder shortcut opens Go to Folder so you can type a path?", choices: ["Command+Shift+G", "Command+Q", "Control+L", "Command+F5"], answer: 0, explain: "Command+Shift+G opens Go to Folder." },
      { id: "mc2-q3", q: "What is the default shell in Terminal since macOS Catalina?", choices: ["PowerShell", "zsh", "fish", "CMD"], answer: 1, explain: "Apple switched the default shell from Bash to zsh in Catalina." },
      { id: "mc2-q4", q: "Which Mac command sends text to the clipboard?", choices: ["clip", "pbcopy", "xclip", "copy-con"], answer: 1, explain: "pbcopy copies standard input to the clipboard; pbpaste pastes it." },
      { id: "mc2-q5", q: "Which Homebrew command installs a desktop app such as VLC?", choices: ["brew install --cask vlc", "brew doctor vlc", "apt install vlc", "open vlc"], answer: 0, explain: "Casks install full desktop apps; plain brew install adds command line tools." },
      { id: "mc2-q6", q: "What should you install before Homebrew on a new Mac?", choices: ["Windows", "The Command Line Tools (xcode-select --install)", "A second monitor", "Flatpak"], answer: 1, explain: "Homebrew needs Apple's Command Line Tools for git and compilers." }
    ]
  },
  {
    id: "mac-course-support",
    number: 20,
    level: "mac-course",
    platform: "Mac",
    title: "Mac Course 3: Backups, Security, and Mac Support",
    summary: "Back up with Time Machine, protect a Mac with FileVault, Gatekeeper, and the firewall, and fix problems with Activity Monitor, logs, and Recovery.",
    lectures: [
      {
        id: "mac-course-support-1",
        title: "Time Machine and iCloud",
        duration: "6 min",
        body: "Time Machine is the Mac's built-in backup. Plug in an external drive, open System Settings, General, Time Machine, and add the drive as a backup disk. From then on it backs up every hour, keeping hourly copies for a day, daily copies for a month, and weekly copies until the drive fills. You can restore one file, a whole folder, or the entire Mac from Recovery or with Migration Assistant on a new Mac.\n\nIn Terminal, tmutil startbackup starts a backup now, tmutil latestbackup shows the newest one, and tmutil listbackups lists them all. iCloud Drive keeps Desktop and Documents in sync across Apple devices, but sync is not a backup: delete a file on one device and it disappears from the others. Follow the 3-2-1 rule here too: three copies, on two kinds of storage, with one away from home. The same idea applies on Sona with rsync, git, and system generations.",
        takeaways: [
          "Time Machine backs up hourly to an external drive and can restore a file or a whole Mac.",
          "tmutil startbackup and tmutil listbackups control backups from Terminal.",
          "iCloud sync is not a backup; follow the 3-2-1 rule on every system."
        ],
        commands: [
          { label: "Start a backup now", windows: "wbadmin start backup (or File History)", linux: "rsync -avh ~/ /media/backup/home/", sona: "rsync -avh ~/ /run/media/$USER/backup/home/", mac: "tmutil startbackup" },
          { label: "List backups", windows: "wbadmin get versions", linux: "ls /media/backup", sona: "ls /run/media/$USER/backup", mac: "tmutil listbackups" }
        ]
      },
      {
        id: "mac-course-support-2",
        title: "Mac Security: FileVault, Gatekeeper, Firewall, and Passwords",
        duration: "7 min",
        body: "FileVault encrypts the whole drive, so a lost or stolen Mac does not give away your files. Turn it on in System Settings, Privacy and Security, and store the recovery key somewhere safe; fdesetup status tells you whether it is on. Gatekeeper checks that downloaded apps are signed and checked by Apple before they open. If an app is blocked, you can allow it in Privacy and Security, but only when you trust where it came from. spctl --status shows whether Gatekeeper is on.\n\nThe built-in firewall, in System Settings, Network, Firewall, blocks unwanted incoming connections. Saved passwords and passkeys live in the Keychain, and newer macOS versions have a Passwords app that shows them. Privacy and Security also controls which apps may use the microphone, camera, files, and Accessibility; screen readers, automation tools, and remote help apps need the Accessibility permission to work. Keep macOS updated, use a strong login password, and turn on two-factor authentication for your Apple Account.",
        takeaways: [
          "FileVault encrypts the drive; keep the recovery key safe and check with fdesetup status.",
          "Gatekeeper blocks unsigned apps; the firewall blocks unwanted incoming connections.",
          "Privacy and Security controls microphone, camera, files, and Accessibility permissions."
        ],
        commands: [
          { label: "Check drive encryption", windows: "manage-bde -status", linux: "lsblk -f (look for crypto_LUKS)", sona: "lsblk -f (look for crypto_LUKS)", mac: "fdesetup status" },
          { label: "Check the firewall", windows: "Get-NetFirewallProfile", linux: "sudo ufw status (or firewall-cmd --state)", sona: "sudo iptables -L -n (or sudo nft list ruleset)", mac: "/usr/libexec/ApplicationFirewall/socketfilterfw --getglobalstate" }
        ]
      },
      {
        id: "mac-course-support-3",
        title: "Fixing Mac Problems: Activity Monitor, Logs, Safe Mode, and Recovery",
        duration: "7 min",
        body: "When a Mac is slow, open Activity Monitor from Spotlight. Its CPU, Memory, Energy, Disk, and Network tabs list what each app uses; the Memory tab's Memory Pressure tells you whether the Mac needs more RAM or fewer open apps. In Terminal, top -o cpu lists the busiest processes. Console, or log show --last 1h in Terminal, shows system logs, and launchctl list shows background services, which macOS runs with launchd instead of systemd.\n\nIf a Mac will not start normally, try Safe Mode, which loads only essential software. On Apple silicon, shut down, hold the power button until startup options appear, select the disk, hold Shift, and choose Continue in Safe Mode; on Intel Macs, hold Shift while starting. macOS Recovery can reinstall macOS, restore from Time Machine, and run Disk Utility First Aid. Reach it on Apple silicon by holding the power button at startup and choosing Options, or on Intel by holding Command+R. Apple silicon Macs run Windows and Linux in virtual machines such as UTM or Parallels.",
        takeaways: [
          "Activity Monitor shows CPU, memory pressure, energy, disk, and network use per app.",
          "log show and Console read logs; launchctl manages launchd background services.",
          "Safe Mode and macOS Recovery (power button on Apple silicon, Command+R on Intel) fix startup problems."
        ],
        commands: [
          { label: "Show the busiest processes", windows: "Ctrl+Shift+Esc (Task Manager)", linux: "top", sona: "top (or htop)", mac: "top -o cpu" },
          { label: "Check and repair a drive", windows: "chkdsk C: /scan", linux: "sudo fsck /dev/sdX1 (unmounted)", sona: "sudo fsck /dev/sdX1 (unmounted)", mac: "diskutil verifyVolume /" }
        ]
      }
    ],
    quiz: [
      { id: "mc3-q1", q: "How often does Time Machine back up by default?", choices: ["Once a year", "Every hour", "Only when you shut down", "Never by itself"], answer: 1, explain: "Time Machine makes hourly backups to the chosen backup disk." },
      { id: "mc3-q2", q: "Why is iCloud Drive sync not a real backup?", choices: ["It is too slow", "Deleting a file on one device deletes it everywhere", "It only stores music", "It needs a printer"], answer: 1, explain: "Sync mirrors changes, including mistakes; backups keep older versions." },
      { id: "mc3-q3", q: "What does FileVault do?", choices: ["Speeds up Wi-Fi", "Encrypts the whole drive", "Backs up to iCloud", "Installs apps"], answer: 1, explain: "FileVault is full-disk encryption; check it with fdesetup status." },
      { id: "mc3-q4", q: "Which macOS feature blocks downloaded apps that are not signed and checked by Apple?", choices: ["Gatekeeper", "Spotlight", "Dock", "Rotor"], answer: 0, explain: "Gatekeeper verifies app signatures and notarization before opening." },
      { id: "mc3-q5", q: "What does macOS use instead of systemd to run background services?", choices: ["cron only", "launchd (controlled with launchctl)", "Task Scheduler", "Flatpak"], answer: 1, explain: "launchd starts and manages services on macOS." },
      { id: "mc3-q6", q: "How do you reach macOS Recovery on an Apple silicon Mac?", choices: ["Hold Command+R", "Hold the power button at startup and choose Options", "Press F8", "Hold Escape"], answer: 1, explain: "Apple silicon uses the power button; Command+R is for Intel Macs." }
    ]
  }
);

FLASHCARDS.push(
  { id: "fc-37", deck: "Linux Course", front: "Find Your Distro", back: "cat /etc/os-release names the distribution; uname -r shows the kernel version." },
  { id: "fc-38", deck: "Linux Course", front: "Install on Any Distro", back: "apt install (Debian, Ubuntu), dnf install (Fedora), pacman -S (Arch), nix profile add or Sona Manager (Sona)." },
  { id: "fc-39", deck: "Linux Course", front: "Permission Numbers", back: "Read 4, write 2, execute 1. 755 for programs, 644 for normal files, 600 for private files. Avoid 777." },
  { id: "fc-40", deck: "Linux Course", front: "Errors Since Boot", back: "journalctl -b -p err lists errors since this boot; journalctl -b -1 shows the boot before." },
  { id: "fc-41", deck: "Mac Course", front: "VoiceOver Basics", back: "Command+F5 toggles VoiceOver. VO is Control+Option. VO+arrows move, VO+Space activates, VO+U opens the Rotor." },
  { id: "fc-42", deck: "Mac Course", front: "Spotlight and Force Quit", back: "Command+Space opens Spotlight. Command+Option+Escape opens Force Quit. Command+Q quits an app." },
  { id: "fc-43", deck: "Mac Course", front: "Homebrew", back: "brew install for tools, brew install --cask for apps, brew update && brew upgrade to update everything." },
  { id: "fc-44", deck: "Mac Course", front: "Time Machine", back: "Hourly backups to an external drive. tmutil startbackup starts one now; tmutil listbackups lists them." }
);

var getModule = function (id) {
  for (var i = 0; i < MODULES.length; i++) {
    if (MODULES[i].id === id) return MODULES[i];
  }
  return null;
};

var checkLabCommand = function (task, input) {
  if (!task || !input) return false;
  var norm = String(input).trim().replace(/\s+/g, " ").toLowerCase();
  if (!norm) return false;
  for (var i = 0; i < task.accepted.length; i++) {
    if (norm === String(task.accepted[i]).trim().replace(/\s+/g, " ").toLowerCase()) {
      return true;
    }
  }
  return false;
};

var computeProgress = function (state) {
  state = state || {};
  var doneLectures = state.completedLectures || {};
  var quizScores = state.quizScores || {};
  var doneLabs = state.completedLabs || {};
  var doneDecks = state.completedDecks || {};

  var totalLectures = 0;
  var completedLectures = 0;
  var passedModules = 0;
  for (var i = 0; i < MODULES.length; i++) {
    var m = MODULES[i];
    totalLectures += m.lectures.length;
    for (var j = 0; j < m.lectures.length; j++) {
      if (doneLectures[m.lectures[j].id]) completedLectures++;
    }
    var score = quizScores[m.id];
    if (typeof score === "number" && score >= 70) passedModules++;
  }

  var totalLabs = LAB_TASKS.length;
  var completedLabs = 0;
  for (var k = 0; k < LAB_TASKS.length; k++) {
    if (doneLabs[LAB_TASKS[k].id]) completedLabs++;
  }

  var deckNames = [];
  for (var d = 0; d < FLASHCARDS.length; d++) {
    if (deckNames.indexOf(FLASHCARDS[d].deck) === -1) deckNames.push(FLASHCARDS[d].deck);
  }
  var completedDecks = 0;
  for (var n = 0; n < deckNames.length; n++) {
    if (doneDecks[deckNames[n]]) completedDecks++;
  }

  var itBest = typeof state.itBestScore === "number" ? state.itBestScore : 0;
  var itPassed = itBest >= 80;

  var totalTasks = totalLectures + MODULES.length + totalLabs + deckNames.length;
  var doneTasks = completedLectures + passedModules + completedLabs + completedDecks;
  var percent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  var certificateUnlocked = (passedModules === MODULES.length) || (percent >= 80 && itPassed);

  return {
    totalLectures: totalLectures,
    completedLectures: completedLectures,
    totalModules: MODULES.length,
    passedModules: passedModules,
    totalLabs: totalLabs,
    completedLabs: completedLabs,
    totalDecks: deckNames.length,
    completedDecks: completedDecks,
    itBestScore: itBest,
    itPassed: itPassed,
    aiDocsAnalyzed: Number(state.aiDocsAnalyzed || 0),
    totalTasks: totalTasks,
    doneTasks: doneTasks,
    percent: percent,
    certificateUnlocked: certificateUnlocked
  };
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    LEVELS: LEVELS,
    MODULES: MODULES,
    IT_QUESTIONS: IT_QUESTIONS,
    TRANSLATOR_ITEMS: TRANSLATOR_ITEMS,
    LAB_TASKS: LAB_TASKS,
    FLASHCARDS: FLASHCARDS,
    getModule: getModule,
    checkLabCommand: checkLabCommand,
    computeProgress: computeProgress
  };
}
