type ConfigureProjectPageProps = {
  onGenerate: (config: {
    name: string;
    width: number;
    height: number;
  }) => void;
};

import { useState } from "react";

export function ConfigureProjectPage({
  onGenerate,
}: ConfigureProjectPageProps) {
  const [name, setName] = useState("Meu desenho");
  const [width, setWidth] = useState(80);
  const [height, setHeight] = useState(80);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    onGenerate({
      name,
      width,
      height,
    });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold">
          Configurar gráfico 🧶
        </h1>

        <div className="mt-6">
          <label className="block text-sm font-medium">
            Nome do projeto
          </label>

          <input
            className="mt-2 w-full rounded border p-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium">
            Largura
          </label>

          <input
            type="number"
            className="mt-2 w-full rounded border p-2"
            value={width}
            onChange={(e) =>
              setWidth(Number(e.target.value))
            }
          />
        </div>

        <div className="mt-4">
          <label className="block text-sm font-medium">
            Altura
          </label>

          <input
            type="number"
            className="mt-2 w-full rounded border p-2"
            value={height}
            onChange={(e) =>
              setHeight(Number(e.target.value))
            }
          />
        </div>

        <button
          type="submit"
          className="mt-8 w-full rounded bg-blue-600 px-4 py-3 text-white"
        >
          Gerar gráfico
        </button>
      </form>
    </main>
  );
}