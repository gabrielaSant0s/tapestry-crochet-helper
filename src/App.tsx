import { useRef, useState } from "react";
import { HomePage } from "./pages/HomePage";
import { PatternPage } from "./pages/PatternPage";

function App() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  function handleUploadClick() {
    inputRef.current?.click();
  }

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    setImageUrl(url);
  }

  if (imageUrl) {
    return <PatternPage imageUrl={imageUrl} />;
  }

  return (
    <>
      <HomePage onUploadClick={handleUploadClick} />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFileChange}
      />
    </>
  );
}

export default App;