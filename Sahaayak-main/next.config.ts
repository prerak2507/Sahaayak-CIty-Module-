import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Set root to the workspace root directory so Turbopack resolves files cleanly
    root: path.resolve(__dirname, ".."),
  },
};

export default nextConfig;
