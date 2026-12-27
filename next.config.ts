import type { NextConfig } from 'next';

const config: NextConfig = {
  // Deck uploads go through a Server Action, whose default limit is 1 MB.
  experimental: { serverActions: { bodySizeLimit: '4.5mb' } },
};

export default config;
