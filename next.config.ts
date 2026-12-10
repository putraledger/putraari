import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: hasil build ada di folder `out/`, bisa diunggah ke host statis mana pun.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
