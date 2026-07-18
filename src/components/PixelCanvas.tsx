import { useEffect, useRef, useState } from "react";
import type { Pixel } from "../types/Pixel";

type PixelCanvasProps = {
  pixels: Pixel[][];
  width: number;
  height: number;
  currentRow: number;
};

const INITIAL_PIXEL_SIZE = 20;

export function PixelCanvas({
  pixels,
  width,
  height,
  currentRow,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [pixelSize, setPixelSize] = useState(
    INITIAL_PIXEL_SIZE
  );

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const context = canvas.getContext("2d");

    if (!context) return;

    const ctx = context;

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

    // desenha todos os pixels
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pixel = pixels[y]?.[x];

        if (!pixel) continue;

        drawPixel(pixel, x, y);
      }
    }

    // camada escura no restante
    ctx.fillStyle = "rgba(0,0,0,0.45)";

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    // redesenha carreira atual
    for (let x = 0; x < width; x++) {
      const pixel = pixels[currentRow]?.[x];

      if (!pixel) continue;

      drawPixel(
        pixel,
        x,
        currentRow
      );
    }

  }, [
    pixels,
    width,
    height,
    currentRow,
    pixelSize,
  ]);

  return (
    <div>
      <div className="mb-4 flex gap-3">
        <button
          className="rounded bg-white px-4 py-2 shadow"
          onClick={() =>
            setPixelSize((size) =>
              Math.max(5, size - 5)
            )
          }
        >
          ➖
        </button>

        <button
          className="rounded bg-white px-4 py-2 shadow"
          onClick={() =>
            setPixelSize((size) =>
              Math.min(80, size + 5)
            )
          }
        >
          ➕
        </button>

        <span className="flex items-center">
          {pixelSize}px
        </span>
      </div>

      <div className="overflow-auto max-w-full">
        <canvas
          ref={canvasRef}
          className="rounded border bg-white shadow"
        />
      </div>
    </div>
  );
}