"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

export default function TiltCard({
  children,
  className = "",
  maxTilt = 7,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const reduce = useReducedMotion();
  const [transform, setTransform] = useState("perspective(1100px) rotateX(0deg) rotateY(0deg)");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    if (reduce) {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = null;
      setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg)");
      setGlare((g) => ({ ...g, opacity: 0 }));
    }
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, [reduce]);

  function handleMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      setTransform(
        `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
      );
      setGlare({ x: px * 100, y: py * 100, opacity: 0.55 });
    });
  }

  function handleLeave() {
    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = null;
    setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg)");
    setGlare((g) => ({ ...g, opacity: 0 }));
  }

  return (
    <div
      className={`group relative [perspective:1100px] ${className}`}
      onPointerMove={reduce ? undefined : handleMove}
      onPointerLeave={reduce ? undefined : handleLeave}
    >
      <div
        className={`relative will-change-transform ${reduce ? "" : "transition-transform duration-200 ease-out"}`}
        style={reduce ? undefined : { transform, transformStyle: "preserve-3d" }}
      >
        {children}
        {!reduce && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl mix-blend-soft-light transition-opacity duration-200"
            style={{
              opacity: glare.opacity,
              background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.55), transparent 55%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
