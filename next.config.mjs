/** @type {import('next').NextConfig} */

// Saat dijalankan di GitHub Actions, website dipublikasikan di /Ndaxx (nama repo).
// Ganti REPO_NAME kalau nama repo berubah.
const REPO_NAME = "Ndaxx";
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const basePath = isGitHubActions ? `/${REPO_NAME}` : "";

const nextConfig = {
  reactStrictMode: false,
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
