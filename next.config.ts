import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // images: {
  //   domains: ["tse2.mm.bing.net", "tse1.mm.bing.net", "https://images.template.net",
  //     "pokemoncosmicquest.wordpress.com",
  //     "www.kindpng.com",
  //     "admin.esports.gg",
  //     "images.template.net"
  //   ], // add all external hosts
  // },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'tse2.mm.bing.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'tse1.mm.bing.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.template.net',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'pokemoncosmicquest.wordpress.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.kindpng.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'admin.esports.gg',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
