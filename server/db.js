import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Дані зберігаються у server/data/db.json (файл створюється автоматично)
const DB_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  'data',
  'db.json',
);

const EMPTY_DB = { users: [], tasks: [] };

let cache = null;

export async function readDb() {
  if (cache) return cache;

  try {
    cache = JSON.parse(await readFile(DB_PATH, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    cache = structuredClone(EMPTY_DB);
    await saveDb();
  }

  return cache;
}

// Записи йдуть по черзі, щоб паралельні запити не зіпсували файл
let writeQueue = Promise.resolve();

export function saveDb() {
  writeQueue = writeQueue.then(async () => {
    await mkdir(dirname(DB_PATH), { recursive: true });
    await writeFile(DB_PATH, JSON.stringify(cache, null, 2));
  });
  return writeQueue;
}