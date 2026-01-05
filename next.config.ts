import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,

  async redirects() {
    return [
      {
        source: "/",
        destination: "/login",
        permanent: false, // true = 308, false = 307
      },
    ];
  },
};

export default nextConfig;
