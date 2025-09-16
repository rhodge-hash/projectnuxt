import { drizzle } from 'drizzle-orm/better-sqlite3';
import Database from 'better-sqlite3';
import * as schema from './schema';

let _db: ReturnType<typeof drizzle> | undefined;

export const useDb = () => {
  if (!_db) {
    const sqlite = new Database('./db.sqlite');
    _db = drizzle(sqlite, { schema });
  }
  return _db;
};

export const db = useDb();
