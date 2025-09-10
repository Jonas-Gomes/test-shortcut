import { cloneElement } from "react";
import type { ReactElement, HTMLAttributes } from "react";
import { useShortcut } from "./useShortcut";

type ShortcutProps<T extends HTMLElement = HTMLElement> = {
  keys: string | string[];
  onKey: (key: string, event: KeyboardEvent) => void;
  children: ReactElement<HTMLAttributes<T>>;
};

export function Shortcut<T extends HTMLElement = HTMLElement>({
  keys,
  onKey,
  children,
}: ShortcutProps<T>) {
  const onKeyDown = useShortcut(keys, onKey);

  return cloneElement(children, {
    onKeyDown: (event: React.KeyboardEvent<T>) => {
      if (children.props.onKeyDown) {
        children.props.onKeyDown(event);
      }
      onKeyDown(event);
    },
  });
}
