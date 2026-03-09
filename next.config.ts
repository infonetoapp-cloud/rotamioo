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
      {
        source: "/",
        destination: "/tr",
        permanent: true,
      },
      {
        source: "/metodoloji",
        destination: "/tr/metodoloji",
        permanent: true,
      },
      {
        source: "/affiliate-aciklama",
        destination: "/tr/affiliate-aciklama",
        permanent: true,
      },
      {
        source: "/veri-kaynagi",
        destination: "/tr/veri-kaynagi",
        permanent: true,
      },
      {
        source: "/rota/:pair",
        destination: "/tr/rota/:pair",
        permanent: true,
      },
      {
        source: "/guides/:path*",
        destination: "/tr/guides/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
