import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The case study used to live here; it is the home page now.
  redirects: async () => [{ source: "/work/field-sales-crm", destination: "/", permanent: true }],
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
