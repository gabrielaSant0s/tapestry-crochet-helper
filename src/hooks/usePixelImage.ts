import { useEffect, useState } from "react";
import type { Pixel } from "../types/Pixel";

export function usePixelImage(
  imageUrl: string,
  targetWidth: number,
  targetHeight: number
) {
  const [pixels, setPixels] = useState<Pixel[][]>([]);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      ctx.imageSmoothingEnabled = false;

      ctx.drawImage(
        image,
        0,
        0,
        targetWidth,
        targetHeight
      );

      const imageData = ctx.getImageData(
        0,
        0,
        targetWidth,
        targetHeight
      );

      const matrix: Pixel[][] = [];

      for (let y = 0; y < targetHeight; y++) {
        const row: Pixel[] = [];

        for (let x = 0; x < targetWidth; x++) {
          const index =
            (y * targetWidth + x) * 4;

          row.push({
            r: imageData.data[index],
            g: imageData.data[index + 1],
            b: imageData.data[index + 2],
            a: imageData.data[index + 3],
            hex: `#${(
              (1 << 24) +
              (imageData.data[index] << 16) +
              (imageData.data[index + 1] << 8) +
              imageData.data[index + 2]
            )
              .toString(16)
              .slice(1)}`,
          });
        }

        matrix.push(row);
      }

      setPixels(matrix);
      setWidth(targetWidth);
      setHeight(targetHeight);
    };

    image.src = imageUrl;
  }, [
    imageUrl,
    targetWidth,
    targetHeight,
  ]);

  return {
    pixels,
    width,
    height,
  };
}