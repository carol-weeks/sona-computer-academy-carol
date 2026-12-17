// SPDX-License-Identifier: AGPL-3.0-or-later
// Offline AI File/Document Reader, Analyzer, Quiz Generator, and Course Tutor
// for Sona Computer Academy. Works in WebView/Electron, Node.js, and GJS.

var AI_SAMPLES = [
  {
    id: "sample-sona-nix",
    name: "sample-sona-configuration.nix",
    label: "Sona Config",
    content: [
      "{ config, pkgs, ... }:",
      "{",
      "  boot.loader.systemd-boot.enable = true;",
      "  boot.loader.efi.canTouchEfiVariables = true;",
      "  # Prevent VMware vmmon conflict with FRED, IBT, and early KVM locking on Panther Lake:",
      "  boot.kernelParams = [ \"clearcpuid=fred\" \"ibt=off\" \"kvm.enable_virt_at_load=0\" ];",
      "  services.pipewire.enable = true;",
      "  services.pipewire.pulse.enable = true;",
      "  environment.systemPackages = with pkgs; [ android-tools git ];",
      "}"
    ].join("\n")
  },
  {
    id: "sample-errors-log",
    name: "sample-system-errors.log",
    label: "Error Log",
    content: [
      "2026-12-10 14:20:01 INFO NetworkManager: eth0 link up via DHCP",
      "2026-12-10 14:20:03 ERROR dns-resolver: failed to lookup github.com (ping 1.1.1.1 succeeded)",
      "2026-12-10 14:21:10 WARN systemd: speech-dispatcher.service restarted after audio sink change",
      "2026-12-10 14:22:05 ERROR shell: ./backup.sh: Permission denied (needs chmod +x)",
      "2026-12-10 14:25:18 ERROR adb: INSTALL_FAILED_UPDATE_INCOMPATIBLE signing key mismatch",
      "2026-12-10 14:26:02 INFO wpctl status: PipeWire analog output active"
    ].join("\n")
  },
  {
    id: "sample-windows-ps1",
    name: "sample-windows-maintenance.ps1",
    label: "Windows Script",
    content: [
      "# Windows IT Support Health & Network Repair Script",
      "Write-Output 'Checking system files and image health...'",
      "DISM /Online /Cleanup-Image /RestoreHealth",
      "sfc /scannow",
      "ipconfig /flushdns",
      "Get-FileHash C:\\Users\\Josh\\Downloads\\Windows11.iso -Algorithm SHA256",
      "winget upgrade --all"
    ].join("\n")
  }
];

