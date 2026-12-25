#!/usr/bin/env node
/** Quick check: UPLOAD_DIR files exist and DB paths start with /uploads/ */
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const ROOT = process.cwd();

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

const uploadDir = process.env.UPLOAD_DIR;
if (!uploadDir) {
  console.error("UPLOAD_DIR missing");
  process.exit(1);
}

const prisma = new PrismaClient();

try {
  const slide = await prisma.bannerSlide.findFirst();
  if (!slide?.image?.startsWith("/uploads/")) {
    console.error("Expected banner image under /uploads/, got:", slide?.image);
    process.exit(1);
  }
  const rel = slide.image.replace(/^\/uploads\//, "");
  const abs = path.join(path.resolve(uploadDir), rel);
  if (!fs.existsSync(abs)) {
    console.error("Missing file on disk:", abs);
    process.exit(1);
  }
  console.log("OK:", slide.image, "→", abs);
} finally {
  await prisma.$disconnect();
}