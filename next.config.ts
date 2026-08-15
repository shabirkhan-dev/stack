import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
   /* config options here */
   devIndicators: false,
   images: {
      dangerouslyAllowSVG: true,
      contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
      remotePatterns: [
         {
            protocol: 'https',
            hostname: 'vercel.com',
            pathname: '/oss/**',
         },
      ],
   },
};

export default nextConfig;
