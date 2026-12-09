import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const nextConfig = {
  output: 'standalone',
  compress: true,
  poweredByHeader: false,
  images: {
    domains: ['localhost', 'images.unsplash.com', 'res.cloudinary.com'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  // Prisma Client on Cloudflare Workers: import the WASM entry
  // (`@prisma/client/wasm`) in src/lib/prisma.ts. It runs the query
  // engine as WebAssembly and talks to Neon through the driver adapter,
  // with a no-op platform check (no fs access). The plain
  // `@prisma/client` entry would start the Rust engine binary, whose
  // bootstrap calls fs.readdir — not implemented in the Workers
  // runtime — so every database query would fail with
  // "[unenv] fs.readdir is not implemented yet!".
  // NOTE: `prisma generate` must keep generating WITH the engine (no
  // --no-engine): the WASM entry needs query_engine_bg.wasm, and in
  // Prisma 5.20 the adapter refuses a --no-engine client outright.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google.com https://www.gstatic.com https://js.stripe.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data: https://fonts.gstatic.com",
              "connect-src 'self' https://www.google-analytics.com https://api.stripe.com",
              "frame-src 'self' https://js.stripe.com https://www.google.com",
              "object-src 'none'",
              "base-uri 'self'",
              "frame-ancestors 'self'"
            ].join('; ')
          }
        ]
      }
    ]
  }
}

export default nextConfig;
