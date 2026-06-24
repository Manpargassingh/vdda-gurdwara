"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Intensity = "sm" | "md" | "lg";

interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowIntensity?: Intensity;
  shadowIntensity?: Intensity;
  blurIntensity?: Intensity;
  borderRadius?: string;
  draggable?: boolean;
}

export const LiquidGlassCard = React.forwardRef<HTMLDivElement, LiquidGlassCardProps>(
  (
    {
      className,
      glowIntensity = "md",
      shadowIntensity = "md",
      blurIntensity = "md",
      borderRadius = "12px",
      draggable = false,
      style,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        draggable={draggable}
        className={cn(
          "liquid-glass-card",
          `liquid-glass-glow-${glowIntensity}`,
          `liquid-glass-shadow-${shadowIntensity}`,
          `liquid-glass-blur-${blurIntensity}`,
          className
        )}
        style={{ borderRadius, ...style }}
        {...props}
      />
    );
  }
);
LiquidGlassCard.displayName = "LiquidGlassCard";
