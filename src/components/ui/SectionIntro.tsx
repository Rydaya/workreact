import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { cn } from "@/lib/cn";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  titleAccent?: string;
  accentVariant?: "gold" | "blue";
  accentClass?: string;
  titleSuffix?: string;
  subtitle: string;
  center?: boolean;
  className?: string;
  subtitleClassName?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  titleAccent,
  accentVariant,
  accentClass,
  titleSuffix,
  subtitle,
  center = true,
  className,
  subtitleClassName,
}: SectionIntroProps) {
  const gradientVariant =
    accentVariant ?? (accentClass === "text-blue" ? "blue" : "gold");
  return (
    <div className={cn(center && "text-center", className)}>
      <Eyebrow center={center}>{eyebrow}</Eyebrow>
      <h2 className="mb-[18px] text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.025em]">
        {title}{" "}
        {titleAccent ? (
          <GradientText variant={gradientVariant}>{titleAccent}</GradientText>
        ) : null}
        {titleSuffix ? ` ${titleSuffix}` : null}
      </h2>
      <p
        className={cn(
          "max-w-[540px] text-base leading-[1.75] text-[var(--t2)]",
          center && "mx-auto",
          subtitleClassName,
        )}
      >
        {subtitle}
      </p>
    </div>
  );
}
