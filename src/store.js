import { readFile, writeFile } from 'node:fs/promises';
import { Bookings } from './bookings.js';

export async function load(path) {
  try {
    return new Bookings(JSON.parse(await readFile(path, 'utf8')));
  } catch (error) {
    if (error.code === 'ENOENT') return new Bookings();
    throw error;
  }
}

export async function save(path, bookings) {
  await writeFile(path, `${JSON.stringify(bookings.items, null, 2)}\n`);
}
