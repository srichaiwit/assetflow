import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  // output: "standalone",


  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/**",
      }
    ],
  },

 
  // experimental: {
  //   cacheComponents: true,
  // }
};

export default nextConfig;