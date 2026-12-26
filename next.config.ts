import type { NextConfig } from "next";
import widths from "./lib/image-widths.json";

const nextConfig: NextConfig = {
  // The build writes plain files to the "out" folder. No server is needed.
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: widths,
    imageSizes: [],
  },
};

export default nextConfig;
