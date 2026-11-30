import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import { drizzle } from 'drizzle-orm/sqlite-proxy';
import * as schema from './schema';

let handle: SQLiteDatabase | null = null;

/** On web the SQLite worker loads asynchronously; suspend the tree until it resolves. */
export const sqliteReady = openDatabaseAsync('nord.db').then((database) => {
  handle = database;
  return database;
});

function createDb() {
  if (!handle) throw new Error('sqlite is not ready');
  const database = handle;

  return drizzle(
    async (sql, params, method) => {
      if (method === 'run') {
        await database.runAsync(sql, params);
        return { rows: [] };
      }
      if (method === 'get') {
        const row = await database.getFirstAsync<Record<string, unknown>>(sql, params);
        return { rows: row ? [Object.values(row)] : [] };
      }
      const rows = await database.getAllAsync<Record<string, unknown>>(sql, params);
      return { rows: rows.map((row) => Object.values(row)) };
    },
    { schema },
  );
}

let instance: ReturnType<typeof createDb> | null = null;

export function getDb(): ReturnType<typeof createDb> {
  return (instance ??= createDb());
}

export async function execSql(sql: string): Promise<void> {
  const database = handle ?? (await sqliteReady);
  await database.execAsync(sql);
}

export async function queryOne<T>(sql: string, ...params: (string | number)[]): Promise<T | null> {
  const database = handle ?? (await sqliteReady);
  return database.getFirstAsync<T>(sql, params);
}
