// SPDX-License-Identifier: AGPL-3.0-or-later
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

for (const jsFile of ["www/course_data.js", "www/sounds.js", "www/accounts.js", "www/app.js", "linux/main.js", "windows/app/main.js", "windows/app/preload.js"]) {
  const code = fs.readFileSync(path.join(root, jsFile), "utf8");
  new Function(code);
}

const html = fs.readFileSync(path.join(root, "www/index.html"), "utf8");
assert(html.includes('aria-live="polite"'), "index.html missing aria-live=polite");
assert(html.includes('role="status"'), "index.html missing role=status");
assert(html.includes("<main"), "index.html missing <main");
assert(html.includes("<nav"), "index.html missing <nav");
assert(html.includes("skip-link"), "index.html missing skip-link");
for (const asset of ["course_data.js", "sounds.js", "accounts.js", "app.js", "style.css"]) {
  assert(html.includes(asset), `index.html missing reference to ${asset}`);
}

const css = fs.readFileSync(path.join(root, "www/style.css"), "utf8");
assert(css.includes('data-theme="dark"'), "style.css missing dark theme");
assert(css.includes('data-theme="contrast"'), "style.css missing high contrast theme");
assert(css.includes(":focus-visible"), "style.css missing :focus-visible");
assert(css.includes("48px"), "style.css missing 48px touch target minimum");

console.log("WEB & SYNTAX SMOKE TESTS PASSED");
