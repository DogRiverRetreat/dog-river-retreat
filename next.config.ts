import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Old addresses from the previous website that Google still knows about.
  async redirects() {
    return [
      { source: "/villa-rica-dog-daycare", destination: "/dog-daycare-douglasville", permanent: true },
      { source: "/dog-daycare-villa-rica", destination: "/dog-daycare-douglasville", permanent: true },
      { source: "/douglasville-dog-daycare", destination: "/dog-daycare-douglasville", permanent: true },
      { source: "/absout-us", destination: "/about-us", permanent: true },
    ];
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
