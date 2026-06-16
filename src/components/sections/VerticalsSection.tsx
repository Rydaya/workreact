import { sectionHeaders, staggeredCardDelays, verticals } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

const header = sectionHeaders.verticals;

const sectionPad =
  "py-[var(--sec-py)] max-[960px]:py-[76px] max-[540px]:py-[60px]";

export function VerticalsSection() {
  return (
    <section className={`${sectionPad} bg-[var(--bg-0)]`} id="verticals">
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

        <div className="mt-[52px] grid grid-cols-4 gap-[18px] max-[960px]:grid-cols-2 max-[540px]:grid-cols-1">
          {verticals.map((item, index) => (
            <Reveal key={item.name} delay={staggeredCardDelays[index]}>
              <div className="group relative cursor-default overflow-hidden rounded-[var(--r-l)] border border-[var(--b0)] bg-[var(--bg-card)] px-6 py-[30px] transition-[transform,border-color,box-shadow,background] duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] after:absolute after:inset-x-0 after:top-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[linear-gradient(90deg,#c9973b_0%,#e6b85c_100%)] after:transition-transform after:duration-[450ms] after:ease-[cubic-bezier(0.16,1,0.3,1)] after:content-[''] hover:-translate-y-[7px] hover:border-[var(--border-g)] hover:bg-[var(--bg-card-h)] hover:shadow-[0_22px_55px_rgba(0,0,0,0.32)] hover:after:scale-x-100">
                <span className="mb-3.5 block text-[1.9rem]">{item.emoji}</span>
                <h3 className="mb-2.5 font-head text-[1.05rem] font-bold">{item.name}</h3>
                <p className="text-[0.83rem] leading-[1.62] text-[var(--t2)]">{item.desc}</p>
                <span className="mt-3.5 inline-block rounded-full bg-[var(--gold-dim)] px-2.5 py-[3px] text-[0.69rem] font-bold tracking-[0.07em] text-[var(--gold)] uppercase">
                  {item.pill}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
