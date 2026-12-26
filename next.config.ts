import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Export estático: se publica en S3 detrás de CloudFront (sin servidor Node).
  output: 'export',
  // next/image sin optimizador (no hay servidor); components/About.tsx usa next/image.
  images: { unoptimized: true },
  trailingSlash: false,
};

export default nextConfig;
