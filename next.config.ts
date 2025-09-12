import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'eventhubcc.vit.ac.in',
        port: '',
        pathname: '/EventHub/image/**',
      },
    ],
  },
};

export default nextConfig;
