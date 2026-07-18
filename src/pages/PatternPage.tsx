import { useEffect, useState } from "react";
import { PixelCanvas } from "../components/PixelCanvas";
import { usePixelImage } from "../hooks/usePixelImage";

type PatternPageProps = {
  imageUrl: string;
  patternWidth: number;
  patternHeight: number;
};

export function PatternPage({
  imageUrl,
  patternWidth,
  patternHeight,
}: PatternPageProps) {
  const {
    pixels,
    width,
    height,
  } = usePixelImage(
    imageUrl,
    patternWidth,
    patternHeight
  );

  const [currentRow, setCurrentRow] = useState<number | null>(
    null
  );

  useEffect(() => {
    if (height > 0) {
      setCurrentRow(height - 1);
    }
  }, [height]);

  function completeRow() {
    if (currentRow === null) return;

    if (currentRow > 0) {
      setCurrentRow(currentRow - 1);
    } else {
      alert("🎉 Gráfico concluído!");
    }
  }

  function previousRow() {
    if (currentRow === null) return;

    if (currentRow < height - 1) {
      setCurrentRow(currentRow + 1);
    }
  }

  if (!pixels.length || currentRow === null) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Carregando desenho...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-4 text-3xl font-bold">
          Seu gráfico 🧶
        </h1>

        <p className="mb-2">
          Tamanho: {width} x {height}
        </p>

        <p className="mb-6 text-lg font-medium">
          Carreira atual: {height - currentRow}
        </p>

        <PixelCanvas
          pixels={pixels}
          width={width}
          height={height}
          currentRow={currentRow}
        />

        <div className="mt-8 flex gap-4">
          <button
            onClick={previousRow}
            className="rounded-lg border border-gray-400 px-6 py-3 font-medium"
          >
            ← Voltar carreira
          </button>

          <button
            onClick={completeRow}
            className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white"
          >
            Concluir carreira ✓
          </button>
        </div>
      </div>
    </main>
  );
}