import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

export interface ZipEntryInput {
  name: string;
  data: Buffer;
  mtime?: Date;
}

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

export function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosTimeDate(date: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, date.getFullYear()) - 1980;
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = Math.floor(date.getSeconds() / 2);

  const dosDate = ((year & 0x7f) << 9) | ((month & 0x0f) << 5) | (day & 0x1f);
  const dosTime = ((hours & 0x1f) << 11) | ((minutes & 0x3f) << 5) | (seconds & 0x1f);
  return { dosTime, dosDate };
}

const ALREADY_COMPRESSED_EXT = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.woff',
  '.woff2',
  '.zip',
  '.gz',
  '.mp4',
  '.mp3',
]);

export function createZipArchive(entries: ZipEntryInput[]): Buffer {
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const cleanName = entry.name.replace(/\\/g, '/').replace(/^\/+/, '');
    const nameBuf = Buffer.from(cleanName, 'utf-8');
    const uncompressedSize = entry.data.length;
    const checksum = crc32(entry.data);
    const { dosTime, dosDate } = toDosTimeDate(entry.mtime ?? new Date());

    const ext = path.extname(cleanName).toLowerCase();
    let method = 0;
    let payload = entry.data;

    if (!ALREADY_COMPRESSED_EXT.has(ext) && uncompressedSize >= 64) {
      const deflated = zlib.deflateRawSync(entry.data, { level: 6 });
      if (deflated.length < uncompressedSize) {
        method = 8;
        payload = deflated;
      }
    }

    const compressedSize = payload.length;
    const utf8Flag = 0x0800;

    // Local File Header (30 bytes + filename)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // Version needed to extract (2.0)
    localHeader.writeUInt16LE(utf8Flag, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(checksum, 14);
    localHeader.writeUInt32LE(compressedSize, 18);
    localHeader.writeUInt32LE(uncompressedSize, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28); // Extra field length

    localParts.push(localHeader, nameBuf, payload);

    // Central Directory File Header (46 bytes + filename)
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // Version made by
    centralHeader.writeUInt16LE(20, 6); // Version needed
    centralHeader.writeUInt16LE(utf8Flag, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(checksum, 16);
    centralHeader.writeUInt32LE(compressedSize, 20);
    centralHeader.writeUInt32LE(uncompressedSize, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30); // Extra field length
    centralHeader.writeUInt16LE(0, 32); // File comment length
    centralHeader.writeUInt16LE(0, 34); // Disk number start
    centralHeader.writeUInt16LE(0, 36); // Internal file attributes
    centralHeader.writeUInt32LE(0, 38); // External file attributes
    centralHeader.writeUInt32LE(offset, 42); // Relative offset of local header

    centralParts.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirBuffer = Buffer.concat(centralParts);
  const centralDirOffset = offset;

  // End of Central Directory Record (22 bytes)
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4); // Number of this disk
  eocd.writeUInt16LE(0, 6); // Disk where central directory starts
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDirBuffer.length, 12);
  eocd.writeUInt32LE(centralDirOffset, 16);
  eocd.writeUInt16LE(0, 20); // Comment length

  return Buffer.concat([...localParts, centralDirBuffer, eocd]);
}

const EXCLUDED_DIRS = new Set([
  'node_modules',
  'dist',
  '.git',
  '.playwright-cli',
  '.aistudio',
  '.vscode',
  '.idea',
  'data',
  'out',
  'coverage',
]);

const ALLOWED_ROOT_FILES = new Set([
  '.env.example',
  '.gitignore',
  'index.html',
  'metadata.json',
  'package.json',
  'README.md',
  'Agents.md',
  'ozet.md',
  'prompt.txt',
  'server.ts',
  'tsconfig.json',
  'vite.config.ts',
]);

function shouldExcludeFile(filename: string): boolean {
  const lower = filename.toLowerCase();
  if (lower === '.ds_store' || lower === 'thumbs.db') return true;
  if (lower === '.env' || (lower.startsWith('.env.') && lower !== '.env.example')) return true;
  if (lower.endsWith('.log') || lower.endsWith('.tmp') || lower.endsWith('.zip')) return true;
  // Generated media is not source code; keeps the archive small and text-searchable.
  if (/\.(mp4|webm|mp3|wav|ogg)$/.test(lower)) return true;
  return false;
}

export function collectProjectSourceFiles(rootDir: string): ZipEntryInput[] {
  const resolvedRoot = path.resolve(rootDir);
  const collected: ZipEntryInput[] = [];

  const pushFile = (absPath: string, relPath: string, stat: fs.Stats) => {
    const normalizedRel = relPath.replace(/\\/g, '/');
    if (shouldExcludeFile(path.basename(absPath))) return;
    const data = fs.readFileSync(absPath);
    collected.push({
      name: `bioverse-source/${normalizedRel}`,
      data,
      mtime: stat.mtime,
    });
  };

  // 1. Collect allowlisted root config/entry files
  for (const rootFile of ALLOWED_ROOT_FILES) {
    const absPath = path.resolve(resolvedRoot, rootFile);
    if (!absPath.startsWith(resolvedRoot + path.sep)) continue;
    try {
      const stat = fs.lstatSync(absPath);
      if (stat.isFile() && !stat.isSymbolicLink()) {
        pushFile(absPath, rootFile, stat);
      }
    } catch {
      // Optional root file missing; skip cleanly
    }
  }

  // 2. Recursively walk src/ and public/
  const walkDir = (dirRel: string) => {
    const absDir = path.resolve(resolvedRoot, dirRel);
    if (!absDir.startsWith(resolvedRoot + path.sep)) return;
    if (!fs.existsSync(absDir)) return;

    const dirStat = fs.lstatSync(absDir);
    if (!dirStat.isDirectory() || dirStat.isSymbolicLink()) return;

    const items = fs.readdirSync(absDir).sort();
    for (const item of items) {
      if (EXCLUDED_DIRS.has(item)) continue;
      const absChild = path.resolve(absDir, item);
      if (!absChild.startsWith(absDir + path.sep)) continue;
      const childRel = path.posix.join(dirRel.replace(/\\/g, '/'), item);

      let stat: fs.Stats;
      try {
        stat = fs.lstatSync(absChild);
      } catch {
        continue;
      }
      if (stat.isSymbolicLink()) continue;

      if (stat.isDirectory()) {
        walkDir(childRel);
      } else if (stat.isFile()) {
        pushFile(absChild, childRel, stat);
      }
    }
  };

  walkDir('src');
  walkDir('public');
  walkDir('video-pipeline');

  collected.sort((a, b) => a.name.localeCompare(b.name));
  return collected;
}

export function buildSourceZipBuffer(rootDir: string): { buffer: Buffer; fileCount: number } {
  const files = collectProjectSourceFiles(rootDir);
  const buffer = createZipArchive(files);
  return {
    buffer,
    fileCount: files.length,
  };
}
