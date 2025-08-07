import type { NextConfig } from 'next'
 
const nextConfig: NextConfig = {
  /* config options here */
  // Disable ESLint during build to allow development with warnings
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Image optimization with Next.js 15.3 improvements
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/u/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/aida-public/**',
      },
    ],
    formats: ['image/webp', 'image/avif'],
    // Enable optimizations for better performance
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  }
}
 
export default nextConfig