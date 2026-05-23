/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com'
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com'
      }
    ]
  },
  async redirects() {
    return [
      {
        source: '/kurikulum',
        destination: '/belajar',
        permanent: false
      },
      {
        source: '/test',
        destination: '/test-excel',
        permanent: false
      },
      {
        source: '/test/:path*',
        destination: '/test-excel/:path*',
        permanent: false
      },
      {
        source: '/template',
        destination: '/templates',
        permanent: false
      },
      {
        source: '/template/:path*',
        destination: '/templates/:path*',
        permanent: false
      },
      {
        source: '/portofolio',
        destination: '/competency/portfolio',
        permanent: false
      },
      {
        source: '/sertifikat',
        destination: '/competency/sertifikat',
        permanent: false
      },
      {
        source: '/inhouse',
        destination: '/inhouse-training',
        permanent: false
      },
      {
        source: '/program',
        destination: '/membership',
        permanent: false
      }
    ]
  }
}

export default nextConfig
