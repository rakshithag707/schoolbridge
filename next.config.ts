import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ["unpdf", "tesseract.js", "sharp", "pdf-lib"],
};

export default nextConfig;
