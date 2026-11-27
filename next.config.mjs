/** @type {import('next').NextConfig} */
const nextConfig = {
  // 20i shared hosting serves static files, so we export a plain HTML/CSS/JS bundle.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
