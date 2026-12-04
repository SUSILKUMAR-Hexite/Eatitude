// Blog article content parser: restricted Markdown -> plain data for a React renderer.
// Pure module: no imports, erasable TypeScript only (runs under `node --experimental-strip-types`).
// Raw HTML is never interpreted; it stays plain text.

export type Inline =
  | { t: "text"; v: string }
  | { t: "strong"; c: Inline[] }
  | { t: "em"; c: Inline[] }
  | { t: "code"; v: string }
  | { t: "link"; href: string; external: boolean; c: Inline[] };

export type Block =
  | { t: "p"; text: string }
  | { t: "h3" | "h4"; text: string; id: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "hr" }
  | { t: "img"; alt: string; src: string }
  | { t: "table"; headers: string[]; rows: string[][] }
  | { t: "code"; text: string };

export type Faq = { question: string; answer: string };
export type Section = { title: string; id: string; blocks: Block[] };
export type QuickAnswer = { title: string; id: string; text: string; points: string[] };
export type Article = {
  intro: Block[];
  quickAnswer: QuickAnswer | null;
  sections: Section[];
  faqs: Faq[];
  faqTitle: string | null;
  faqLead: string | null;
  faqId: string | null;
};

/* ------------------------------------------------------------------ */
/* Shared regexes and small helpers                                    */
/* ------------------------------------------------------------------ */

const QUICK_ANSWER_RE = /\b(quick|short)\s+answers?\b|\btl;?\s?dr\b/i;
const FAQ_RE = /\bfaqs?\b|frequently\s+asked\s+questions?|people\s+also\s+ask/i;

