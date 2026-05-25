import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingIncludes: {
    "/*": ["./generated/prisma/**/*", "./prisma/**/*"],
  },
};

export default nextConfig;
