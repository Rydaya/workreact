import {
  checkItems,
  checkRevealDelays,
  featureCards,
  sectionHeaders,
} from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const header = sectionHeaders.whyUs;

const sectionPad =
  "py-[var(--sec-py)] max-[960px]:py-[76px] max-[540px]:py-[60px]";

export function WhyUsSection() {
  return (
    <section className={`${sectionPad} bg-[var(--bg-1)]`} id="why-us">
      <Container>
        <div className="grid grid-cols-1 items-center gap-[52px] min-[1101px]:grid-cols-[1fr_1.15fr] min-[1101px]:gap-20">
          <div>
            <Reveal animation="left">
              <Eyebrow center={false}>{header.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal animation="left" delay={1}>
              <h2 className="mb-[18px] text-[clamp(1.85rem,3.5vw,2.75rem)] font-extrabold tracking-[-0.025em]">
                {header.title}
                <br />
                <GradientText variant="blue">{header.titleAccent}</GradientText>
              </h2>
            </Reveal>
            <Reveal animation="left" delay={2}>
              <p className="mb-10 max-w-[540px] text-base leading-[1.75] text-[var(--t2)]">
                {header.subtitle}
              </p>
            </Reveal>

            <div className="flex flex-col gap-[22px]">
              {checkItems.map((item, index) => (
                <Reveal
                  key={item.title}
                  animation="left"
                  delay={checkRevealDelays[index]}
                >
                  <div className="flex items-start gap-[15px]">
                    <div className="mt-px flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-g)] bg-[var(--gold-dim)] text-[0.72rem] font-bold text-[var(--gold)]">
                      ✓
                    </div>
                    <div>
                      <h4 className="mb-[5px] font-head text-[0.97rem] font-bold text-[var(--t1)]">
                        {item.title}
                      </h4>
                      <p className="text-[0.845rem] leading-[1.65] text-[var(--t2)]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal animation="right" delay={2}>
            <div className="grid grid-cols-1 gap-4 min-[541px]:grid-cols-2">
              {featureCards.map((card) => (
                <div
                  key={card.title}
                  className={cn(
                    "rounded-[var(--r-l)] border border-[var(--b0)] bg-[var(--bg-card)] px-6 py-7 transition-[transform,border-color,box-shadow] duration-[450ms] hover:-translate-y-[5px] hover:border-[var(--border-g)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.22)]",
                  )}
                >
                  <div className="mb-3.5 text-[1.65rem]">{card.emoji}</div>
                  <h4 className="mb-2.5 font-head text-[0.97rem] font-bold">
                    {card.title}
                  </h4>
                  <p className="text-[0.82rem] leading-[1.65] text-[var(--t2)]">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
