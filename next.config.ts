import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  // Setting up GitHub Pages
  output: 'export',
  basePath: '/multi-player',
  assetPrefix: '/multi-player/',
}

export default nextConfig
