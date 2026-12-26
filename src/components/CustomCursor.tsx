import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isInput, setIsInput] = useState(false);
  const [isSuppressed, setIsSuppressed] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 32, stiffness: 380, mass: 0.45 });
  const ringY = useSpring(mouseY, { damping: 32, stiffness: 380, mass: 0.45 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;

    setIsVisible(true);
    let pressTimeout: ReturnType<typeof setTimeout> | undefined;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 14);
      mouseY.set(e.clientY - 14);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable = target.closest('button, a, [role="button"], .cursor-pointer');
      const inputEl = target.closest("input, textarea, select, [contenteditable]");
      const nativeZone = target.closest('[data-cursor="native"]');
      setIsInteractive(Boolean(clickable));
      setIsInput(Boolean(inputEl));
      setIsSuppressed(Boolean(nativeZone));
    };

    const handleDown = () => {
      setIsPressed(true);
      if (pressTimeout) clearTimeout(pressTimeout);
      pressTimeout = setTimeout(() => setIsPressed(false), 140);
    };

    const handleLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("mousedown", handleDown, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      if (pressTimeout) clearTimeout(pressTimeout);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mousedown", handleDown);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: ringX, y: ringY }}
      animate={{
        scale: isPressed ? 0.85 : isInput ? 1.15 : isInteractive ? 1.35 : 1,
        borderColor: isInteractive ? "rgba(186, 230, 253, 0.55)" : "rgba(255, 255, 255, 0.22)",
        backgroundColor: isInteractive ? "rgba(186, 230, 253, 0.05)" : "rgba(255, 255, 255, 0)",
        opacity: isSuppressed || isInput ? 0 : 0.72,
      }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className="pointer-events-none fixed top-0 left-0 z-50 flex h-7 w-7 items-center justify-center rounded-full border mix-blend-screen"
    >
      <motion.span
        animate={{ scale: isInteractive ? 0.45 : 1, opacity: isInput ? 0 : 0.85 }}
        className="h-1 w-1 rounded-full bg-white"
      />
    </motion.div>
  );
}
