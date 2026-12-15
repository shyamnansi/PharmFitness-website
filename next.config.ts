import type { NextConfig } from "next";

// Static export: `npm run build` writes the finished site to /out, ready for
// Netlify drag-and-drop (or a Git deploy with publish = "out").
// Old-address redirects live in public/_redirects; cache headers in public/_headers.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true, // about/index.html etc., the most reliable layout for static hosting
};

export default nextConfig;
