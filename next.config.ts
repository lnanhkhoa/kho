import type { NextConfig } from "next";

const repo = "kho";
const isProd = process.env.NODE_ENV === "production";
const isPages = process.env.DEPLOY_TARGET === "github-pages";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: isProd && isPages ? `/${repo}` : "",
  assetPrefix: isProd && isPages ? `/${repo}/` : "",
  trailingSlash: true,
};

export default nextConfig;
