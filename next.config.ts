import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_PAGES === "true";
const repositoryBasePath = "/ai-wonderland-learning-map";

const nextConfig: NextConfig = {
  output: isGitHubPagesBuild ? "export" : undefined,
  basePath: "",
  assetPrefix: isGitHubPagesBuild ? `${repositoryBasePath}/` : undefined,
  trailingSlash: isGitHubPagesBuild,
};

export default nextConfig;
