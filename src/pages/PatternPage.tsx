import { PixelCanvas } from "../components/PixelCanvas";
import { usePixelImage } from "../hooks/UsePixelImage";

type PatternPageProps = {
  imageUrl: string;
};

export function PatternPage({
  imageUrl,
}: PatternPageProps) {
  const {
    pixels,
    width,
    height,
  } = usePixelImage(imageUrl);

  console.log({
    pixels,
    width,
    height,
  });

  if (!pixels.length) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Carregando desenho...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 p-10">
      <h1 className="mb-8 text-3xl font-bold">
        Seu desenho 🧶
      </h1>

      <PixelCanvas
        pixels={pixels}
        width={width}
        height={height}
      />
    </main>
  );
}