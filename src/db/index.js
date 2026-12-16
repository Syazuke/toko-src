import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "./schema.ts";

export const createPool = () => {
  if (!globalThis._mysqlPool) {
    globalThis._mysqlPool = mysql.createPool({
      host: process.env.SQL_HOST || "127.0.0.1",
      port: Number(process.env.SQL_PORT) || 3306,
      user: process.env.SQL_USER || "root",
      password: process.env.SQL_PASSWORD ?? "",
      database: process.env.SQL_DB_NAME,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
  }
  return globalThis._mysqlPool;
};

const pool = createPool();

export const db = drizzle(pool, { schema, mode: "default" });
