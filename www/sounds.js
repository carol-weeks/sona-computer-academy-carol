// SPDX-License-Identifier: AGPL-3.0-or-later
// Synthesized congratulatory and feedback sounds for Sona Computer Academy.
// Works in browsers/WebView (WebAudio), Node.js (tests), and GJS/Linux (WAV bytes).

var SOUND_RATE = 22050;

var SOUND_SYNTH = (function () {
  var R = SOUND_RATE;

  function tone(freq, dur, vol, kind, decay, fEnd) {
    vol = vol === undefined ? 0.3 : vol;
    kind = kind || "sine";
    decay = decay === undefined ? 5 : decay;
    var n = Math.max(1, Math.floor(R * dur));
    var out = new Float32Array(n);
    var ph = 0;
    var attack = Math.min(0.015, dur * 0.2);
    for (var i = 0; i < n; i++) {
      var t = i / R;
      var f = fEnd === undefined ? freq : freq + (fEnd - freq) * (i / n);
      ph += 2 * Math.PI * f / R;
      var s;
      if (kind === "tri") {
        s = (2 / Math.PI) * Math.asin(Math.sin(ph));
      } else if (kind === "square") {
        s = Math.sin(ph) >= 0 ? 0.45 : -0.45;
      } else if (kind === "bell") {
        s = Math.sin(ph) * 0.72 + Math.sin(2 * ph) * 0.22 + Math.sin(3 * ph) * 0.08;
      } else {
        s = Math.sin(ph) + 0.18 * Math.sin(2 * ph);
      }
      var env = Math.min(1, t / attack) * Math.exp(-t * decay) * Math.min(1, (dur - t) * 45);
      out[i] = s * env * vol;
    }
    return out;
  }

  function mix(parts) {
    var end = 0;
    for (var p = 0; p < parts.length; p++) {
      end = Math.max(end, Math.floor(parts[p][0] * R) + parts[p][1].length);
    }
    var buf = new Float32Array(end);
    for (var q = 0; q < parts.length; q++) {
      var off = Math.floor(parts[q][0] * R);
      var s = parts[q][1];
      for (var i = 0; i < s.length; i++) {
        buf[off + i] += s[i];
      }
    }
    for (var k = 0; k < buf.length; k++) {
      if (buf[k] > 0.95) buf[k] = 0.95;
      if (buf[k] < -0.95) buf[k] = -0.95;
    }
    return buf;
  }

  function arp(freqs, gap, dur, vol, kind, decay) {
    var parts = [];
    for (var i = 0; i < freqs.length; i++) {
      parts.push([i * gap, tone(freqs[i], dur, vol, kind, decay)]);
    }
    return mix(parts);
  }

  return { tone: tone, mix: mix, arp: arp };
})();

var SOUND_DEFS = (function () {
  var t = SOUND_SYNTH.tone;
  var m = SOUND_SYNTH.mix;
  var a = SOUND_SYNTH.arp;

  return {
    // Subtle navigation tick
    nav: function () {
      return m([[0, t(784, 0.055, 0.16, "sine", 42)]]);
    },
    // Bright ascending major triad for right quiz answers
    correct: function () {
      return a([523.25, 659.25, 783.99], 0.065, 0.22, 0.28, "bell", 8);
    },
    // Gentle low two-note prompt for incorrect answers
    wrong: function () {
      return m([
        [0.0, t(293.66, 0.16, 0.24, "tri", 10, 261.63)],
        [0.14, t(261.63, 0.22, 0.22, "sine", 8, 220.0)]
      ]);
    },
    // Cheerful 4-note congratulatory jingle for finishing a lecture, lab, or deck
    task_complete: function () {
      return m([
        [0.0, t(523.25, 0.18, 0.25, "bell", 7)],
        [0.09, t(659.25, 0.18, 0.25, "bell", 7)],
        [0.18, t(783.99, 0.18, 0.26, "bell", 7)],
        [0.28, t(1046.5, 0.42, 0.30, "bell", 4.5)],
        [0.28, t(523.25, 0.42, 0.16, "tri", 4.5)]
      ]);
    },
    // Celebratory arpeggio fanfare with warm chord finish for passing a module
    module_complete: function () {
      return m([
        [0.0, t(523.25, 0.16, 0.24, "bell", 7)],
        [0.09, t(659.25, 0.16, 0.24, "bell", 7)],
        [0.18, t(783.99, 0.16, 0.24, "bell", 7)],
        [0.27, t(880.0, 0.18, 0.24, "bell", 7)],
        [0.37, t(1046.5, 0.58, 0.28, "bell", 3.5)],
        [0.37, t(523.25, 0.58, 0.16, "tri", 3.5)],
        [0.37, t(659.25, 0.58, 0.14, "tri", 3.5)],
        [0.37, t(783.99, 0.58, 0.14, "tri", 3.5)]
      ]);
    },
    // Full multi-bar triumphant victory fanfare for completing the course or passing IT Pro Exam
    course_complete: function () {
      return m([
        [0.0, t(523.25, 0.16, 0.22, "bell", 6)],
        [0.10, t(659.25, 0.16, 0.22, "bell", 6)],
        [0.20, t(783.99, 0.18, 0.24, "bell", 6)],
        [0.34, t(698.46, 0.16, 0.22, "bell", 6)],
        [0.44, t(880.0, 0.16, 0.22, "bell", 6)],
        [0.54, t(1046.5, 0.20, 0.24, "bell", 6)],
        [0.70, t(783.99, 0.16, 0.22, "bell", 6)],
        [0.80, t(987.77, 0.16, 0.22, "bell", 6)],
        [0.90, t(1174.66, 0.20, 0.24, "bell", 6)],
        [1.06, t(1046.5, 0.85, 0.30, "bell", 2.6)],
        [1.06, t(523.25, 0.85, 0.18, "tri", 2.6)],
        [1.06, t(659.25, 0.85, 0.15, "tri", 2.6)],
        [1.06, t(783.99, 0.85, 0.15, "tri", 2.6)],
        [1.06, t(1318.51, 0.85, 0.12, "sine", 2.6)]
      ]);
    }
  };
})();

var SOUND_NAMES = Object.keys(SOUND_DEFS);

var makeSound = function (name) {
  return SOUND_DEFS[name] ? SOUND_DEFS[name]() : null;
};

var wavBytes = function (samples) {
  var n = samples.length;
  var buf = new Uint8Array(44 + n * 2);
  var v = new DataView(buf.buffer);
  function putStr(offset, str) {
    for (var i = 0; i < str.length; i++) {
      buf[offset + i] = str.charCodeAt(i);
    }
  }
  putStr(0, "RIFF");
  v.setUint32(4, 36 + n * 2, true);
  putStr(8, "WAVE");
  putStr(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, SOUND_RATE, true);
  v.setUint32(28, SOUND_RATE * 2, true);
  v.setUint16(32, 2, true);
  v.setUint16(34, 16, true);
  putStr(36, "data");
  v.setUint32(40, n * 2, true);
  for (var i = 0; i < n; i++) {
    var clamped = Math.max(-1, Math.min(1, samples[i]));
    v.setInt16(44 + i * 2, Math.round(clamped * 30000), true);
  }
  return buf;
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SOUND_RATE: SOUND_RATE,
    SOUND_NAMES: SOUND_NAMES,
    makeSound: makeSound,
    wavBytes: wavBytes
  };
}
