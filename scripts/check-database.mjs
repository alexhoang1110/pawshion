import { database } from '../lib/server/database.ts';

if (!process.env.DATABASE_URL) {
  console.error('Set DATABASE_URL in the environment before checking the managed database.');
  process.exitCode = 1;
} else {
  try {
    const result = await database().prepare('SELECT 1 AS ok').get();
    if (result?.ok !== 1) throw new Error('Database check failed.');
    console.log('Managed PostgreSQL connection and account schema are ready.');
  } catch {
    console.error('Managed database check failed. Check the connection, TLS settings and database permissions.');
    process.exitCode = 1;
  }
}
