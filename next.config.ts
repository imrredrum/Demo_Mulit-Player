import type { NextConfig } from 'next'

const isProd = process.env.NODE_ENV === 'production'

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // Setting up GitHub Pages
  output: 'export',
  basePath: isProd ? '/Demo_Multi-Player' : '',
  assetPrefix: isProd ? '/Demo_Multi-Player/' : '',
  images: {
    unoptimized: true,
  },
}

export default nextConfig
