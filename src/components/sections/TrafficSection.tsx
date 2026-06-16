import { sectionHeaders, staggeredCardDelays, trafficSources } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const header = sectionHeaders.traffic;

const sectionPad =
  "py-[var(--sec-py)] max-[960px]:py-[76px] max-[540px]:py-[60px]";

export function TrafficSection() {
  return (
    <section className={`${sectionPad} bg-[var(--bg-1)]`} id="traffic">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow={header.eyebrow}
            title={header.title}
            titleAccent={header.titleAccent}
            accentClass={header.accentClass}
            subtitle={header.subtitle}
          />
        </Reveal>

        <div className="mt-[52px] grid grid-cols-4 gap-4 max-md:grid-cols-2">
          {trafficSources.map((item, index) => (
            <Reveal key={item.name} animation="scale" delay={staggeredCardDelays[index]}>
              <div className="flex flex-col items-center gap-[11px] rounded-[var(--r-m)] border border-[var(--b0)] bg-[var(--bg-card)] px-[18px] py-[26px] text-center transition-[transform,border-color,background,box-shadow] duration-200 hover:-translate-y-[5px] hover:border-[var(--blue-lt)] hover:bg-[var(--bg-card-h)] hover:shadow-[0_14px_36px_rgba(62,114,236,0.14)]">
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[13px] bg-[var(--blue-dim)] text-[1.35rem]">
                  {item.emoji}
                </div>
                <div className="font-head text-[0.88rem] font-bold text-[var(--t1)]">
                  {item.name}
                </div>
                <div className="text-[0.72rem] text-[var(--t3)]">{item.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
