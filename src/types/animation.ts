import type { ReactNode } from "react";

export type RevealAnimation = "up" | "left" | "right" | "scale";

export type RevealProps = {
  animation?: RevealAnimation;
  delay?: 1 | 2 | 3 | 4 | 5;
  className?: string;
  children: ReactNode;
};
