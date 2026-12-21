import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves a fully static site.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
