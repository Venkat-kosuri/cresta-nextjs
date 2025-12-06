const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
      },
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
      },
      {
        protocol: "https",
        hostname: "d3e54v103j8qbb.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "**.cresta.com",
      },
    ],
    unoptimized: true, // Allow all external images
  },
  // Allow external scripts and styles
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self' 'unsafe-inline' 'unsafe-eval' https: data: blob:;",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
