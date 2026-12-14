
import { config } from "dotenv";
import path from "path";
import { defineConfig } from "prisma/config";

config({
  path: [
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "../../.env"),
  ],
  quiet: true,
});

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  ...(process.env.DATABASE_URL
    ? { engine: "classic" as const, datasource: { url: process.env.DATABASE_URL } }
    : {}),
});
