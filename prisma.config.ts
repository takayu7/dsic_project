import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: env("DATABASE_URL"),
  },
});


// Prisma CLI（npx prisma migrateなど）の実行時に使用
// 環境変数の読み込み
// マイグレーションの設定