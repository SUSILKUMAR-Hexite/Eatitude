// Compares two content snapshots made by scripts/content-snapshot.mjs.
//
//   node scripts/content-diff.mjs snapshots/before.json snapshots/after.json
//
// Per route it checks: visible text (exact after whitespace normalisation,
// plus a word-level diff of any changes), <img> src+alt, <a> hrefs (as
// multisets), <title>, meta description, canonical and JSON-LD.
import fs from "node:fs";

const [beforePath = "snapshots/before.json", afterPath = "snapshots/after.json"] = process.argv.slice(2);
const before = JSON.parse(fs.readFileSync(beforePath, "utf8")).routes;
const after = JSON.parse(fs.readFileSync(afterPath, "utf8")).routes;

const count = (list) => list.reduce((m, k) => m.set(k, (m.get(k) || 0) + 1), new Map());
const multisetDiff = (a, b) => {
  const ca = count(a);
  const cb = count(b);
  const removed = [];
  const added = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) || 0); i++) removed.push(k);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) || 0); i++) added.push(k);
  return { removed, added };
};

// Word-level LCS diff; returns compact hunks.
const wordDiff = (a, b) => {
  const A = a.split(" ");
  const B = b.split(" ");
  const n = A.length;
  const m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hunks = [];
  let i = 0;
  let j = 0;
  let cur = null;
  const flush = () => {
    if (cur) hunks.push(cur);
    cur = null;
  };
  while (i < n || j < m) {
    if (i < n && j < m && A[i] === B[j]) {
      flush();
      i++;
      j++;
    } else if (j < m && (i === n || dp[i][j + 1] >= dp[i + 1][j])) {
      cur ??= { at: A.slice(Math.max(0, i - 6), i).join(" "), removed: [], added: [] };
      cur.added.push(B[j++]);
    } else {
      cur ??= { at: A.slice(Math.max(0, i - 6), i).join(" "), removed: [], added: [] };
      cur.removed.push(A[i++]);
    }
  }
  flush();
  return hunks;
};

// The copyright year comes from the clock; ignore only that token.
const stableJson = (v) => JSON.stringify(v);

let identical = 0;
const routes = [...new Set([...Object.keys(before), ...Object.keys(after)])];
for (const route of routes) {
  const b = before[route];
  const a = after[route];
  const issues = [];
  if (!b || !a) {
    console.log(`\n## ${route}\n  ${!b ? "only in AFTER" : "only in BEFORE"}`);
    continue;
  }
  if (b.status !== a.status) issues.push(`status ${b.status} → ${a.status}`);
  for (const key of ["title", "metaDescription", "canonical", "lang"]) {
    if (b[key] !== a[key]) issues.push(`${key}: ${JSON.stringify(b[key])} → ${JSON.stringify(a[key])}`);
  }
  if (b.text !== a.text) {
    const stripped = b.text.replace(/\s/g, "") === a.text.replace(/\s/g, "");
    const hunks = wordDiff(b.text, a.text);
    issues.push(`text differs${stripped ? " (whitespace only)" : ""}: ${hunks.length} hunk(s)`);
    for (const h of hunks.slice(0, 25)) {
      issues.push(`    after "…${h.at}": ${h.removed.length ? `- "${h.removed.join(" ")}"` : ""} ${h.added.length ? `+ "${h.added.join(" ")}"` : ""}`);
    }
  }
  const img = multisetDiff(
    b.images.map((i) => `${i.src} | alt=${i.alt}`),
    a.images.map((i) => `${i.src} | alt=${i.alt}`),
  );
  if (img.removed.length || img.added.length) issues.push(`images: -${JSON.stringify(img.removed)} +${JSON.stringify(img.added)}`);
  const links = multisetDiff(b.links, a.links);
  if (links.removed.length || links.added.length)
    issues.push(`links: -${JSON.stringify(links.removed)} +${JSON.stringify(links.added)}`);
  if (stableJson(b.jsonLd) !== stableJson(a.jsonLd)) issues.push(`JSON-LD differs`);

  if (issues.length === 0) {
    identical++;
    console.log(`✓ ${route}`);
  } else {
    console.log(`\n## ${route}`);
    issues.forEach((i) => console.log("  " + i));
  }
}
console.log(`\n${identical}/${routes.length} routes identical`);
