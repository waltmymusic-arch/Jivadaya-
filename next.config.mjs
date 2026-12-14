/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  allowedDevOrigins: ['*.trycloudflare.com', '*.lhr.life', '173.16.6.60:3000', 'localhost:3000', '127.0.0.1:3000'],
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, HEAD, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: '*' },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/paper-tear',
        destination: '/trevor-books/tear.html',
      },
      {
        source: '/books',
        destination: '/trevor-books/books.html',
      },
      {
        source: '/books/:slug',
        destination: '/trevor-books/books/:slug.html',
      },
      {
        source: '/trevornoah.itsoffbrand.io/:path*',
        destination: '/trevor-books/trevornoah.itsoffbrand.io/:path*',
      },
      {
        source: '/trevor-nine.vercel.app/:path*',
        destination: '/trevor-books/trevor-nine.vercel.app/:path*',
      },
      {
        source: '/cdn.prod.website-files.com/:path*',
        destination: '/trevor-books/cdn.prod.website-files.com/:path*',
      },
      {
        source: '/models/:path*',
        destination: '/trevor-books/models/:path*',
      },
      {
        source: '/textures/:path*',
        destination: '/trevor-books/textures/:path*',
      },
      {
        source: '/basis/:path*',
        destination: '/trevor-books/basis/:path*',
      },
      {
        source: '/d3e54v103j8qbb.cloudfront.net/:path*',
        destination: '/trevor-books/d3e54v103j8qbb.cloudfront.net/:path*',
      },
    ];
  },
};

export default nextConfig;
