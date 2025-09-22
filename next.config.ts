/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["yts.mx"], // ✅ allow YTS images
    remotePatterns: [
      {
        protocol: "https",
        hostname: "yts.mx",
        pathname: "/assets/images/movies/**",
      },
    ],
  },
};

module.exports = nextConfig;
