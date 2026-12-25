import fs from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";

export function getUploadDir(): string {
  const dir = process.env.UPLOAD_DIR;
  if (!dir) {
    throw new Error("UPLOAD_DIR is not set");
  }
  return path.resolve(dir);
}

export async function ensureUploadDir(): Promise<string> {
  const dir = getUploadDir();
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

export function sanitizeUploadFilename(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 120);
}

export async function saveUploadedFile(
  file: File,
  subfolder = "",
): Promise<{ publicPath: string; absolutePath: string }> {
  const base = await ensureUploadDir();
  const safeFolder = subfolder.replace(/[^a-zA-Z0-9/_-]/g, "").replace(/\.\./g, "");
  const targetDir = path.join(base, safeFolder);
  await fs.mkdir(targetDir, { recursive: true });

  const ext = path.extname(file.name).toLowerCase().slice(0, 10);
  const baseName = sanitizeUploadFilename(path.basename(file.name, ext));
  const unique = randomBytes(6).toString("hex");
  const filename = `${baseName || "upload"}-${unique}${ext || ".bin"}`;
  const absolutePath = path.join(targetDir, filename);

  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(absolutePath, buffer);

  const relative = path.posix.join("/uploads", safeFolder, filename);
  return { publicPath: relative.replace(/\\/g, "/"), absolutePath };
}

export function resolveUploadReadPath(relativePath: string): string | null {
  const base = getUploadDir();
  const normalized = path.normalize(relativePath).replace(/^(\.\.(\/|\\|$))+/, "");
  const full = path.join(base, normalized);
  if (!full.startsWith(base)) return null;
  return full;
}

export type UploadedFileEntry = {
  publicPath: string;
  relativePath: string;
  size: number;
  modifiedAt: Date;
};

export async function listUploadedFiles(
  subdir = "",
  limit = 200,
): Promise<UploadedFileEntry[]> {
  const base = await ensureUploadDir();
  const start = path.join(base, subdir);
  const results: UploadedFileEntry[] = [];

  async function walk(dir: string, rel: string) {
    if (results.length >= limit) return;
    let entries;
    try {
      entries = await fs.readdir(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const ent of entries) {
      if (results.length >= limit) break;
      const abs = path.join(dir, ent.name);
      const relPath = rel ? `${rel}/${ent.name}` : ent.name;
      if (ent.isDirectory()) {
        await walk(abs, relPath);
      } else if (/\.(jpe?g|png|gif|webp|svg)$/i.test(ent.name)) {
        const stat = await fs.stat(abs);
        const posixRel = relPath.split(path.sep).join("/");
        results.push({
          publicPath: `/uploads/${posixRel}`,
          relativePath: posixRel,
          size: stat.size,
          modifiedAt: stat.mtime,
        });
      }
    }
  }

  await walk(start, subdir.replace(/\\/g, "/"));
  return results.sort(
    (a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime(),
  );
}