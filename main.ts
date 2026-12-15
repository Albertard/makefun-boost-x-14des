// Boost X entry, 14 December 2026 edition.
// The entry itself is the list of quote-post addresses in POSTS.json.
// This program checks that list (one to four distinct X status URLs),
// then writes a byte-identical copy plus a small receipt into the
// output directory. It uses only the Node standard library, touches
// no network, and produces the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const here = new URL(".", import.meta.url).pathname;
const sourceDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const raw = readFileSync(join(sourceDir, "POSTS.json"));
const parsed: unknown = JSON.parse(raw.toString("utf8"));

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POSTS.json must contain a JSON object");
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("posts must be an array of one to four addresses");
}

const pattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const seen = new Set<string>();
const receiptRows: string[] = [];

posts.forEach((entry, position) => {
  if (typeof entry !== "string") {
    throw new Error(`posts[${position}] is not a string`);
  }
  const match = pattern.exec(entry.trim());
  if (!match) {
    throw new Error(`posts[${position}] is not an X status address: ${entry}`);
  }
  const [, handle, statusId] = match;
  if (seen.has(statusId)) {
    throw new Error(`status ${statusId} is listed more than once`);
  }
  seen.add(statusId);
  receiptRows.push(`${position + 1}. @${handle} ${statusId}`);
});

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
const receipt = [
  "bounty: boost-x-daily-20261214-2000",
  `quotes listed: ${receiptRows.length}`,
  ...receiptRows,
  "",
].join("\n");
writeFileSync(join(outputDir, "receipt.txt"), receipt);
// A short log line is enough; the files above are the real output.
console.log(`wrote POSTS.json copy and receipt for ${receiptRows.length} quote(s)`);
