import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('databricks.db');

// Call this at app start to create tables
export const initDB = () => {
  db.transaction(tx => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS batches (id TEXT PRIMARY KEY, name TEXT, created_at TEXT);`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS devices (id TEXT PRIMARY KEY, batch_id TEXT, created_at TEXT);`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS device_images (id INTEGER PRIMARY KEY AUTOINCREMENT, serial_number TEXT, type TEXT, image_path TEXT, captured_at TEXT);`
    );
  });
};

export default db;