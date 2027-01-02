import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // every picture is sent in the size the screen needs: AVIF, or WebP to a browser that cannot show it
  images: { formats: ["image/avif", "image/webp"], qualities: [90] },
  // each Telecom service had its own page until January 2027
  redirects: async () => [
    {
      source: "/telecom/:key(wireless|das|rf|ae|isp|fiber|row|pla)",
      destination: "/telecom#:key",
      permanent: true,
    },
    { source: "/telecom/drafting", destination: "/telecom", permanent: true },
    // not permanent: the products may get their own pages again when they launch
    {
      source: "/technology/:key(telecom|gis)",
      destination: "/technology#:key",
      permanent: false,
    },
  ],
};

export default nextConfig;
