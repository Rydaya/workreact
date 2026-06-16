import { cn } from "@/lib/cn";

type EyebrowProps = {
  children: React.ReactNode;
  center?: boolean;
  className?: string;
};

export function Eyebrow({ children, center, className }: EyebrowProps) {
  return (
    <div
      className={cn(
        "mb-[18px] inline-flex items-center gap-[9px] text-[0.72rem] font-bold tracking-[0.14em] text-[var(--gold)] uppercase",
        "before:block before:h-0.5 before:w-[18px] before:shrink-0 before:rounded-sm before:bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] before:content-['']",
        center && "justify-center",
        className,
      )}
    >
      {children}
    </div>
  );
}
