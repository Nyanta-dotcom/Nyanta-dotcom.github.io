/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static files only, so GitHub Pages can serve the site.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
