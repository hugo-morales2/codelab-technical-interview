import db from "../db";

export const add = (title: string) => {
  db.prepare(`INSERT INTO todos (title) VALUES (?)`).run(title);
  console.table(db.prepare(`SELECT * FROM todos`).all());
};
