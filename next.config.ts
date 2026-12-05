import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 480, 640, 768, 1024, 1280, 1440, 1680, 2048],
    imageSizes: [160, 240, 320, 400, 600, 800],
  },
  poweredByHeader: false,
};

export default nextConfig;
