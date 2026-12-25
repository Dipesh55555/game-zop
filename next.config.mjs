/** @type {import('next').NextConfig} */
const nextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  images: {
    // Catalog artwork is bundled as WebP at the sizes the UI needs.
    unoptimized: true,
  },
};

export default nextConfig;
