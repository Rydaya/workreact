import Link from "next/link";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "@/components/ui/icons/ArrowIcon";

const base =
  "relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-7 py-3.5 font-head text-[0.875rem] font-bold tracking-[0.01em] transition-[transform,box-shadow,background,border-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]";

const variants = {
  primary:
    "bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] text-[#150e00] hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgba(201,151,59,0.25)]",
  ghost:
    "border border-[var(--b1)] bg-transparent text-[var(--t1)] hover:-translate-y-0.5 hover:border-[var(--border-g)] hover:bg-[rgba(255,255,255,0.04)] hover:text-[var(--gold-lt)]",
  goldOutline:
    "border-[1.5px] border-[var(--border-g)] bg-transparent text-[var(--gold)] hover:-translate-y-0.5 hover:bg-[var(--gold-dim)]",
} as const;

type ButtonVariant = keyof typeof variants;

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: "default" | "sm";
  className?: string;
  children: React.ReactNode;
  showArrow?: boolean;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "default",
  className,
  children,
  showArrow,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(
    base,
    variants[variant],
    size === "sm" && "px-[18px] py-2.5 text-[0.8rem]",
    className,
  );

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
        {showArrow ? <ArrowIcon /> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
      {showArrow ? <ArrowIcon /> : null}
    </Link>
  );
}

export function ButtonSubmit({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="submit"
      className={cn(base, variants.primary, "w-full justify-center", className)}
    >
      {children}
    </button>
  );
}
