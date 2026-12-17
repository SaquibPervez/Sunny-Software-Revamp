/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 90, 95],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840, 5120],
  },
  async redirects() {
    return [
      {
        source: '/private-policy',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/term-and-conditions',
        destination: '/terms-and-conditions',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
