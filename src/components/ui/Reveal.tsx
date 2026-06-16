import {
  cloneElement,
  isValidElement,
  type ReactElement,
} from "react";
import type { RevealProps } from "@/types/animation";

export function Reveal({
  animation = "up",
  delay,
  className = "",
  children,
}: RevealProps) {
  if (!isValidElement(children)) {
    return (
      <div
        data-a={animation}
        {...(delay ? { "data-d": String(delay) } : {})}
        className={className}
      >
        {children}
      </div>
    );
  }

  const child = children as ReactElement<{ className?: string }>;
  const mergedClassName = [child.props.className, className]
    .filter(Boolean)
    .join(" ");

  return cloneElement(child, {
    "data-a": animation,
    ...(delay ? { "data-d": String(delay) } : {}),
    className: mergedClassName || undefined,
  } as Record<string, string>);
}
