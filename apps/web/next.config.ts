import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@geulria/shared", "@geulria/editor", "@geulria/canvas"],
};

export default nextConfig;
