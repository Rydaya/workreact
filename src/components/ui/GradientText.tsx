import { cn } from "@/lib/cn";

type GradientTextProps = {
  children: React.ReactNode;
  variant?: "gold" | "blue" | "hero";
  className?: string;
  as?: "span" | "div";
};

const gradients = {
  gold: "bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)]",
  blue: "bg-[linear-gradient(90deg,#3e72ec_0%,#6090ff_100%)]",
  hero: "bg-[linear-gradient(120deg,#c9973b_0%,#ecc86a_45%,#c9973b_100%)]",
} as const;

export function GradientText({
  children,
  variant = "gold",
  className,
  as: Tag = "span",
}: GradientTextProps) {
  return (
    <Tag
      className={cn(
        "bg-clip-text text-transparent",
        gradients[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
