import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Set in the deploy workflow: the site is served from /academic-portfolio on GitHub Pages
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  // Pin the project root (a stray package-lock.json in the user folder confuses Next.js)
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
