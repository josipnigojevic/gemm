import type { NextConfig } from "next";
import imageWidths from "./content/image-widths.json";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: imageWidths.slice(0, 1),
    deviceSizes: imageWidths.slice(1),
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        // Adrese slika sadrže oznaku verzije (?v=…), pa se smiju trajno spremiti u predmemoriju.
        source: "/images/minerals/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
