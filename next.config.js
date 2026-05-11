/** @type {import('next').NextConfig} */
const nextConfig = {
  // Proxy API requests to avoid CORS issues during development.
  // All calls to /api/* are forwarded to the Django backend.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
