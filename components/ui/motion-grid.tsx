"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface MotionGridProps {
  speed?: string;
  opacity?: number;
  direction?: "left" | "right";
  lineColor?: string;
  lineWidth?: string;
  gridSpacing?: string;
  backgroundColor?: string;
  glowGradient?: string;
  enableGlow?: boolean;
  className?: string;
  children?: React.ReactNode;
}

function cssTime(value: string, fallback: string) {
  return /^\d+(\.\d+)?(ms|s)$/.test(value) ? value : fallback;
}

function cssLength(value: string, fallback: string) {
  return /^\d+(\.\d+)?(px|rem|%)$/.test(value) ? value : fallback;
}

function rgbTriplet(value: string, fallback: string) {
  return /^\d{1,3},\s*\d{1,3},\s*\d{1,3}$/.test(value) ? value : fallback;
}

export function MotionGrid({
  speed = "30s",
  opacity = 0.1,
  direction = "right",
  lineColor = "0, 255, 128",
  lineWidth = "1px",
  gridSpacing = "20px",
  backgroundColor = "#0f0f0f",
  enableGlow = true,
  className,
  children,
}: MotionGridProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const animationName = `diagonalGridMove${id}`;
  const safeSpeed = cssTime(speed, "30s");
  const safeLineWidth = cssLength(lineWidth, "1px");
  const safeSpacing = cssLength(gridSpacing, "20px");
  const safeColor = rgbTriplet(lineColor, "212, 212, 216");
  const safeOpacity = Number.isFinite(opacity)
    ? Math.min(1, Math.max(0, opacity))
    : 0.1;
  const directionValue = direction === "right" ? "40px" : "-40px";

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundColor }}
    >
      <style>{`@keyframes ${animationName}{0%{background-position:0 0}100%{background-position:${directionValue} ${directionValue}}}`}</style>

      {enableGlow && (
        <div
          className={cn(
            "absolute inset-0 z-0 opacity-70",
            "bg-[radial-gradient(125%_125%_at_50%_10%,#ffffff_40%,#14b8a6_100%)]",
            "dark:bg-[radial-gradient(125%_125%_at_50%_10%,#000000_42%,#0f766e_100%)]",
          )}
        />
      )}

      <motion.div
        style={
          {
            "--speed": safeSpeed,
            "--line-color": safeColor,
            "--opacity": safeOpacity,
            "--line-width": safeLineWidth,
            "--grid-spacing": safeSpacing,
            backgroundImage: `
              repeating-linear-gradient(45deg, rgba(var(--line-color), var(--opacity)) 0, rgba(var(--line-color), var(--opacity)) var(--line-width), transparent var(--line-width), transparent var(--grid-spacing)),
              repeating-linear-gradient(-45deg, rgba(var(--line-color), var(--opacity)) 0, rgba(var(--line-color), var(--opacity)) var(--line-width), transparent var(--line-width), transparent var(--grid-spacing))
            `,
            backgroundSize: "40px 40px",
            animation: `${animationName} var(--speed) linear infinite`,
          } as React.CSSProperties
        }
        className="pointer-events-none absolute inset-0 z-10"
      />

      {children && <div className="relative z-20">{children}</div>}
    </div>
  );
}

export default MotionGrid;
