/** @type {import('next').NextConfig} */
const nextConfig = {
  // Loaded from node_modules at runtime: bundling the Node SDK breaks its hooks.
  serverExternalPackages: ['@sentry/node'],
}

export default nextConfig
