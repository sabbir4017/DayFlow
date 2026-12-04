import * as SQLite from "expo-sqlite";

export const initializeDatabase = async (initialTasks) => {
  try {
    const db = await SQLite.openDatabaseAsync("dayflow.db");

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY NOT NULL,
        title TEXT NOT NULL,
        time TEXT,
        category TEXT,
        completed INTEGER DEFAULT 0
      );
    `);

    await db
      .execAsync(
        `
        ALTER TABLE tasks ADD COLUMN date TEXT;
      `,
      )
      .catch(() => {});

    const existingTasks = await db.getAllAsync("SELECT * FROM tasks");

    if (existingTasks.length === 0) {
      for (const task of initialTasks) {
        await db.runAsync(
          `INSERT INTO tasks (id, title, time, category, completed)
           VALUES (?, ?, ?, ?, ?)`,
          [
            task.id,
            task.title,
            task.time,
            task.category,
            task.completed ? 1 : 0,
          ],
        );
      }
    }

    const savedTasks = await db.getAllAsync("SELECT * FROM tasks");

    console.log("Tasks loaded from database!");

    return savedTasks.map((task) => ({
      ...task,
      completed: task.completed === 1,
    }));
  } catch (error) {
    console.error("Database error:", error);
    return null;
  }
};

export const updateTaskStatus = async (id, updatedStatus) => {
  const db = await SQLite.openDatabaseAsync("dayflow.db");

  await db.runAsync("UPDATE tasks SET completed = ? WHERE id = ?", [
    updatedStatus ? 1 : 0,
    id,
  ]);
};

export const deleteTaskFromDatabase = async (id) => {
  const db = await SQLite.openDatabaseAsync("dayflow.db");

  await db.runAsync("DELETE FROM tasks WHERE id = ?", [id]);
};

export const addTaskToDatabase = async (task) => {
  const db = await SQLite.openDatabaseAsync("dayflow.db");

  await db.runAsync(
    `INSERT INTO tasks (id, title, time, category, completed, date)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [task.id, task.title, task.time, task.category, 0, task.date],
  );
};
