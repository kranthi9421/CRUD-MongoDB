import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Turn off lint errors during builds
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
