import type { NextConfig } from "next";

const config: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.ytimg.com",
      },
    ],
  },
  trailingSlash: true,
};

export default config;
