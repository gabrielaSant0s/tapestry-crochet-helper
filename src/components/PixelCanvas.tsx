import { useEffect, useRef } from "react";
import type { Pixel } from "../types/Pixel";

type PixelCanvasProps = {
  pixels: Pixel[][];
  width: number;
  height: number;
};

const MAX_SIZE = 800;

export function PixelCanvas({
  pixels,
  width,
  height,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (canvas === null) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (ctx === null) {
      return;
    }

    const pixelSize = Math.min(
      MAX_SIZE / width,
      MAX_SIZE / height
    );

    canvas.width = Math.floor(width * pixelSize);
    canvas.height = Math.floor(height * pixelSize);

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pixel = pixels[y]?.[x];

        if (!pixel) {
          continue;
        }

        ctx.fillStyle = `rgba(${pixel.r}, ${pixel.g}, ${pixel.b}, ${
          pixel.a / 255
        })`;

        ctx.fillRect(
          x * pixelSize,
          y * pixelSize,
          pixelSize,
          pixelSize
        );
      }
    }
  }, [pixels, width, height]);

  return (
    <canvas
      ref={canvasRef}
      className="rounded border border-gray-300 shadow"
    />
  );
}