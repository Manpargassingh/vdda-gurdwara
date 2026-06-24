"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface CardHoverRevealContextValue {
  isHovered: boolean;
  setIsHovered: React.Dispatch<React.SetStateAction<boolean>>;
}

const CardHoverRevealContext = React.createContext<CardHoverRevealContextValue | null>(null);

function useCardHoverRevealContext() {
  const context = React.useContext(CardHoverRevealContext);
  if (!context) {
    throw new Error("useCardHoverRevealContext must be used within a CardHoverReveal");
  }
  return context;
}

const CardHoverReveal = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
      <CardHoverRevealContext.Provider value={{ isHovered, setIsHovered }}>
        <div
          ref={ref}
          className={cn("card-hover-reveal", className)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          {...props}
        />
      </CardHoverRevealContext.Provider>
    );
  }
);
CardHoverReveal.displayName = "CardHoverReveal";

interface CardHoverRevealMainProps {
  initialScale?: number;
  hoverScale?: number;
}

const CardHoverRevealMain = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CardHoverRevealMainProps
>(({ className, initialScale = 1, hoverScale = 1.05, style, ...props }, ref) => {
  const { isHovered } = useCardHoverRevealContext();
  return (
    <div
      ref={ref}
      className={cn("card-hover-reveal-main", className)}
      style={{
        transform: `scale(${isHovered ? hoverScale : initialScale})`,
        ...style
      }}
      {...props}
    />
  );
});
CardHoverRevealMain.displayName = "CardHoverRevealMain";

const CardHoverRevealContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, style, ...props }, ref) => {
  const { isHovered } = useCardHoverRevealContext();
  return (
    <div
      ref={ref}
      className={cn("card-hover-reveal-content", className)}
      style={{
        transform: isHovered ? "translateY(0)" : "translateY(120%)",
        opacity: isHovered ? 1 : 0,
        ...style
      }}
      {...props}
    />
  );
});
CardHoverRevealContent.displayName = "CardHoverRevealContent";

export { CardHoverReveal, CardHoverRevealMain, CardHoverRevealContent };
