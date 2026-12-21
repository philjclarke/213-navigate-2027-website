import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The brief: /booking redirects to /book.
    return [{ source: "/booking", destination: "/book", permanent: true }];
  },
  turbopack: {
    // A stray lockfile in the home folder otherwise makes Turbopack guess the wrong root.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
