import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  output: process.env.BUILD_EXPORT === "true" ? "export" : undefined,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
