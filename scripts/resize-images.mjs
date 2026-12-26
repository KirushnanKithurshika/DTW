// Makes small WebP copies of every picture in public/images, so phones
// download less. Runs by itself before "npm run dev" and "npm run build".
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import widths from "../lib/image-widths.json" with { type: "json" };

const source = "public/images";
const target = "public/sized";

await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

const pictures = (await readdir(source)).filter((file) =>
  /\.(jpe?g|png|webp)$/i.test(file),
);

await Promise.all(
  pictures.flatMap((file) =>
    widths.map((width) =>
      sharp(path.join(source, file))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(target, `${path.parse(file).name}-${width}.webp`)),
    ),
  ),
);

console.log(`Resized ${pictures.length} pictures.`);
