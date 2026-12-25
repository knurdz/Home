#!/usr/bin/env node
/**
 * Copy bulk media from public/{banner,gallery,...} into UPLOAD_DIR (same subpaths).
 * URLs in the DB should then use /uploads/... (run media:rewrite-db).
 */
import fs from "fs";
import path from "path";

const ROOT = process.cwd();

const MEDIA_PREFIXES = [
  "banner",
  "gallery",
  "events",
  "images",
  "partner-logos",
  "team",
];

function loadEnvFile(filePath, override = false) {
  if (!fs.existsSync(filePath)) return;
  for (const line of fs.readFileSync(filePath, "utf-8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (override || process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT, ".env"));
loadEnvFile(path.join(ROOT, ".env.local"), true);

const dryRun = process.argv.includes("--dry-run");
const prunePublic = process.argv.includes("--prune-public");

const uploadDir = process.env.UPLOAD_DIR;
if (!uploadDir) {
  console.error("UPLOAD_DIR is not set");
  process.exit(1);
}

const uploadRoot = path.resolve(uploadDir);
const publicRoot = path.join(ROOT, "public");

let filesCopied = 0;
let bytesCopied = 0;

async function copyFile(src, dest) {
  if (dryRun) {
    filesCopied += 1;
    return;
  }
  await fs.promises.mkdir(path.dirname(dest), { recursive: true });
  await fs.promises.copyFile(src, dest);
  const stat = await fs.promises.stat(src);
  filesCopied += 1;
  bytesCopied += stat.size;
}

async function walkCopy(srcDir, destDir) {
  let entries;
  try {
    entries = await fs.promises.readdir(srcDir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const ent of entries) {
    const src = path.join(srcDir, ent.name);
    const dest = path.join(destDir, ent.name);
    if (ent.isDirectory()) {
      await walkCopy(src, dest);
    } else if (ent.isFile()) {
      await copyFile(src, dest);
    }
  }
}

async function pruneDir(dir) {
  if (dryRun) {
    console.log(`[dry-run] would remove ${dir}`);
    return;
  }
  await fs.promises.rm(dir, { recursive: true, force: true });
}

console.log(`Upload root: ${uploadRoot}`);
console.log(`Public root: ${publicRoot}`);
if (dryRun) console.log("DRY RUN — no files written\n");

if (!dryRun) {
  await fs.promises.mkdir(uploadRoot, { recursive: true });
}

for (const prefix of MEDIA_PREFIXES) {
  const src = path.join(publicRoot, prefix);
  const dest = path.join(uploadRoot, prefix);
  if (!fs.existsSync(src)) {
    console.log(`skip (missing): public/${prefix}`);
    continue;
  }
  console.log(`copy public/${prefix} → ${path.relative(ROOT, dest)}`);
  await walkCopy(src, dest);
  if (prunePublic) {
    await pruneDir(src);
    console.log(`  pruned public/${prefix}`);
  }
}

const mb = (bytesCopied / (1024 * 1024)).toFixed(1);
console.log(
  `\nDone: ${filesCopied} file(s)${dryRun ? " (dry-run)" : `, ${mb} MB copied`}.`,
);
if (!dryRun) {
  console.log("Next: npm run media:rewrite-db");
}