import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: [
    path.resolve(process.cwd(), ".env"),
    path.resolve(__dirname, "../../../.env"),
  ],
  quiet: true,
});

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in environment variables");
}

export const JWT_SECRET = process.env.JWT_SECRET;
