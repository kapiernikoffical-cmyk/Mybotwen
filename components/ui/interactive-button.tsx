"use client";

import React from "react";
import { motion, Transition } from "motion/react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
}

export const InteractiveHoverButton = React.forwardRef<
  HTMLButtonElement,
  InteractiveHoverButtonProps
>(({ text = "Button", className, ...props }, ref) => {
  const glowColors = ["#f4f4f5", "#d4d4d8", "#a1a1aa", "#e4e4e7"];
  const scale = 1.6;
  const duration = 6;

  const breatheEffect = {
    background: glowColors.map(
      (color) =>
        `radial-gradient(circle at 50% 50%, ${color} 0%, transparent 100%)`,
    ),
    scale: [1 * scale, 1.05 * scale, 1 * scale],
    transition: {
      repeat: Infinity,
      duration: duration,
      repeatType: "mirror",
      ease: "easeInOut",
    } as Transition,
  };

  return (
    <button
      ref={ref}
      className={cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-6 py-2 font-semibold transition-all duration-300",
        "border border-white/20 bg-white/10 text-white backdrop-blur-md",
        "hover:shadow-xl",
        className,
      )}
      {...props}
    >
      <motion.div
        animate={breatheEffect}
        className={cn(
          "pointer-events-none absolute inset-0 z-0 scale-[1.6] transform-gpu blur-lg",
        )}
        style={{
          willChange: "transform",
          backfaceVisibility: "hidden",
        }}
      />

      <span className="relative z-10 flex items-center gap-2 transition-all duration-300 group-hover:translate-x-1">
        {text}
        <ArrowRight className="h-4 w-4" />
      </span>
    </button>
  );
});

InteractiveHoverButton.displayName = "InteractiveHoverButton";
