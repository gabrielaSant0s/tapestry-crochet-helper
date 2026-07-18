import { UploadButton } from "../components/UploadButton";

type HomePageProps = {
  onUploadClick: () => void;
};

export function HomePage({ onUploadClick }: HomePageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="rounded-2xl bg-white p-10 shadow-xl text-center">
        <h1 className="text-4xl font-bold">
          🧶 Tapestry Crochet Helper
        </h1>

        <p className="mt-4 text-gray-600">
          Acompanhe suas carreiras de crochê com facilidade.
        </p>

        <div className="mt-8">
          <UploadButton onClick={onUploadClick} />
        </div>
      </div>
    </main>
  );
}