const FENCE_RE = /^\s{0,3}(`{3,}|~{3,})(.*)$/;
const HEADING_RE = /^\s{0,3}(#{1,6})\s+(.+?)(?:\s+#+)?\s*$/;
const SECTION_HEADING_RE = /^\s{0,3}#{1,2}\s+(.+?)(?:\s+#+)?\s*$/;
const HR_RE = /^\s{0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const UL_RE = /^(\s*)[-*+]\s+(.*)$/;
const OL_RE = /^(\s*)\d{1,9}[.)]\s+(.*)$/;
const QUOTE_RE = /^\s{0,3}>\s?(.*)$/;
const SEP_RE = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)*\|?\s*$/;

const ESCAPABLE = "\\`*_{}[]()#+-.!|>~<\"'";

function toLines(markdown: string): string[] {
  return markdown.replace(/\r\n?/g, "\n").split("\n");
}

function isBlank(line: string): boolean {
  return line.trim() === "";
}

function isSpace(ch: string | undefined): boolean {
  return ch === undefined || /\s/.test(ch);
}

function isAlnum(ch: string | undefined): boolean {
  return ch !== undefined && /[A-Za-z0-9\u00C0-\uFFFF]/.test(ch);
}

/** Returns the fence marker if the line opens a fenced code block. */
function fenceOpen(line: string): string | null {
  const m = FENCE_RE.exec(line);
  if (!m) return null;
  if (m[1][0] === "`" && m[2].indexOf("`") >= 0) return null; // inline code like ```x```
  return m[1];
}

function isFenceClose(line: string, marker: string): boolean {
  const ch = marker[0] === "`" ? "`" : "~";
  return new RegExp("^\\s{0,3}" + ch + "{" + marker.length + ",}\\s*$").test(line);
}

function listItemType(line: string): "ul" | "ol" | null {
  if (HR_RE.test(line)) return null;
  if (UL_RE.test(line)) return "ul";
  if (OL_RE.test(line)) return "ol";
  return null;
}

function listItemText(line: string): string {
  const ul = UL_RE.exec(line);
  if (ul) return ul[2].trim();
  const ol = OL_RE.exec(line);
  return ol ? ol[2].trim() : line.trim();
}

function leadingSpaces(line: string): number {
  const m = /^\s*/.exec(line);
  return m ? m[0].length : 0;
}

function uniqueId(base: string, used: Set<string>): string {
  let id = base;
  let n = 2;
  while (used.has(id)) {
    id = base + "-" + n;
    n++;
  }
  used.add(id);
  return id;
}

function headingSlug(text: string): string {
  return slugifyHeading(inlinePlain(parseInline(text)));
}

/* ------------------------------------------------------------------ */
/* Slugs                                                               */
/* ------------------------------------------------------------------ */

export function slugifyHeading(text: string): string {
  let s = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (s.length > 80) s = s.slice(0, 80).replace(/-+$/g, "");
  return s || "section";
}

/* ------------------------------------------------------------------ */
/* Inline parsing                                                      */
/* ------------------------------------------------------------------ */

function normHost(host: string): string {
  let h = host.trim().toLowerCase();
  if (/^[a-z][a-z0-9+.-]*:\/\//.test(h)) h = h.replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
  h = h.split(/[\/?#]/)[0];
  const at = h.lastIndexOf("@");
  if (at >= 0) h = h.slice(at + 1);
  h = h.replace(/:\d*$/, "");
  return h.replace(/^www\./, "");
}

function isSafeHref(href: string): boolean {
  if (/^(https?:\/\/|mailto:|tel:)/i.test(href)) return true;
  if (href[0] === "/") return href[1] !== "/" && href[1] !== "\\";
  return href[0] === "#";
}

function isExternal(href: string, host: string | null): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  return host === null || normHost(href) !== host;
}

function runLength(s: string, i: number, ch: string): number {
  let n = 0;
  while (s[i + n] === ch) n++;
  return n;
}

function findBacktickClose(s: string, from: number, n: number): number {
  let j = from;
  while (j < s.length) {
    if (s[j] === "`") {
      const r = runLength(s, j, "`");
      if (r === n) return j;
      j += r;
    } else j++;
  }
  return -1;
}

type LinkMatch = { label: string; href: string; end: number };

function parseLinkAt(s: string, i: number): LinkMatch | null {
  if (s[i] !== "[") return null;
  let depth = 0;
  let k = i;
  let close = -1;
  while (k < s.length) {
    const ch = s[k];
    if (ch === "\\") {
      k += 2;
      continue;
    }
    if (ch === "`") {
      const r = runLength(s, k, "`");
      const c = findBacktickClose(s, k + r, r);
      k = c >= 0 ? c + r : k + r;
      continue;
    }
    if (ch === "[") depth++;
    else if (ch === "]") {
      depth--;
      if (depth === 0) {
        close = k;
        break;
      }
    }
    k++;
  }
  if (close < 0 || s[close + 1] !== "(") return null;
  let p = close + 2;
  let pdepth = 1;
  while (p < s.length) {
    const ch = s[p];
    if (ch === "\\") {
      p += 2;
      continue;
    }
    if (ch === "(") pdepth++;
    else if (ch === ")") {
      pdepth--;
      if (pdepth === 0) break;
    }
    p++;
  }
  if (p >= s.length) return null;
  const dest = s.slice(close + 2, p).trim();
  let href: string;
  if (dest[0] === "<") {
    const gt = dest.indexOf(">");
    href = gt >= 0 ? dest.slice(1, gt) : dest.slice(1);
  } else {
    href = dest.split(/\s+/)[0] || "";
  }
  return { label: s.slice(i + 1, close), href: href.trim(), end: p + 1 };
}

/** Finds the closing emphasis delimiter; returns the index where the dlen-long closer starts, or -1. */
function findEmphClose(s: string, from: number, ch: string, dlen: number): number {
  let j = from;
  while (j < s.length) {
    const c = s[j];
    if (c === "\\") {
      j += 2;
      continue;
    }
    if (c === "`") {
      const r = runLength(s, j, "`");
      const close = findBacktickClose(s, j + r, r);
      j = close >= 0 ? close + r : j + r;
      continue;
    }
    if (c === "[") {
      const l = parseLinkAt(s, j);
      if (l) {
        j = l.end;
        continue;
      }
      j++;
      continue;
    }
    if (c === ch) {
      const r = runLength(s, j, ch);
      const okBefore = j > from && !isSpace(s[j - 1]);
      const okAfter = ch !== "_" || !isAlnum(s[j + r]);
      if (okBefore && okAfter) {
        if (dlen === 2 && r >= 2) return j + r - 2;
        if (dlen === 1 && r % 2 === 1) return j + r - 1;
      }
      j += r;
      continue;
    }
    j++;
  }
  return -1;
}

function mergeText(nodes: Inline[]): Inline[] {
  const out: Inline[] = [];
  for (const n of nodes) {
    const last = out[out.length - 1];
    if (n.t === "text") {
      if (!n.v) continue;
      if (last && last.t === "text") {
        out[out.length - 1] = { t: "text", v: last.v + n.v };
        continue;
      }
    }
    out.push(n);
  }
  return out;
}

function inlinePlain(nodes: Inline[]): string {
  let s = "";
  for (const n of nodes) {
    if (n.t === "text" || n.t === "code") s += n.v;
    else s += inlinePlain(n.c);
  }
  return s;
}

function parseSpan(s: string, host: string | null, inLink: boolean): Inline[] {
  const out: Inline[] = [];
  let buf = "";
  const flush = () => {
    if (buf) {
      out.push({ t: "text", v: buf });
      buf = "";
    }
  };
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "\\" && i + 1 < s.length && ESCAPABLE.indexOf(s[i + 1]) >= 0) {
      buf += s[i + 1];
      i += 2;
      continue;
    }
    if (ch === "`") {
      const run = runLength(s, i, "`");
      const close = findBacktickClose(s, i + run, run);
      if (close >= 0) {
        flush();
        let v = s.slice(i + run, close);
        if (v.length >= 2 && v[0] === " " && v[v.length - 1] === " " && v.trim()) v = v.slice(1, -1);
        out.push({ t: "code", v });
        i = close + run;
        continue;
      }
      buf += s.slice(i, i + run);
      i += run;
      continue;
    }
    if (ch === "!" && s[i + 1] === "[") {
      const l = parseLinkAt(s, i + 1);
      if (l) {
        // Inline images are not rendered inside text.
        i = l.end;
        continue;
      }
    }
    if (ch === "[") {
      const l = parseLinkAt(s, i);
      if (l) {
        flush();
        const label = mergeText(parseSpan(l.label, host, true));
        if (!inLink && isSafeHref(l.href)) {
          out.push({ t: "link", href: l.href, external: isExternal(l.href, host), c: label });
        } else {
          const v = inlinePlain(label);
          if (v) out.push({ t: "text", v });
        }
        i = l.end;
        continue;
      }
    }
    if (ch === "*" || ch === "_") {
      const run = runLength(s, i, ch);
      const dlen = run >= 2 ? 2 : 1;
      const start = i + dlen;
      const canOpen = !isSpace(s[start]) && (ch !== "_" || !isAlnum(s[i - 1]));
      if (canOpen) {
        const close = findEmphClose(s, start, ch, dlen);
        if (close >= 0) {
          flush();
          const inner = mergeText(parseSpan(s.slice(start, close), host, inLink));
          out.push(dlen === 2 ? { t: "strong", c: inner } : { t: "em", c: inner });
          i = close + dlen;
          continue;
        }
      }
      buf += ch;
      i++;
      continue;
    }
    buf += ch;
    i++;
  }
  flush();
  return out;
}

export function parseInline(text: string, siteHost?: string): Inline[] {
  const host = siteHost ? normHost(siteHost) : null;
  return mergeText(parseSpan(text, host, false));
}

/* ------------------------------------------------------------------ */
/* Tables                                                              */
/* ------------------------------------------------------------------ */

function hasUnescapedPipe(line: string): boolean {
  for (let k = 0; k < line.length; k++) {
    if (line[k] === "\\") {
      k++;
      continue;
    }
    if (line[k] === "|") return true;
  }
  return false;
}

function splitRow(line: string): string[] {
  let s = line.trim();
  if (s[0] === "|") s = s.slice(1);
  if (s[s.length - 1] === "|" && s[s.length - 2] !== "\\") s = s.slice(0, -1);
  const cells: string[] = [];
  let cur = "";
  for (let k = 0; k < s.length; k++) {
    const ch = s[k];
    if (ch === "\\" && s[k + 1] === "|") {
      cur += "|";
      k++;
      continue;
    }
    if (ch === "|") {
      cells.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  cells.push(cur.trim());
  return cells;
}

export function startsTable(lines: string[], i: number): boolean {
  const head = lines[i];
  const sep = lines[i + 1];
  if (head === undefined || sep === undefined) return false;
  if (isBlank(head) || !hasUnescapedPipe(head)) return false;
  if (!SEP_RE.test(sep) || sep.indexOf("|") < 0) return false;
  return splitRow(head).length === splitRow(sep).length;
}

export function readTable(lines: string[], i: number): { headers: string[]; rows: string[][]; next: number } {
  const headers = splitRow(lines[i]);
  const rows: string[][] = [];
  let next = i + 2;
  while (next < lines.length) {
    const line = lines[next];
    if (isBlank(line) || !hasUnescapedPipe(line) || fenceOpen(line) || HEADING_RE.test(line)) break;
    const cells = splitRow(line).slice(0, headers.length);
    while (cells.length < headers.length) cells.push("");
    rows.push(cells);
    next++;
  }
  return { headers, rows, next };
}

/* ------------------------------------------------------------------ */
/* Blocks                                                              */
/* ------------------------------------------------------------------ */

function startsBlock(lines: string[], i: number): boolean {
  const line = lines[i];
  return (
    fenceOpen(line) !== null ||
    HEADING_RE.test(line) ||
    HR_RE.test(line) ||
    startsTable(lines, i) ||
    imageLine(line) !== null ||
    QUOTE_RE.test(line) ||
    listItemType(line) !== null
  );
}

/** `![alt](src)` alone on a line. */
function imageLine(line: string): { alt: string; src: string } | null {
  const s = line.trim();
  if (s[0] !== "!" || s[1] !== "[") return null;
  const l = parseLinkAt(s, 1);
  if (!l || l.end !== s.length) return null;
  return { alt: l.label.trim(), src: l.href };
}

function isSafeImageSrc(src: string): boolean {
  return /^https?:\/\//i.test(src) || src[0] === "/";
}

export function parseBlocks(markdown: string, usedIds: Set<string> = new Set<string>()): Block[] {
  const lines = toLines(markdown);
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) {
      blocks.push({ t: "p", text: para.join(" ") });
      para = [];
    }
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) {
      flush();
      i++;
      continue;
    }

    const fence = fenceOpen(line);
    if (fence) {
      flush();
      const body: string[] = [];
      i++;
      while (i < lines.length && !isFenceClose(lines[i], fence)) {
        body.push(lines[i]);
        i++;
      }
      i++; // closing fence (or past the end)
      blocks.push({ t: "code", text: body.join("\n") });
      continue;
    }

    const heading = HEADING_RE.exec(line);
    if (heading) {
      flush();
      const text = heading[2].trim();
      const id = uniqueId(headingSlug(text), usedIds);
      blocks.push({ t: heading[1].length <= 3 ? "h3" : "h4", text, id });
      i++;
      continue;
    }

    if (HR_RE.test(line)) {
      flush();
      blocks.push({ t: "hr" });
      i++;
      continue;
    }

    if (startsTable(lines, i)) {
      flush();
      const table = readTable(lines, i);
      blocks.push({ t: "table", headers: table.headers, rows: table.rows });
      i = table.next;
      continue;
    }

    const img = imageLine(line);
    if (img) {
      flush();
      if (isSafeImageSrc(img.src)) blocks.push({ t: "img", alt: img.alt, src: img.src });
      i++;
      continue;
    }

    if (QUOTE_RE.test(line)) {
      flush();
      const parts: string[] = [];
      while (i < lines.length) {
        const q = QUOTE_RE.exec(lines[i]);
        if (!q) break;
        if (q[1].trim()) parts.push(q[1].trim());
        i++;
      }
      if (parts.length) blocks.push({ t: "quote", text: parts.join(" ") });
      continue;
    }

    const type = listItemType(line);
    if (type) {
      flush();
      const items: string[] = [listItemText(line)];
      i++;
      while (i < lines.length) {
        const l = lines[i];
        if (isBlank(l)) {
          // A blank line between items of the same list keeps the list going.
          let j = i;
          while (j < lines.length && isBlank(lines[j])) j++;
          if (j < lines.length && listItemType(lines[j]) === type) {
            i = j;
            continue;
          }
          break;
        }
        const t = listItemType(l);
        if (t) {
          // Same-type items, and indented (nested) items of either type, are flattened into this list.
          if (t === type || leadingSpaces(l) >= 2) {
            items.push(listItemText(l));
            i++;
            continue;
          }
          break;
        }
        if (startsBlock(lines, i)) break;
        items[items.length - 1] = (items[items.length - 1] + " " + l.trim()).trim();
        i++;
      }
      const kept = items.filter((it) => it !== "");
      if (kept.length) blocks.push({ t: type, items: kept });
      continue;
    }

    para.push(line.trim());
    i++;
  }
  flush();
  return blocks;
}

