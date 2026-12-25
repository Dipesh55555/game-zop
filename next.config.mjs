/** @type {import('next').NextConfig} */
const nextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  images: {
    // Use the catalog's CDN assets directly to avoid Vercel image transformations.
    unoptimized: true,
  },
};

export default nextConfig;
