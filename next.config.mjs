/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponent: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.dummyjson.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
