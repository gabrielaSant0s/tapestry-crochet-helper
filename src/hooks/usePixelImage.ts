import { useEffect, useState } from "react";
import type { Pixel } from "../types/Pixel";

function rgbToHex(r: number, g: number, b: number) {
  return (
    "#" +
    [r, g, b]
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")
  );
}

export function usePixelImage(imageUrl: string) {
  const [pixels, setPixels] = useState<Pixel[][]>([]);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const image = new Image();

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      if (!ctx) return;

      canvas.width = image.width;
      canvas.height = image.height;

      ctx.drawImage(image, 0, 0);

      const imageData = ctx.getImageData(
        0,
        0,
        image.width,
        image.height
      );

      const matrix: Pixel[][] = [];

      for (let y = 0; y < image.height; y++) {
        const row: Pixel[] = [];

        for (let x = 0; x < image.width; x++) {
          const index = (y * image.width + x) * 4;

          const r = imageData.data[index];
          const g = imageData.data[index + 1];
          const b = imageData.data[index + 2];
          const a = imageData.data[index + 3];

          row.push({
            r,
            g,
            b,
            a,
            hex: rgbToHex(r, g, b),
          });
        }

        matrix.push(row);
      }

      setPixels(matrix);
      setWidth(image.width);
      setHeight(image.height);
    };

    image.src = imageUrl;
  }, [imageUrl]);

  return {
    pixels,
    width,
    height,
  };
}