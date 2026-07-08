/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    "@fooddel/ui",
    "@fooddel/theme",
    "@fooddel/hooks",
    "@fooddel/api",
    "@fooddel/services",
    "@fooddel/utils",
    "@fooddel/constants",
    "@fooddel/types",
    "@fooddel/database",
    "@fooddel/validation",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
      },
    ],
  },
  experimental: {
    typedRoutes: true,
  },
};

module.exports = nextConfig;
