import type { NextConfig } from "next";

const repo = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath = process.env.GITHUB_PAGES === "true" && repo ? `/${repo}` : "";

const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  allowedDevOrigins: ["127.0.0.1"],
  basePath,
  assetPrefix: basePath || undefined,
  images: {unoptimized: true}
};

export default config;
