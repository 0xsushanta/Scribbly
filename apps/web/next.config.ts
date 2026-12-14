import type { NextConfig } from "next";
import { config } from "dotenv";
import path from "path";

config({ path: path.resolve(process.cwd(), "../../.env"), quiet: true });

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