/* ------------------------------------------------------------------ */
/* Quick answer                                                        */
/* ------------------------------------------------------------------ */

const ABBREVIATIONS = new Set<string>([
  "e.g", "i.e", "mr", "mrs", "ms", "dr", "rs", "vs", "prof", "approx", "st", "jr", "sr", "fig", "cf", "al", "viz",
]);

function splitSentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (let k = 0; k < text.length; k++) {
    const ch = text[k];
    if (ch !== "." && ch !== "!" && ch !== "?") continue;
    let end = k + 1;
    while (end < text.length && /["'\u201d\u2019)\]*_]/.test(text[end])) end++;
    if (end < text.length && !/\s/.test(text[end])) continue; // decimals like 2.5, "e.g.x", "?!"
    if (ch === ".") {
      const before = text.slice(start, k).split(/\s+/);
      const word = (before[before.length - 1] || "").replace(/^[("'\u201c\u2018*_\[]+/, "").toLowerCase();
      if (ABBREVIATIONS.has(word) || /^[a-z]$/.test(word)) continue;
    }
    let n = end;
    while (n < text.length && /\s/.test(text[n])) n++;
    if (n < text.length && /[a-z]/.test(text[n])) continue; // next word lower-case: not a sentence break
    const sentence = text.slice(start, end).trim();
    if (sentence) out.push(sentence);
    start = n;
    k = n - 1;
  }
  const rest = text.slice(start).trim();
  if (rest) out.push(rest);
  return out;
}

function groupInto(parts: string[], n: number): string[] {
  if (parts.length <= n) return parts;
  const base = Math.floor(parts.length / n);
  const extra = parts.length % n;
  const out: string[] = [];
  let k = 0;
  for (let g = 0; g < n; g++) {
    const size = base + (g < extra ? 1 : 0);
    out.push(parts.slice(k, k + size).join(" "));
    k += size;
  }
  return out;
}

export function quickAnswerParts(markdown: string): { text: string; points: string[] } {
  const paras: string[] = [];
  const items: string[] = [];
  for (const b of parseBlocks(markdown, new Set<string>())) {
    if (b.t === "p" || b.t === "quote") paras.push(b.text);
    else if (b.t === "ul" || b.t === "ol") for (const it of b.items) items.push(it);
  }
  if (items.length) return { text: paras.join(" "), points: items.slice(0, 4) };
  if (paras.length) return { text: "", points: groupInto(splitSentences(paras.join(" ")), 4) };
  return { text: "", points: [] };
}

function quickAnswerTitle(heading: string): string {
  const idx = heading.indexOf(":");
  if (idx >= 0) {
    const rest = heading.slice(idx + 1).trim();
    if (rest) return rest;
  }
  return heading.trim();
}

/* ------------------------------------------------------------------ */
/* FAQs                                                                */
/* ------------------------------------------------------------------ */

const Q_PREFIX_RE = /^\s*(?:\*\*|__)?(?:question|q)\s*\d*\s*[:.)](?:\*\*|__)?\s+(.+)$/i;
const BOLD_LINE_RE = /^\s*(\*\*|__)(.+?)\1\s*(.*)$/;
const ANSWER_PREFIX_RE = /^(?:\*\*|__)?(?:answer|ans|a)\s*[:.](?:\*\*|__)?(?=\s|$)\s*/i;

function unwrapBold(s: string): string {
  const m = /^(\*\*|__)(.+)\1$/.exec(s.trim());
  return m ? m[2].trim() : s.trim();
}

function cleanQuestion(q: string): string {
  let s = unwrapBold(q);
  const m = Q_PREFIX_RE.exec(s);
  if (m) s = m[1];
  return unwrapBold(s).trim();
}

function endsWithQuestionMark(s: string): boolean {
  return /\?[\s*_:]*$/.test(s);
}

type QuestionMatch = { question: string; rest: string };

function splitInlineAnswer(q: string): QuestionMatch {
  const m = /^(.*?\?)\s+((?:\*\*|__)?(?:answer|ans|a)\s*[:.].*)$/i.exec(q);
  if (m) return { question: cleanQuestion(m[1]), rest: m[2] };
  return { question: cleanQuestion(q), rest: "" };
}

function matchQuestion(line: string, inPlainList: boolean): QuestionMatch | null {
  const trimmed = line.trim();

  const heading = HEADING_RE.exec(line);
  if (heading) return { question: cleanQuestion(heading[2]), rest: "" };

  const bold = BOLD_LINE_RE.exec(trimmed);
  if (bold && endsWithQuestionMark(bold[2])) {
    return { question: cleanQuestion(bold[2].replace(/[\s:]+$/, "")), rest: bold[3].replace(/^[:\-\u2013\u2014]\s*/, "") };
  }

  const qp = Q_PREFIX_RE.exec(trimmed);
  if (qp) return splitInlineAnswer(qp[1]);

  const itemType = listItemType(line);
  if (itemType) {
    if (inPlainList) return null;
    const text = listItemText(line);
    const ib = BOLD_LINE_RE.exec(text);
    if (ib && endsWithQuestionMark(ib[2])) return { question: cleanQuestion(ib[2]), rest: ib[3] };
    if (endsWithQuestionMark(text)) return { question: cleanQuestion(text), rest: "" };
    return null;
  }

  if (
    !inPlainList &&
    trimmed.length <= 200 &&
    /\?$/.test(trimmed) &&
    !QUOTE_RE.test(line) &&
    !hasUnescapedPipe(line)
  ) {
    return { question: cleanQuestion(trimmed), rest: "" };
  }
  return null;
}

function finishAnswer(lines: string[]): string {
  let s = lines.join("\n").replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, "\n\n").trim();
  s = s.replace(ANSWER_PREFIX_RE, "").trim();
  return s;
}

export function parseFaqs(markdown: string): { lead: string | null; faqs: Faq[] } {
  const lines = toLines(markdown);
  const lead: string[] = [];
  const found: { question: string; answer: string[] }[] = [];
  const append = (l: string) => {
    if (found.length) found[found.length - 1].answer.push(l);
    else lead.push(l);
  };

  let fence: string | null = null;
  let prevBlank = true;
  let inPlainList = false;
  for (const line of lines) {
    if (fence) {
      if (isFenceClose(line, fence)) fence = null;
      append(line);
      continue;
    }
    const fo = fenceOpen(line);
    if (fo) {
      fence = fo;
      append(line);
      prevBlank = false;
      inPlainList = false;
      continue;
    }
    if (isBlank(line)) {
      append(line);
      prevBlank = true;
      continue;
    }
    if (prevBlank && !listItemType(line)) inPlainList = false;
    const m = matchQuestion(line, inPlainList);
    if (m && m.question) {
      found.push({ question: m.question, answer: m.rest ? [m.rest] : [] });
      inPlainList = false;
    } else {
      append(line);
      if (listItemType(line)) inPlainList = true;
    }
    prevBlank = false;
  }

  const leadText = lead.join("\n").replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, "\n\n").trim();
  const faqs: Faq[] = [];
  for (const f of found) {
    const answer = finishAnswer(f.answer);
    if (answer) faqs.push({ question: f.question, answer });
  }
  return { lead: leadText || null, faqs };
}

function normalizeQuestion(q: string): string {
  return inlinePlain(parseInline(q))
    .replace(/[*_`#>]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[\s?.!:;,]+$/, "");
}

export function mergeFaqs(a: Faq[], b: Faq[]): Faq[] {
  const seen = new Set<string>();
  const out: Faq[] = [];
  for (const f of a.concat(b)) {
    const key = normalizeQuestion(f.question);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(f);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Article                                                             */
/* ------------------------------------------------------------------ */

type RawSection = { title: string; lines: string[] };

function splitRaw(content: string): { intro: string[]; sections: RawSection[] } {
  const intro: string[] = [];
  const sections: RawSection[] = [];
  let fence: string | null = null;
  const push = (l: string) => {
    if (sections.length) sections[sections.length - 1].lines.push(l);
    else intro.push(l);
  };
  for (const line of toLines(content)) {
    if (fence) {
      if (isFenceClose(line, fence)) fence = null;
      push(line);
      continue;
    }
    const fo = fenceOpen(line);
    if (fo) {
      fence = fo;
      push(line);
      continue;
    }
    const h = SECTION_HEADING_RE.exec(line);
    if (h) {
      sections.push({ title: h[1].trim(), lines: [] });
      continue;
    }
    push(line);
  }
  return { intro, sections };
}

export function splitArticle(content: string): Article {
  const raw = splitRaw(content);
  const used = new Set<string>();
  const article: Article = {
    intro: parseBlocks(raw.intro.join("\n"), used),
    quickAnswer: null,
    sections: [],
    faqs: [],
    faqTitle: null,
    faqLead: null,
    faqId: null,
  };

  for (const s of raw.sections) {
    const body = s.lines.join("\n");

    if (!article.quickAnswer && QUICK_ANSWER_RE.test(s.title)) {
      const parts = quickAnswerParts(body);
      if (parts.text || parts.points.length) {
        article.quickAnswer = {
          title: quickAnswerTitle(s.title),
          id: uniqueId(headingSlug(s.title), used),
          text: parts.text,
          points: parts.points,
        };
        continue;
      }
    }

    if (FAQ_RE.test(s.title)) {
      const parsed = parseFaqs(body);
      if (parsed.faqs.length) {
        if (article.faqTitle === null) {
          article.faqTitle = s.title;
          article.faqLead = parsed.lead;
          article.faqId = uniqueId(headingSlug(s.title), used);
        }
        article.faqs = mergeFaqs(article.faqs, parsed.faqs);
        continue;
      }
    }

    const id = uniqueId(headingSlug(s.title), used);
    article.sections.push({ title: s.title, id, blocks: parseBlocks(body, used) });
  }
  return article;
}

export function headingIds(content: string): { title: string; id: string }[] {
  const a = splitArticle(content);
  const out: { title: string; id: string }[] = [];
  if (a.quickAnswer) out.push({ title: a.quickAnswer.title, id: a.quickAnswer.id });
  for (const s of a.sections) out.push({ title: s.title, id: s.id });
  if (a.faqs.length && a.faqTitle !== null && a.faqId !== null) out.push({ title: a.faqTitle, id: a.faqId });
  return out;
}

/* ------------------------------------------------------------------ */
/* Plain text                                                          */
/* ------------------------------------------------------------------ */

function plainInline(text: string): string {
  return inlinePlain(parseInline(text));
}

export function stripMarkdown(markdown: string): string {
  const out: string[] = [];
  const push = (s: string) => {
    const c = s.replace(/\s+/g, " ").trim();
    if (c) out.push(c);
  };
  for (const b of parseBlocks(markdown, new Set<string>())) {
    switch (b.t) {
      case "p":
      case "h3":
      case "h4":
      case "quote":
        push(plainInline(b.text));
        break;
      case "ul":
      case "ol":
        for (const it of b.items) push(plainInline(it));
        break;
      case "table": {
        const rows = [b.headers].concat(b.rows);
        push(rows.map((r) => r.map(plainInline).join(" ")).join(" "));
        break;
      }
      case "code":
        push(b.text);
        break;
      default:
        break; // hr, img
    }
  }
  return out.join("\n\n");
}
