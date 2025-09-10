import { useCallback } from "react";
import { Shortcut, useGlobalShortcut } from "./components/useShortcuts";

function App() {
  const onKey = useCallback((key: string) => {
    alert(`Shortcut: ${key}`);
  }, []);

  useGlobalShortcut("g", (key) => alert(`Global shortcut: ${key}`));

  return (
    <div className="body">
      <h1>Shortcuts test</h1>

      <Shortcut keys={["x", "X"]} onKey={onKey}>
        <button className="button">
          Click here and press "x"
        </button>
      </Shortcut>

      <p>
        Press <strong>g</strong> from anywhere to use globally.
      </p>
    </div>
  );
}

export default App;
