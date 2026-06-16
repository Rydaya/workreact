import { headerCta, sectionHeaders } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";

const header = sectionHeaders.cta;
const cta = headerCta.home;

export function CtaSection() {
  return (
    <section className="bg-[var(--bg-0)] py-[100px]">
      <Container>
        <Reveal animation="scale">
          <div className="cta-box relative overflow-hidden rounded-[var(--r-xl)] border border-[rgba(201,151,59,0.14)] bg-[linear-gradient(145deg,#0d1630_0%,#09112a_100%)] px-[60px] py-[84px] text-center max-[960px]:px-9 max-[960px]:py-[60px] max-[540px]:px-[22px] max-[540px]:py-11">
            <Eyebrow center>{header.eyebrow}</Eyebrow>
            <h2 className="mb-4 text-[clamp(1.9rem,3.5vw,2.85rem)] font-extrabold tracking-[-0.025em]">
              {header.title}{" "}
              <GradientText>{header.titleAccent}</GradientText> {header.titleSuffix}
            </h2>
            <p className="mx-auto mb-10 max-w-[480px] text-[1.02rem] leading-[1.75] text-[var(--t2)]">
              {header.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <ButtonLink href={cta.primary.href} showArrow>
                {cta.primary.label}
              </ButtonLink>
              <ButtonLink href={cta.ghost.href} variant="goldOutline">
                {cta.ghost.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
