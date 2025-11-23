import Database from "better-sqlite3";

const db: InstanceType<typeof Database> = new Database("data.db");

db.prepare(`CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)`).run();

export default db;
