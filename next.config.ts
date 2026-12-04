import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://res.cloudinary.com/diq8ntcwq/image/upload/f_auto,q_auto/v*/sobre-*"),
    ],
  },
};

export default nextConfig;
