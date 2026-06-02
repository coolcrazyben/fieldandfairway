import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: '*.supabase.co' },
      { hostname: 'images.pexels.com' },
      { hostname: 'randomuser.me' },
    ],
  },
}

export default nextConfig
