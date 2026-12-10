import * as SQLite from "expo-sqlite";
import { Reminder } from "../utils/reminders";

export const dbPromise = SQLite.openDatabaseAsync("reminderly.db");

export const initDatabase = async () => {
  const db = await dbPromise;

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS reminders (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      completed INTEGER DEFAULT 0,
      notificationId TEXT
    );
  `);

  const table = await db.getFirstAsync<{ name: string }>(
    `SELECT name
     FROM sqlite_master
     WHERE type = 'table'
     AND name = ?`,
    ["reminders"],
  );

  console.log("Table exists:", !!table);
};

export const checkDatabase = async () => {
  const db = await dbPromise;

  await initDatabase();

  const tables = await db.getAllAsync<{ name: string }>(
    "SELECT name FROM sqlite_master WHERE type = 'table'",
  );

  console.log("SQLite tables:", tables);
};

export const getReminders = async (): Promise<Reminder[]> => {
  const db = await dbPromise;

  return db.getAllAsync("SELECT * FROM reminders ORDER BY date ASC");
};

export const addReminder = async (reminder: Reminder) => {
  const db = await dbPromise;

  await db.runAsync(
    `INSERT INTO reminders
    (id, title, description, date, time, completed, notificationId)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      reminder.id,
      reminder.title,
      reminder.description,
      reminder.date,
      reminder.time,
      reminder.completed ? 1 : 0,
      reminder.notificationId ?? null,
    ],
  );
};

export const updateReminder = async (reminder: Reminder) => {
  const db = await dbPromise;

  await db.runAsync(
    `UPDATE reminders
     SET title = ?, description = ?, date = ?, time = ?,
         completed = ?, notificationId = ?
     WHERE id = ?`,
    [
      reminder.title,
      reminder.description,
      reminder.date,
      reminder.time,
      reminder.completed ? 1 : 0,
      reminder.notificationId ?? null,
      reminder.id,
    ],
  );
};

export const deleteReminder = async (id: string) => {
  const db = await dbPromise;

  await db.runAsync("DELETE FROM reminders WHERE id = ?", [id]);
};
