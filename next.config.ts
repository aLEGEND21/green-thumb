import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "perenual.com",
        port: "",
        pathname: "/storage/species_image/**",
      },
    ],
  },
};

export default nextConfig;