var AI_KNOWLEDGE = (function () {
  var COMMANDS = [
    { key: "nixos-rebuild", title: "nixos-rebuild", desc: "Builds and activates NixOS/Sona OS configurations ('boot' prepares next boot safely; 'switch' activates live)." },
    { key: "boot.kernelparams", title: "boot.kernelParams", desc: "Passes Linux kernel boot options in /etc/nixos/configuration.nix (such as clearcpuid=fred, ibt=off, or kvm.enable_virt_at_load=0)." },
    { key: "clearcpuid", title: "clearcpuid", desc: "Linux kernel parameter that masks a CPU capability flag (e.g., clearcpuid=fred disables Intel FRED)." },
    { key: "ibt=off", title: "ibt=off", desc: "Disables Linux kernel Indirect Branch Tracking when out-of-tree modules like VMware vmmon require compatibility." },
    { key: "kvm.enable_virt_at_load", title: "kvm.enable_virt_at_load=0", desc: "Prevents kvm_intel from locking VT-x at module load so VMware Workstation can run without colliding." },
    { key: "systemctl", title: "systemctl", desc: "Inspects and controls systemd background services (use --user for PipeWire or user services)." },
    { key: "journalctl", title: "journalctl", desc: "Queries systemd system and previous-boot logs (-b 0 -p err for errors, -b -1 for the previous boot)." },
    { key: "chmod", title: "chmod", desc: "Changes Linux file permissions (+x makes scripts executable; 600 secures private keys; avoid 777)." },
    { key: "sudo", title: "sudo", desc: "Runs a single command with elevated administrator (root) privileges." },
    { key: "ipconfig", title: "ipconfig", desc: "Displays or refreshes Windows TCP/IP, gateway, DHCP, and DNS cache (/all, /flushdns, /renew)." },
    { key: "dism", title: "DISM", desc: "Repairs the Windows component store (/RestoreHealth) before running sfc /scannow." },
    { key: "sfc", title: "sfc /scannow", desc: "Windows System File Checker that verifies and restores protected OS files." },
    { key: "winget", title: "winget", desc: "Microsoft's built-in Windows command-line package manager for installing and upgrading apps." },
    { key: "adb", title: "adb (Android Debug Bridge)", desc: "Connects PC to Android devices/Waydroid (adb devices, adb install -r App.apk, adb shell dumpsys)." },
    { key: "nmcli", title: "nmcli", desc: "NetworkManager CLI for listing and joining Wi-Fi or Ethernet networks in plain text on Linux/Sona." },
    { key: "wpctl", title: "wpctl", desc: "PipeWire/WirePlumber CLI tool ('wpctl status' inspects audio sinks, sources, and volumes)." },
    { key: "spd-say", title: "spd-say", desc: "Sends a quick test utterance through Speech Dispatcher on Linux and Sona OS." },
    { key: "ssh", title: "ssh", desc: "Encrypted remote terminal login over TCP port 22 using keys or passwords." },
    { key: "git", title: "git", desc: "Version control tracking snapshots, branches, diffs, and GitHub pushes." },
    { key: "sha256sum", title: "sha256sum", desc: "Verifies file integrity on Linux using cryptographic SHA-256 checksums." },
    { key: "get-filehash", title: "Get-FileHash", desc: "PowerShell cmdlet verifying file checksums (e.g., SHA256) on Windows." },
    { key: "lsblk", title: "lsblk", desc: "Lists drives, partitions, filesystems, and mount points safely on Linux and Sona." },
    { key: "free", title: "free -h", desc: "Displays RAM and swap memory usage on Linux and Sona." },
    { key: "ss ", title: "ss", desc: "Modern Linux socket inspector (e.g., ss -tuln shows listening TCP and UDP ports)." },
    { key: "netstat", title: "netstat", desc: "Displays network connections and listening ports with PIDs (netstat -ano on Windows)." },
    { key: "vmrun", title: "vmrun", desc: "VMware Workstation CLI for starting, listing, and managing virtual machines." },
    { key: "pipewire", title: "PipeWire", desc: "Modern Linux audio/video server used on Sona OS for desktop audio and speech output." },
    { key: "talkback", title: "TalkBack", desc: "Android's built-in screen reader providing spoken feedback and touch exploration." },
    { key: "linda", title: "Linda", desc: "Sona OS's built-in screen reader working with Speech Dispatcher and PipeWire." },
    { key: "nvda", title: "NVDA", desc: "Free open-source screen reader for Windows supporting Narrator-free keyboard mastery." }
  ];

  var SECURITY_RULES = [
    { rx: /-----begin [a-z ]*private key-----/i, level: "High Risk", msg: "Private cryptographic key detected! Never upload or commit private keys to public repositories or external AI sites." },
    { rx: /(password|passwd|api[_-]?key|secret|token)\s*[:=]\s*['"]?[^\s'"]{4,}/i, level: "Warning", msg: "Possible hardcoded password or API token found. Move secrets to protected environment files or keystores with chmod 600." },
    { rx: /\bgh[pousr]_[A-Za-z0-9_]{12,}/, level: "High Risk", msg: "GitHub personal access token pattern detected. Revoke and keep tokens out of plain documents." },
    { rx: /\bchmod\s+777\b/i, level: "Warning", msg: "'chmod 777' grants read/write/execute permission to everyone! Use 755 for shared folders/scripts or 600 for private files." },
    { rx: /\brm\s+-rf\s+\/(\s|$|\*)/i, level: "High Risk", msg: "Extremely destructive 'rm -rf /' pattern detected. Never run root-level recursive deletion!" },
    { rx: /release\.keystore(\.password)?/i, level: "Note", msg: "References an Android release keystore. Keep keystore files out of Git (.gitignore) and backed up securely." }
  ];

  var ERROR_PATTERNS = /\b(error|failed|failure|fatal|panic|denied|exception|warn|warning|incompatible|crash|timeout|unreachable|not found)\b/i;

  return { COMMANDS: COMMANDS, SECURITY_RULES: SECURITY_RULES, ERROR_PATTERNS: ERROR_PATTERNS };
})();

function detectDocType(filename, text) {
  var name = String(filename || "").toLowerCase();
  var lower = String(text || "").toLowerCase();
  if (name.endsWith(".nix") || lower.indexOf("nixos-rebuild") !== -1 || lower.indexOf("boot.kernelparams") !== -1 || lower.indexOf("environment.systempackages") !== -1) {
    return "NixOS / Sona OS Configuration";
  }
  if (name.endsWith(".vmx") || lower.indexOf("guestos") !== -1 || lower.indexOf("virtualhw.version") !== -1) {
    return "VMware Virtual Machine Config";
  }
  if (name.endsWith(".ps1") || name.endsWith(".bat") || name.endsWith(".cmd") || lower.indexOf("dism ") !== -1 || lower.indexOf("sfc /scannow") !== -1 || lower.indexOf("get-filehash") !== -1) {
    return "Windows PowerShell / Batch Script";
  }
  if (name.endsWith(".sh") || lower.indexOf("#!/usr/bin/env bash") !== -1 || lower.indexOf("#!/bin/bash") !== -1) {
    return "Linux / Sona Bash Shell Script";
  }
  if (name.endsWith(".log") || /\b(error|warn|info|kernel:|systemd)\b/i.test(text || "")) {
    return "System or Application Diagnostic Log";
  }
  if (name.endsWith(".json") || /^\s*[\[{]/.test(text || "")) {
    return "JSON Structured Data File";
  }
  if (name.endsWith(".js") || name.endsWith(".py") || name.endsWith(".java") || name.endsWith(".c")) {
    return "Source Code File";
  }
  return "Markdown or Plain-Text Document";
}

function getCourseDataRef(courseApi) {
  if (courseApi && courseApi.MODULES) return courseApi;
  if (typeof MODULES !== "undefined") {
    return {
      MODULES: MODULES,
      IT_QUESTIONS: typeof IT_QUESTIONS !== "undefined" ? IT_QUESTIONS : [],
      TRANSLATOR_ITEMS: typeof TRANSLATOR_ITEMS !== "undefined" ? TRANSLATOR_ITEMS : [],
      LAB_TASKS: typeof LAB_TASKS !== "undefined" ? LAB_TASKS : [],
      FLASHCARDS: typeof FLASHCARDS !== "undefined" ? FLASHCARDS : []
    };
  }
  return { MODULES: [], IT_QUESTIONS: [], TRANSLATOR_ITEMS: [], LAB_TASKS: [], FLASHCARDS: [] };
}

var analyzeDocument = function (filename, content, courseApi) {
  var raw = String(content || "");
  var trimmed = raw.trim();
  if (!trimmed) {
    return {
      empty: true,
      filename: filename || "untitled.txt",
      docType: "Empty Document",
      stats: { lines: 0, words: 0, bytes: 0 },
      summary: "No document text provided yet. Open a file, pick a sample, or paste text to analyze.",
      errors: [],
      security: [],
      commands: [],
      relatedModules: [],
      quiz: [],
      readAloudText: "No document text provided yet."
    };
  }

  var lines = raw.split(/\r?\n/);
  var words = trimmed.split(/\s+/).length;
  var bytes = raw.length;
  var docType = detectDocType(filename, raw);

  // Extract errors & warnings
  var errors = [];
  for (var i = 0; i < lines.length && errors.length < 6; i++) {
    if (AI_KNOWLEDGE.ERROR_PATTERNS.test(lines[i])) {
      errors.push({ line: i + 1, text: lines[i].trim().slice(0, 140) });
    }
  }

  // Extract security checks
  var security = [];
  for (var s = 0; s < AI_KNOWLEDGE.SECURITY_RULES.length; s++) {
    var rule = AI_KNOWLEDGE.SECURITY_RULES[s];
    if (rule.rx.test(raw)) {
      security.push({ level: rule.level, msg: rule.msg });
    }
  }

  // Detect commands & technologies
  var lower = raw.toLowerCase();
  var commands = [];
  for (var c = 0; c < AI_KNOWLEDGE.COMMANDS.length && commands.length < 10; c++) {
    var item = AI_KNOWLEDGE.COMMANDS[c];
    if (lower.indexOf(item.key) !== -1) {
      commands.push({ title: item.title, desc: item.desc });
    }
  }

  // Match related modules
  var ref = getCourseDataRef(courseApi);
  var modScores = [];
  for (var m = 0; m < ref.MODULES.length; m++) {
    var mod = ref.MODULES[m];
    var score = 0;
    var hay = (mod.title + " " + mod.summary + " " + mod.platform + " " + mod.lectures.map(function (l) { return l.title + " " + l.body; }).join(" ")).toLowerCase();
    for (var cm = 0; cm < commands.length; cm++) {
      if (hay.indexOf(commands[cm].title.toLowerCase().split(" ")[0]) !== -1) score += 3;
    }
    if (docType.indexOf("Sona") !== -1 && hay.indexOf("sona") !== -1) score += 4;
    if (docType.indexOf("Windows") !== -1 && hay.indexOf("windows") !== -1) score += 4;
    if (errors.length > 0 && (mod.id === "admin-services" || mod.id === "it-troubleshooting" || mod.id === "it-pro-mindset-ai")) score += 3;
    if (security.length > 0 && (mod.id === "security" || mod.id === "it-pro-mindset-ai")) score += 4;
    if (score > 0) modScores.push({ mod: mod, score: score });
  }
  modScores.sort(function (a, b) { return b.score - a.score; });
  var relatedModules = modScores.slice(0, 3).map(function (x) {
    return { id: x.mod.id, number: x.mod.number, title: x.mod.title, platform: x.mod.platform };
  });
  if (relatedModules.length === 0 && ref.MODULES.length > 0) {
    relatedModules.push({ id: ref.MODULES[0].id, number: ref.MODULES[0].number, title: ref.MODULES[0].title, platform: ref.MODULES[0].platform });
  }

  // Plain-English summary
  var summaryParts = [];
  summaryParts.push((filename || "This document") + " looks like a " + docType + " (" + lines.length + " lines, " + words + " words).");
  if (commands.length > 0) {
    summaryParts.push("Detected key tools and concepts: " + commands.slice(0, 5).map(function (x) { return x.title; }).join(", ") + ".");
  }
  if (errors.length > 0) {
    summaryParts.push("Found " + errors.length + " error or warning line(s) needing review (first at line " + errors[0].line + ").");
  } else {
    summaryParts.push("No error or crash keywords stood out in this text.");
  }
  if (security.length > 0) {
    summaryParts.push("Security alert: " + security[0].msg);
  } else {
    summaryParts.push("No obvious secrets or dangerous chmod 777 / root wipe patterns detected.");
  }
  var summary = summaryParts.join(" ");

  // Auto-generate 3 to 5 custom quiz questions tied to this document
  var quiz = [];
  quiz.push({
    id: "ai-doc-q1",
    q: "Based on the AI document scan, what kind of file is " + (filename || "this document") + "?",
    choices: [docType, "Audio MP3 Playlist", "Compiled JPEG Photo", "Hardware BIOS ROM Chip"],
    answer: 0,
    explain: "The file structure and keywords identify it as a " + docType + "."
  });

  if (commands.length > 0) {
    var topCmd = commands[0];
    quiz.push({
      id: "ai-doc-q2",
      q: "In this document, what does '" + topCmd.title + "' do?",
      choices: [topCmd.desc, "Formats every USB drive immediately", "Disables all screen readers permanently", "Turns off monitor brightness"],
      answer: 0,
      explain: topCmd.title + ": " + topCmd.desc
    });
  }

  if (errors.length > 0) {
    quiz.push({
      id: "ai-doc-q3",
      q: "The document mentions an issue around line " + errors[0].line + " (\"" + errors[0].text.slice(0, 65) + "\"). What is the right IT Pro first step?",
      choices: [
        "Verify the failing layer/log carefully and address the exact permission, DNS, or key mismatch shown",
        "Ignore the log and delete the operating system",
        "Run chmod 777 on the whole disk",
        "Reboot 10 times without checking logs"
      ],
      answer: 0,
      explain: "IT pros read the exact error line first to pinpoint permissions, DNS, or signing mismatches before editing."
    });
  } else {
    quiz.push({
      id: "ai-doc-q3",
      q: "Before applying a configuration or script like this to a live computer, what should an IT engineer do first?",
      choices: [
        "Back up the existing config, review diff changes, and verify in a test or boot entry",
        "Paste all private keys into a public chat",
        "Skip testing and disable backups",
        "Delete System32 or /etc/nixos"
      ],
      answer: 0,
      explain: "Keeping a backup/rollback path and verifying diffs prevents surprises."
    });
  }

  if (security.length > 0) {
    quiz.push({
      id: "ai-doc-q4",
      q: "Why did the AI security scanner raise a flag on this document?",
      choices: [
        security[0].msg,
        "Because plain text uses too many spaces",
        "Because the file has fewer than 10,000 lines",
        "Because comments start with #"
      ],
      answer: 0,
      explain: security[0].msg
    });
  } else {
    quiz.push({
      id: "ai-doc-q4",
      q: "If this document contained a private key or 'chmod 777', what should you do?",
      choices: [
        "Keep private keys out of public Git/clouds and use tight permissions like 600 instead of 777",
        "Publish the private key on social media",
        "Apply chmod 777 to every file",
        "Turn off the firewall"
      ],
      answer: 0,
      explain: "Private secrets belong offline with tight owner permissions (chmod 600), never world-writable 777."
    });
  }

  var readAloudText = summary +
    (commands.length ? " Key commands: " + commands.map(function (x) { return x.title + ": " + x.desc; }).join(" ") : "") +
    (errors.length ? " Flagged lines: " + errors.map(function (e) { return "Line " + e.line + ": " + e.text; }).join(" ") : "");

  return {
    empty: false,
    filename: filename || "pasted-notes.txt",
    docType: docType,
    stats: { lines: lines.length, words: words, bytes: bytes },
    summary: summary,
    errors: errors,
    security: security,
    commands: commands,
    relatedModules: relatedModules,
    quiz: quiz,
    readAloudText: readAloudText
  };
};

var answerQuestion = function (question, docAnalysis, rawText, courseApi) {
  var q = String(question || "").trim();
  if (!q) return "Type or ask a question about the opened file, Windows, Linux, Sona OS, or IT Support.";
  var ql = q.toLowerCase();
  var doc = docAnalysis && !docAnalysis.empty ? docAnalysis : null;

  // Document-focused answers first
  if (doc) {
    if (/\b(summar|what is this|overview|about this|what does this file|explain this file)\b/.test(ql)) {
      return doc.summary;
    }
    if (/\b(error|warn|fail|crash|bug|problem|issue|wrong)\b/.test(ql)) {
      if (doc.errors.length === 0) return "No error or warning lines were detected in " + doc.filename + ".";
      return "Found " + doc.errors.length + " flagged line(s) in " + doc.filename + ": " +
        doc.errors.map(function (e) { return "Line " + e.line + ": " + e.text; }).join(" | ");
    }
    if (/\b(secur|safe|risk|password|secret|key|777|danger)\b/.test(ql)) {
      if (doc.security.length === 0) return "No risky patterns or hardcoded secrets were detected in " + doc.filename + ".";
      return "Security findings in " + doc.filename + ": " +
        doc.security.map(function (s) { return s.level + ": " + s.msg; }).join(" | ");
    }
    if (/\b(command|commands|tool|explain|what.*do)\b/.test(ql) && doc.commands.length > 0 && ql.indexOf("update sona") === -1) {
      return "Commands found in " + doc.filename + ": " +
        doc.commands.map(function (c) { return c.title + " (" + c.desc + ")"; }).join(" | ");
    }
    var lineMatch = /\bline\s+(\d+)\b/.exec(ql);
    if (lineMatch && rawText) {
      var ln = parseInt(lineMatch[1], 10);
      var allLines = String(rawText).split(/\r?\n/);
      if (ln >= 1 && ln <= allLines.length) {
        return "Line " + ln + " of " + doc.filename + " reads: " + allLines[ln - 1];
      }
      return doc.filename + " only has " + allLines.length + " lines.";
    }
  }

  // Specific high-value IT / Sona / Windows queries
  if (ql.indexOf("update sona") !== -1 || ql.indexOf("sona os") !== -1 && ql.indexOf("update") !== -1) {
    return "To update Sona OS permanently, run 'sudo nix flake update sona --flake /etc/nixos && sudo nixos-rebuild switch --flake /etc/nixos#sona' (or use 'sona update' / Sona Manager). Remember every rebuild preserves past generations in systemd-boot.";
  }

  // Search full curriculum (lectures, translator, flashcards, IT questions)
  var ref = getCourseDataRef(courseApi);
  var tokens = ql.replace(/[^a-z0-9_+.\- ]/g, " ").split(/\s+/).filter(function (w) {
    return w.length >= 3 && ["what", "how", "does", "this", "file", "with", "from", "that", "the", "and", "for", "about", "can", "you"].indexOf(w) === -1;
  });

  // Search matching lines inside raw document text if tokens appear
  if (doc && rawText && tokens.length > 0) {
    var docLines = String(rawText).split(/\r?\n/);
    var hits = [];
    for (var dl = 0; dl < docLines.length && hits.length < 3; dl++) {
      var lineLow = docLines[dl].toLowerCase();
      for (var tk = 0; tk < tokens.length; tk++) {
        if (lineLow.indexOf(tokens[tk]) !== -1) {
          hits.push("Line " + (dl + 1) + ": " + docLines[dl].trim());
          break;
        }
      }
    }
    if (hits.length > 0 && (ql.indexOf("file") !== -1 || ql.indexOf("doc") !== -1 || ql.indexOf("log") !== -1)) {
      return "In " + doc.filename + ", I found: " + hits.join(" | ");
    }
  }

  var bestScore = 0;
  var bestAnswer = "";

  // Check Translator items
  for (var t = 0; t < ref.TRANSLATOR_ITEMS.length; t++) {
    var tr = ref.TRANSLATOR_ITEMS[t];
    var trHay = (tr.task + " " + tr.windows + " " + tr.linux + " " + tr.sona + " " + tr.tip).toLowerCase();
    var ts = 0;
    for (var ti = 0; ti < tokens.length; ti++) if (trHay.indexOf(tokens[ti]) !== -1) ts += 2;
    if (ts > bestScore) {
      bestScore = ts;
      bestAnswer = tr.task + " — Windows: " + tr.windows + " | Linux: " + tr.linux + " | Sona OS: " + tr.sona + ". Tip: " + tr.tip;
    }
  }

  // Check Lectures
  for (var m = 0; m < ref.MODULES.length; m++) {
    var mod = ref.MODULES[m];
    for (var l = 0; l < mod.lectures.length; l++) {
      var lec = mod.lectures[l];
      var lHay = (mod.title + " " + lec.title + " " + lec.body + " " + lec.takeaways.join(" ")).toLowerCase();
      var ls = 0;
      for (var li = 0; li < tokens.length; li++) {
        if (lHay.indexOf(tokens[li]) !== -1) ls += (lec.title.toLowerCase().indexOf(tokens[li]) !== -1 ? 3 : 1);
      }
      if (ls > bestScore) {
        bestScore = ls;
        bestAnswer = "From Module " + mod.number + " (" + lec.title + "): " + lec.takeaways.join(" ") + " (Open Module " + mod.number + " in Courses for the full lecture.)";
      }
    }
  }

  if (bestScore > 0 && bestAnswer) return bestAnswer;
  if (doc) return doc.summary + " Try asking about errors, commands, security, or a specific line number.";
  return "Try opening a file or sample in AI Tutor, or ask specifically about Windows, Linux, Sona OS, permissions, networking, backups, or ADB.";
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    AI_SAMPLES: AI_SAMPLES,
    analyzeDocument: analyzeDocument,
    answerQuestion: answerQuestion
  };
}
