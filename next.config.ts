/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["m.media-amazon.com"], // ✅ Allow OMDb/IMDb poster images
  },
};

module.exports = nextConfig;
