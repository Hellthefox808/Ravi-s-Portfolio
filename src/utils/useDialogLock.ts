import { useEffect, useRef, type RefObject } from "react";

// Module-level stack so nested dialogs (e.g., Project Dossier -> Spec Compiler)
// handle Escape strictly LIFO and keep body scroll locked until the last modal closes.
const openDialogStack: symbol[] = [];
let savedBodyOverflow = "";

export function useDialogLock<T extends HTMLElement = HTMLDivElement>(
  isOpen: boolean,
  onClose: () => void,
  options?: {
    onArrowLeft?: () => void;
    onArrowRight?: () => void;
  }
): RefObject<T | null> {
  const containerRef = useRef<T | null>(null);
  const onCloseRef = useRef(onClose);
  const arrowLeftRef = useRef(options?.onArrowLeft);
  const arrowRightRef = useRef(options?.onArrowRight);

  useEffect(() => {
    onCloseRef.current = onClose;
    arrowLeftRef.current = options?.onArrowLeft;
    arrowRightRef.current = options?.onArrowRight;
  }, [onClose, options?.onArrowLeft, options?.onArrowRight]);

  useEffect(() => {
    if (!isOpen) return;

    const token = Symbol("dialog");
    const previousFocus = document.activeElement as HTMLElement | null;

    if (openDialogStack.length === 0) {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    openDialogStack.push(token);

    const handleKeyDown = (event: KeyboardEvent) => {
      // Only the topmost open dialog responds to global keyboard shortcuts
      if (openDialogStack[openDialogStack.length - 1] !== token) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      const target = event.target as HTMLElement | null;
      const isTyping = Boolean(target?.closest("input, textarea, select, [contenteditable]"));
      if (!isTyping && event.key === "ArrowLeft" && arrowLeftRef.current) {
        event.preventDefault();
        arrowLeftRef.current();
        return;
      }
      if (!isTyping && event.key === "ArrowRight" && arrowRightRef.current) {
        event.preventDefault();
        arrowRightRef.current();
        return;
      }

      if (event.key === "Tab" && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      if (openDialogStack[openDialogStack.length - 1] === token) {
        containerRef.current?.focus({ preventScroll: true });
      }
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      const idx = openDialogStack.indexOf(token);
      if (idx !== -1) openDialogStack.splice(idx, 1);
      if (openDialogStack.length === 0) {
        document.body.style.overflow = savedBodyOverflow;
      }
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  return containerRef;
}
