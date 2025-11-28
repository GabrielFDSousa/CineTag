import { type SQLiteDatabase } from "expo-sqlite";

export async function initDatabase(database: SQLiteDatabase) {
  await database.execAsync(`
        CREATE TABLE IF NOT EXISTS LISTS (
            cdList INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
            name VARCHAR(20) NOT NULL,
            description VARCHAR(220)
        );

        CREATE TABLE IF NOT EXISTS TITLES (
            cdTitle INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
            id INTEGER NOT NULL,
            nmTitle VARCHAR(40) NOT NULL,
            poster_path TEXT NOT NULL,
            type VARCHAR(20) NOT NULL,
            cdList INTEGER NOT NULL,

            CONSTRAINT fk_list 
                FOREIGN KEY (cdList) 
                REFERENCES LISTS(cdList)
                ON DELETE CASCADE
                ON UPDATE CASCADE
        );
    `);
}
