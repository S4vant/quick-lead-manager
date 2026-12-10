import { loadEnvConfig } from "@next/env"
import path from "node:path"
import { fileURLToPath } from "node:url"
import type { NextConfig } from "next"

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
loadEnvConfig(projectRoot)

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
}

export default nextConfig
