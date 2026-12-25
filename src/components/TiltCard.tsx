import React, { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type HTMLMotionProps } from "motion/react";

interface TiltCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  maxTilt?: number;
}

export default function TiltCard({
  children,
  className = "",
  id,
  maxTilt = 4.5,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 24 });
  const springY = useSpring(y, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const mousePercentX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const mousePercentY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    x.set((event.clientX - rect.left) / rect.width - 0.5);
    y.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? props.style
          : ({
              rotateX,
              rotateY,
              transformPerspective: 1000,
              "--mouse-x": mousePercentX,
              "--mouse-y": mousePercentY,
              ...props.style,
            } as React.CSSProperties)
      }
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={`tilt-surface relative overflow-hidden ${className}`}
      {...props}
    >
      <div className="card-sheen z-[1]" aria-hidden="true" />
      {children}
    </motion.div>
  );
}
