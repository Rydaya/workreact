"use client";

import { useState } from "react";
import { faqItems, faqRevealDelays, sectionHeaders } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { cn } from "@/lib/cn";

const header = sectionHeaders.faq;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-[var(--bg-0)] py-[90px]">
      <Container>
        <Reveal>
          <SectionIntro
            eyebrow={header.eyebrow}
            title={header.title}
            titleAccent={header.titleAccent}
            accentClass={header.accentClass}
            subtitle={header.subtitle}
            subtitleClassName="mb-12"
          />
        </Reveal>

        <div className="mx-auto max-w-[720px]">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <Reveal key={item.question} delay={faqRevealDelays[index]}>
                <div className="border-b border-[var(--b0)] py-1.5">
                  <button
                    type="button"
                    className="flex w-full cursor-pointer items-center justify-between gap-3 py-[18px] text-left font-head text-[0.97rem] font-semibold text-[var(--t1)] transition-colors duration-200 hover:text-[var(--gold-lt)]"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    {item.question}
                    <span
                      className={cn(
                        "flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-[var(--bg-card)] text-[0.7rem] text-[var(--t2)] transition-[transform,background,color] duration-200",
                        isOpen && "rotate-180 bg-[var(--gold-dim)] text-[var(--gold)]",
                      )}
                      aria-hidden="true"
                    >
                      ▾
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-[0.9rem] leading-[1.75] text-[var(--t2)]">
                      {item.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
