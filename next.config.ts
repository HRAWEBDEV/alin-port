import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
 /* config options here */
 compiler: {
  removeConsole: process.env.NEXT_PUBLIC_MODE == 'production' ? true : false,
 },
};

export default nextConfig;
