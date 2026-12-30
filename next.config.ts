import type { NextConfig } from "next";

const DEFAULT_BACKEND_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "https://ai-auto-rag-backend.developertesting336.workers.dev";

const nextConfig: NextConfig = {
  env: {
    BACKEND_URL: DEFAULT_BACKEND_URL,
    NEXT_PUBLIC_BACKEND_URL: DEFAULT_BACKEND_URL,
    NEXT_PUBLIC_API_URL: DEFAULT_BACKEND_URL,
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
