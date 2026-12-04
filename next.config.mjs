/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 90, 95],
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
