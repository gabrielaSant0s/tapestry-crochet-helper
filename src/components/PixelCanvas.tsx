import { useEffect, useRef } from "react";
import type { Pixel } from "../types/Pixel";

type PixelCanvasProps = {
  pixels: Pixel[][];
  width: number;
  height: number;
  currentRow: number;
};

const CANVAS_SIZE = 800;

export function PixelCanvas({
  pixels,
  width,
  height,
  currentRow,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    const ctx = context;

    const pixelSize = Math.floor(
      Math.min(
        CANVAS_SIZE / width,
        CANVAS_SIZE / height
      )
    );

    canvas.width = width * pixelSize;
    canvas.height = height * pixelSize;

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    function drawPixel(
      pixel: Pixel,
      x: number,
      y: number
    ) {
      ctx.fillStyle = `rgb(${pixel.r}, ${pixel.g}, ${pixel.b})`;

      ctx.fillRect(
        x * pixelSize,
        y * pixelSize,
        pixelSize,
        pixelSize
      );

      ctx.strokeStyle = "#ddd";

      ctx.strokeRect(
        x * pixelSize,
        y * pixelSize,
        pixelSize,
        pixelSize
      );
    }

    // Desenha todos os pixels
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pixel = pixels[y]?.[x];

        if (!pixel) continue;

        drawPixel(pixel, x, y);
      }
    }

    // Escurece o restante do gráfico
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    // Redesenha a carreira atual sem escurecer
    if (currentRow >= 0) {
      for (let x = 0; x < width; x++) {
        const pixel = pixels[currentRow]?.[x];

        if (!pixel) continue;

        drawPixel(
          pixel,
          x,
          currentRow
        );
      }
    }
  }, [
    pixels,
    width,
    height,
    currentRow,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="rounded border bg-white shadow"
    />
  );
}