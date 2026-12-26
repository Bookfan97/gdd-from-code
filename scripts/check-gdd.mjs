#!/usr/bin/env node
// Free structural checks from EVALUATION.md — no LLM, zero deps.
// Usage: node scripts/check-gdd.mjs <path/to/gdd.md> [more.md ...]
// Each gdd.md is checked for: importer-unsupported constructs, typed markers,
// a Contents TOC, and (when a sibling gdd.html exists) heading + body parity.

import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

const CAUSES = [
  "not derivable from code",
  "scan budget starved",
  "genuinely absent",
  "engine-format unreadable",
];
const FORBIDDEN = [
  [/^\s*\|.*\|\s*$/, "table row"],
  [/^\s*>\s/, "blockquote"],
  [/^(-{3,}|\*{3,}|_{3,})\s*$/, "thematic break"],
  [/!\[[^\]]*\]\(/, "image"],
  [/^\s*[-*]\s+\[[ xX]\]\s/, "task-list syntax"],
];

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");

const normalizeText = (s) =>
  decode(s)
    .replace(/<[^>]+>/g, " ")            // html tags (link text survives)
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // md links -> keep text, drop target
    .replace(/^\s*(-|\d+\.)\s+/gm, " ")  // md list markers (html side already lost them in <li>)
    .replace(/[#*_`>|]/g, " ")           // md structural chars
    .replace(/\s+/g, " ")
    .trim();

let failures = 0;
const fail = (file, msg) => { failures++; console.error(`FAIL ${file}: ${msg}`); };

for (const file of process.argv.slice(2)) {
  const md = readFileSync(file, "utf8");
  const lines = md.split("\n");

  for (const [re, label] of FORBIDDEN) {
    const hit = lines.find((l) => re.test(l));
    if (hit) fail(file, `unsupported construct (${label}): ${hit.trim().slice(0, 60)}`);
  }

  if (!/^##\s+Contents\s*$/m.test(md)) fail(file, "missing '## Contents' TOC");
  const anchors = (md.match(/\]\(#/g) || []).length;
  if (anchors < 10) fail(file, `TOC has only ${anchors} anchor links`);

  for (const l of lines) {
    if (l.includes("_Not found in the codebase")) {
      if (!CAUSES.some((c) => l.includes(c))) fail(file, `untyped marker: ${l.trim().slice(0, 70)}`);
    }
  }

  const htmlPath = join(dirname(file), "gdd.html");
  if (existsSync(htmlPath)) {
    const html = readFileSync(htmlPath, "utf8");
    const mdH2 = [...md.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
    const htmlH2 = [...html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) =>
      decode(m[1].replace(/<[^>]+>/g, "")).trim(),
    );
    if (mdH2.length !== htmlH2.length || mdH2.some((h, i) => h !== htmlH2[i]))
      fail(file, "h2 heading parity broken (name/order differ from gdd.html)");
    if (normalizeText(md.replace(/^##\s+Contents[\s\S]*?(?=^## )/m, "")) !==
        normalizeText(html.replace(/<h2[^>]*>Contents<\/h2>[\s\S]*?(?=<h2)/, "")))
      fail(file, "body text parity broken (gdd.md vs gdd.html after normalization)");
  }
}

if (failures) { console.error(`${failures} failure(s)`); process.exit(1); }
console.log(`OK ${process.argv.length - 2} file(s) checked`);
