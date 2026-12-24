// SPDX-License-Identifier: AGPL-3.0-or-later
"use strict";
const assert = require("assert");
const A = require("../www/achievements.js");
const C = require("../www/course_data.js");
const K = require("../www/keyboard.js");

const none = A.computeAchievements({});
assert.strictEqual(none.length, 40, "Expected 40 achievements");
assert.strictEqual(new Set(none.map(a => a.id)).size, none.length, "ids must be unique");
assert(none.every(a => !a.earned && a.name && a.desc && a.group && a.need >= 1), "nothing is earned at the start");
assert.strictEqual(A.achievementSummary({}), "You have earned 0 of 40 achievements.");
for (const lvl of C.LEVELS) assert(none.some(a => a.id === "level-" + lvl.id), "every level and course has an achievement: " + lvl.id);

// First lecture and a perfect quiz.
const st = { completedLectures: { "os-basics-1": true }, quizScores: { "os-basics": 100 } };
assert.deepStrictEqual(A.newAchievements([], st).map(a => a.id), ["first-lecture", "first-quiz", "perfect-quiz"]);
assert.deepStrictEqual(A.newAchievements(A.earnedAchievementIds(st), st), [], "nothing new the second time");
assert.strictEqual(A.achievementMessage(A.newAchievements([], { completedLectures: { x: true } })), "Achievement unlocked: First Steps. Finish your first lecture.");
assert(A.achievementMessage(A.newAchievements([], st)).indexOf("3 achievements unlocked") === 0);
assert.strictEqual(A.achievementMessage([]), "");

// Progress text for ones not earned yet.
const bw = A.computeAchievements({ completedLectures: { a: true, b: true, c: true } }).find(a => a.id === "lectures-10");
assert.strictEqual(A.achievementLine(bw), "Not yet: Bookworm. Finish 10 lectures. Progress: 3 of 10.");

// A whole course.
const linux = {};
C.MODULES.filter(m => m.level === "linux-course").forEach(m => { linux[m.id] = 80; });
assert(A.earnedAchievementIds({ quizScores: linux }).includes("level-linux-course"));
const almost = Object.assign({}, linux, { "linux-course-power": 60 });
assert(!A.earnedAchievementIds({ quizScores: almost }).includes("level-linux-course"), "a quiz under 70 percent does not count");

// Keyboard and typing.
const home = {};
K.KEYS.filter(k => k.group === "home").forEach(k => { home[k.id] = true; });
const kbIds = A.earnedAchievementIds({ keysFound: home });
assert(kbIds.includes("home-row") && kbIds.includes("keys-10") && !kbIds.includes("keys-50"));
const allKeys = {}; K.KEYS.forEach(k => { allKeys[k.id] = true; });
assert(A.earnedAchievementIds({ keysFound: allKeys }).includes("keys-all"));
assert(A.earnedAchievementIds({ typingScores: { d: { wpm: 35, accuracy: 92 } } }).includes("wpm-30"));
assert(!A.earnedAchievementIds({ typingScores: { d: { wpm: 35, accuracy: 85 } } }).includes("wpm-30"), "speed needs 90 percent accuracy");
assert.deepStrictEqual(A.earnedAchievementIds({ typingScores: { d: { wpm: 400, accuracy: 100 } } }), [], "impossible speeds (pasted text) do not count");

// Sentence lessons.
const stage = {}; K.SENTENCE_LESSONS.filter(l => l.stage === "questions").forEach(l => { stage[l.id] = { wpm: 25, accuracy: 95 }; });
const sIds = A.earnedAchievementIds({ typingScores: stage });
assert(sIds.includes("sentence-1") && sIds.includes("sentence-stage") && !sIds.includes("sentence-all"));
const nine = Object.assign({}, stage, { "sentence-questions-10": { wpm: 25, accuracy: 80 } });
assert(!A.earnedAchievementIds({ typingScores: nine }).includes("sentence-stage"), "a stage needs all 10 at 90 percent");

// Typing quizzes.
assert.deepStrictEqual(A.earnedAchievementIds({ typingQuizBest: { "tq-keys": { score: 90, stars: 2 } } }), ["tquiz-1"]);
assert(A.earnedAchievementIds({ typingQuizBest: { "tq-keys": { score: 180, stars: 3 } } }).includes("tquiz-3stars"));

// Everything done earns everything.
const full = { completedLectures: {}, quizScores: {}, completedLabs: {}, completedDecks: {}, practicedTranslator: {}, itBestScore: 100, keysFound: allKeys, typingScores: {} };
C.MODULES.forEach(m => { m.lectures.forEach(l => { full.completedLectures[l.id] = true; }); full.quizScores[m.id] = 100; });
C.LAB_TASKS.forEach(t => { full.completedLabs[t.id] = true; });
C.FLASHCARDS.forEach(f => { full.completedDecks[f.deck] = true; });
C.TRANSLATOR_ITEMS.forEach(t => { full.practicedTranslator[t.id] = true; });
K.TYPING_DRILLS.concat(K.SENTENCE_LESSONS).forEach(d => { full.typingScores[d.id] = { wpm: 60, accuracy: 100 }; });
full.typingQuizBest = {}; K.TYPING_QUIZZES.forEach(q => { full.typingQuizBest[q.id] = { score: 180, stars: 3 }; });
assert.strictEqual(A.earnedAchievementIds(full).length, 40, "everything done earns all 40");
assert.strictEqual(A.achievementSummary(full), "You have earned 40 of 40 achievements.");

console.log("ACHIEVEMENT TESTS PASSED: 40 achievements.");
