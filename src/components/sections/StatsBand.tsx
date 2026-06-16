import { stats, statsRevealDelays } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function StatsBand() {
  return (
    <div className="border-y border-[var(--b0)] bg-[var(--bg-1)] py-[52px]">
      <Container>
        <div className="grid grid-cols-4 max-[960px]:grid-cols-2 max-[540px]:grid-cols-2">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={statsRevealDelays[index]}>
              <div
                className={cn(
                  "px-7 py-2 text-center",
                  index === 0 && "pl-0",
                  index === stats.length - 1 && "border-r-0 pr-0",
                  index !== stats.length - 1 && "border-r border-[var(--b0)]",
                  index === 1 && "max-[960px]:border-r-0",
                  (index === 0 || index === 1) &&
                    "max-[960px]:mb-1 max-[960px]:border-b max-[960px]:border-[var(--b0)] max-[960px]:pb-[30px]",
                )}
              >
                <GradientText className="mb-2 block font-head text-[2.5rem] leading-[1.1] font-extrabold tracking-[-0.04em]">
                  {stat.value}
                </GradientText>
                <div className="text-[0.82rem] font-semibold text-[var(--t2)]">
                  {stat.label}
                </div>
                <div className="mt-[3px] text-[0.72rem] text-[var(--t3)]">{stat.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
