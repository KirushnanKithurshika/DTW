import type { ImageLoaderProps } from "next/image";

/** Points a picture in public/images to its copy made by scripts/resize-images.mjs. */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  return src
    .replace(/^\/images\//, "/sized/")
    .replace(/\.\w+$/, `-${width}.webp`);
}
