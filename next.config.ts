import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.1.33'],
  experimental: {
    serverActions: {
      bodySizeLimit: '15mb',
    },
  },
  // Old B.Tech page URL → new slug, as a 301 permanent redirect.
  async redirects() {
    return [
      {
        source: '/b-tech-credit-transfer',
        destination: '/b-tech-credit-transfer-in-kerala',
        statusCode: 301,
      },
      {
        source: '/diploma-credit-transfer',
        destination: '/diploma-credit-transfer-in-kerala',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
