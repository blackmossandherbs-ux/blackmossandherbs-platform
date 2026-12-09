import path from "node:path";
import { fileURLToPath } from "node:url";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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
  // Prisma Client on Cloudflare Workers: Next's server bundler resolves
  // `@prisma/client` to its Node entry, whose Rust engine bootstrap calls
  // fs.readdir — not implemented in the Workers runtime (unenv stub), so
  // every database query fails at runtime with
  // "[unenv] fs.readdir is not implemented yet!". Point the server bundle
  // at the generated WASM entry instead: it runs the query engine as
  // WebAssembly and talks to Neon through the driver adapter, and its
  // platform detection is a no-op (no fs access). Production builds only,
  // so local `next dev` keeps the Node entry.
  // NOTE: `prisma generate` must keep generating WITH the engine (no
  // --no-engine): the WASM entry needs query_engine_bg.wasm, and in
  // Prisma 5.20 the adapter refuses a --no-engine client outright.
  webpack: (config, { isServer }) => {
    if (isServer && process.env.NODE_ENV === "production") {
      config.resolve.alias = {
        ...config.resolve.alias,
        "@prisma/client$": path.join(
          __dirname,
          "node_modules",
          ".prisma",
          "client",
          "wasm.js"
        ),
      };
    }
    return config;
  },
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
