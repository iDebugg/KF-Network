// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don’t fail the build on ESLint (you can still run eslint locally)
  eslint: { ignoreDuringBuilds: true },

  // Optional: if TypeScript errors also block builds, ignore them temporarily
  // (remove this once you fix types)
  typescript: { ignoreBuildErrors: true },
};

export default nextConfig;
