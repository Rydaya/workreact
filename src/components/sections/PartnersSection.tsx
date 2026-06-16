import { partners, sectionHeaders } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const header = sectionHeaders.partners;

function PartnerChip({ emoji, name }: { emoji: string; name: string }) {
  return (
    <div className="flex shrink-0 cursor-default items-center gap-2.5 rounded-full border border-[var(--b0)] bg-[var(--bg-card)] px-5 py-[11px] whitespace-nowrap transition-[border-color,background] duration-200 hover:border-[var(--border-g)] hover:bg-[var(--bg-card-h)]">
      <div className="flex h-[22px] w-[22px] items-center justify-center rounded-[5px] bg-[var(--gold-dim)] text-[0.75rem]">
        {emoji}
      </div>
      <span className="text-[0.845rem] font-semibold text-[var(--t2)]">{name}</span>
    </div>
  );
}

export function PartnersSection() {
  const track = [...partners, ...partners];

  return (
    <section className="overflow-hidden bg-[var(--bg-0)] py-[88px]" id="partners">
      <Container className="mb-12">
        <Reveal>
          <SectionIntro
            eyebrow={header.eyebrow}
            title={header.title}
            titleAccent={header.titleAccent}
            accentClass={header.accentClass}
            subtitle={header.subtitle}
          />
        </Reveal>
      </Container>

      <div
        className="relative mt-11 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      >
        <div className="flex w-max gap-5 [animation:roll_32s_linear_infinite] hover:[animation-play-state:paused]">
          {track.map((partner, index) => (
            <PartnerChip
              key={`${partner.name}-${index}`}
              emoji={partner.emoji}
              name={partner.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
