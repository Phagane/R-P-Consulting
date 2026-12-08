/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML/CSS/JS site to /out
  // that can be hosted anywhere (Netlify, Vercel, cPanel, GitHub Pages...).
  output: "export",
  // Each page becomes /page/index.html, which works on any static host.
  trailingSlash: true,
  images: { unoptimized: true },
  // Hide the "N" Next.js dev-tools button while developing. (It never appears on the live site.)
  devIndicators: false,
};

export default nextConfig;
