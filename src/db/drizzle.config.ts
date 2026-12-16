import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env" });

const sqlHost = process.env.SQL_HOST || "127.0.0.1";
const sqlDbName = process.env.SQL_DB_NAME || "db_src_riska";
const user = process.env.SQL_USER || "root";
const password = process.env.SQL_PASSWORD;

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    host: sqlHost,
    port: Number(process.env.SQL_PORT) || 3306,
    user,
    ...(password ? { password } : {}),
    database: sqlDbName,
  },
});
