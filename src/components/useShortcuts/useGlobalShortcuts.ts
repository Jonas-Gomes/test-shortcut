import { useEffect } from "react";

type GlobalShortcutKeys = string | string[];
type GlobalShortcutHandler = (key: string, event: KeyboardEvent) => void;

export function useGlobalShortcut(
  keys: GlobalShortcutKeys,
  onKey: GlobalShortcutHandler
) {
  useEffect(() => {
    const keysArray = Array.isArray(keys) ? keys : [keys];

    function handleKeyDown(event: KeyboardEvent) {
      if (keysArray.includes(event.key)) {
        onKey(event.key, event);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [keys, onKey]);
}
