import { useRef, useState } from "react";
import { HomePage } from "./pages/HomePage";
import { PatternPage } from "./pages/PatternPage";
import { ConfigureProjectPage } from "./pages/ConfigureProjectPage";

function App() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [screen, setScreen] = useState<
    "home" | "configure" | "pattern"
  >("home");

  const [patternSize, setPatternSize] = useState({
    width: 80,
    height: 80,
  });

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
    setScreen("configure");
  }

  function handleGenerate(config: {
    name: string;
    width: number;
    height: number;
  }) {
    setPatternSize({
      width: config.width,
      height: config.height,
    });

    setScreen("pattern");
  }

  if (screen === "configure" && imageUrl) {
    return (
      <ConfigureProjectPage
        onGenerate={handleGenerate}
      />
    );
  }

  if (screen === "pattern" && imageUrl) {
    return (
      <PatternPage
        imageUrl={imageUrl}
        patternWidth={patternSize.width}
        patternHeight={patternSize.height}
      />
    );
  }

  return (
    <>
      <HomePage
        onUploadClick={handleUploadClick}
      />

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