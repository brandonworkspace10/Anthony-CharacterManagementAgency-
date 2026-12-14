import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    return [
      { source: "/talent/spider-man", destination: "/talent/superhero-appearances", permanent: true },
      { source: "/talent/party-entertainers", destination: "/talent/clowns", permanent: true },
      { source: "/talent/actors-pranksters", destination: "/talent", permanent: true },
    ];
  },
  partialPrefetching: true,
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
