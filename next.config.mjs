/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // Cache Components / instant-navigation validation is disabled because this
  // assignment uses client-side localStorage state with a client-only admin guard.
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
