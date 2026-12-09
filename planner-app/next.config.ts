import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Testomgeving: niet in zoekmachines.
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
