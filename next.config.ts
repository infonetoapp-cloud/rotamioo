import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.rotamio.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.rotamio.com",
          },
        ],
        destination: "https://rotamio.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
