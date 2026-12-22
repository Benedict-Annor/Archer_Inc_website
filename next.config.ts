import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  // There are other projects with lockfiles above this folder; this one is self-contained.
  turbopack: { root: __dirname },
};

export default nextConfig;
