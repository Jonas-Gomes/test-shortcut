import { useCallback } from "react";

/**
 * Hook para lidar com atalhos de teclado em um elemento específico.
 *
 * @param keys Tecla ou lista de teclas que devem ser capturadas.
 * @param onKey Função chamada quando a tecla for pressionada.
 * @returns Callback que pode ser passado para onKeyDown de um elemento React.
 */
export function useShortcut(
  keys: string | string[],
  onKey: (key: string, event: KeyboardEvent) => void
) {
  const keysArray = Array.isArray(keys) ? keys : [keys];

  return useCallback(
    (event: React.KeyboardEvent) => {
      if (keysArray.includes(event.key)) {
        onKey(event.key, event.nativeEvent);
      }
    },
    [keysArray, onKey]
  );
}
