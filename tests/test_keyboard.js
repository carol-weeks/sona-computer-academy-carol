// SPDX-License-Identifier: AGPL-3.0-or-later
"use strict";
const assert = require("assert");
const K = require("../www/keyboard.js");
const A = require("../www/accounts.js");

// Every key is complete and can be found both ways.
assert(K.KEYS.length >= 100, "Expected at least 100 keys");
const ids = new Set(), codes = new Set(), evdevs = new Set();
for (const k of K.KEYS) {
  for (const f of ["id", "name", "group", "code", "where", "does", "why"]) assert(k[f], `${k.id} missing ${f}`);
  assert(Number.isInteger(k.evdev) && k.evdev > 0, `${k.id} needs an evdev number`);
  assert(K.KEY_GROUPS.some(g => g.id === k.group), `${k.id} has an unknown group`);
  assert(!ids.has(k.id) && !codes.has(k.code) && !evdevs.has(k.evdev), `${k.id} is duplicated`);
  ids.add(k.id); codes.add(k.code); evdevs.add(k.evdev);
  assert.strictEqual(K.findKeyByCode(k.code), k);
  assert.strictEqual(K.findKeyByHardware(k.evdev + 8), k);
}
for (const L of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") assert(K.findKeyByCode("Key" + L), "missing letter " + L);
for (let d = 0; d <= 9; d++) assert(K.findKeyByCode("Digit" + d), "missing digit " + d);
for (let f = 1; f <= 12; f++) assert(K.findKeyByCode("F" + f), "missing F" + f);
for (const c of ["Space", "Enter", "Backspace", "Tab", "Escape", "CapsLock", "ShiftLeft", "ControlLeft", "AltLeft", "MetaLeft", "ArrowUp", "Home", "Insert", "Delete", "NumLock", "Numpad5"]) assert(K.findKeyByCode(c), "missing " + c);
assert.strictEqual(K.findKeyByHardware(33 + 8).name, "F", "F is evdev 33");
assert.strictEqual(K.findKeyByHardware(57 + 8).name, "Space Bar", "Space is evdev 57");
assert.strictEqual(K.findKeyByCode("NoSuchKey"), null);
assert(K.describeKey(null).indexOf("not in the guide") !== -1);
assert(K.describeKey(K.getKey("key-j")).indexOf("bump") !== -1, "J mentions its bump");

// The tour visits every key once, starting with F and J.
assert.strictEqual(K.TOUR_ORDER.length, K.KEYS.length);
assert.strictEqual(new Set(K.TOUR_ORDER).size, K.KEYS.length);
assert.deepStrictEqual(K.TOUR_ORDER.slice(0, 2), ["key-f", "key-j"]);
assert(K.tourPrompt(0).indexOf("Key 1 of " + K.KEYS.length) === 0 && K.tourPrompt(0).indexOf("Press it now.") !== -1);
assert(K.tourPrompt(K.TOUR_ORDER.indexOf("key-insert")).indexOf("skip") !== -1, "optional keys can be skipped");

// Typing practice scoring.
for (const d of K.TYPING_DRILLS) assert(d.id && d.title && d.level && d.text && d.spoken, `drill ${d.id} incomplete`);
assert.strictEqual(new Set(K.TYPING_DRILLS.map(d => d.id)).size, K.TYPING_DRILLS.length);
let r = K.scoreTyping("asdf jkl", "asdf jkl", 6);
assert(r.perfect && r.accuracy === 100 && r.wpm === 16, JSON.stringify(r));
r = K.scoreTyping("asdf jkl", "asdg jkl", 6);
assert(r.errors === 1 && r.accuracy === 88 && r.firstWrong === 3);
assert(K.typingFeedback("asdf jkl", "asdg jkl", r).indexOf("it should be f, you typed g") !== -1);
r = K.scoreTyping("Hi there.", "Hi", 3);
assert(K.typingFeedback("Hi there.", "Hi", r).indexOf("stopped early") !== -1);
assert.strictEqual(K.scoreTyping("abc", "abc   ", 2).errors, 0, "trailing spaces do not count");

// Sentence lessons: 110 in 11 stages, simple to compound-complex and beyond.
assert.strictEqual(K.SENTENCE_STAGES.length, 11);
assert.strictEqual(K.SENTENCE_LESSONS.length, 110);
assert.deepStrictEqual(K.SENTENCE_STAGES.slice(0, 1).concat(K.SENTENCE_STAGES.slice(4, 8)).map(s => s.id), ["simple", "compound", "semicolons", "complex", "compound-complex"]);
assert(K.SENTENCE_STAGES.every(s => s.lines.length === 10 && s.name && s.about));
assert.strictEqual(new Set(K.SENTENCE_LESSONS.map(l => l.id)).size, 110);
assert.strictEqual(new Set(K.SENTENCE_LESSONS.map(l => l.text)).size, 110, "no repeated sentences");
const allIds = K.TYPING_DRILLS.concat(K.SENTENCE_LESSONS).map(d => d.id);
assert.strictEqual(new Set(allIds).size, allIds.length, "drill and lesson ids do not clash");
for (const l of K.SENTENCE_LESSONS) {
  assert(/^[A-Z"]/.test(l.text) && /[.?!"]$/.test(l.text), `${l.id} starts with a capital and ends with punctuation`);
  assert(/^[A-Za-z0-9 .,?!;:'"()@#$%&*\/_=+~|-]+$/.test(l.text), `${l.id} uses only keys on a US keyboard`);
  assert.strictEqual(K.getDrill(l.id), l);
  // Every punctuation mark in the sentence is named and located in its guide.
  for (const c of new Set(l.text.replace(/[A-Za-z0-9 ]/g, ""))) {
    const info = K.PUNCT_INFO[c];
    assert(info, `${l.id}: no guide for ${c}`);
    assert(l.guide.indexOf(info[0] + " (" + c + "): ") !== -1, `${l.id}: guide misses ${info[0]}`);
    assert(/(row|top left|above Enter)/.test(info[1]) && /finger/.test(info[1]), `${info[0]} says where the key is and which finger`);
  }
  assert(l.guide.indexOf("Capital letters: hold the Shift key") !== -1, `${l.id}: guide explains capitals`);
}
assert.strictEqual(K.getDrill("sentence-questions-1").guide.indexOf("Punctuation in this line: Question mark (?): hold Left Shift and press the Slash key"), 0);
assert(K.TYPING_DRILLS.every(d => d.guide), "warm-up drills have guides too");
assert.strictEqual(K.speakTyping("Josh's file is notes.txt, I think."), "capital Josh apostrophe s file is notes dot txt comma capital I think period");
assert.strictEqual(K.PRACTICE_SETS.length, 12);
assert.strictEqual(K.nextPracticeItem("drill-sentence").id, "sentence-simple-1", "warm-up leads into Stage 1");
assert.strictEqual(K.nextPracticeItem("sentence-simple-10").id, "sentence-lists-1", "each stage leads into the next");

// Typing scores and found keys travel with each learner's progress.
const p = A.newProgress("Carol");
assert.deepStrictEqual(p.typingScores, {});
assert.deepStrictEqual(p.keysFound, {});
const a = A.newProgress("Carol"); a.typingScores.d1 = { wpm: 20, accuracy: 90 }; a.keysFound["key-f"] = true;
const b = A.newProgress("Carol"); b.typingScores.d1 = { wpm: 15, accuracy: 98 }; b.typingScores.d2 = { wpm: 30, accuracy: 80 }; b.keysFound["key-j"] = true;
const m = A.mergeProgress(a, b);
assert.deepStrictEqual(m.typingScores.d1, { wpm: 15, accuracy: 98 }, "higher accuracy wins");
assert.deepStrictEqual(m.typingScores.d2, { wpm: 30, accuracy: 80 });
assert(m.keysFound["key-f"] && m.keysFound["key-j"]);
assert.deepStrictEqual(A.betterTyping({ wpm: 20, accuracy: 95 }, { wpm: 25, accuracy: 95 }), { wpm: 25, accuracy: 95 }, "same accuracy, faster wins");
assert(A.hasProgress({ keysFound: { "key-f": true } }));

console.log("KEYBOARD TESTS PASSED: " + K.KEYS.length + " keys, " + K.TYPING_DRILLS.length + " drills, " + K.SENTENCE_LESSONS.length + " sentence lessons.");
