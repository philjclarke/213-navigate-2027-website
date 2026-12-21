import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    // The brief: /booking redirects to /book.
    return [
      { source: "/booking", destination: "/book", permanent: true },
      // The brief keeps the old policy URLs; the footer's short forms point to them.
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/accessibility", destination: "/accessibility-statement", permanent: true },
      // /placements links to a placement walkthrough; the brief's school story is the closest. Temporary until the owner decides.
      { source: "/tour/placement", destination: "/tour/school", permanent: false },
    ];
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
