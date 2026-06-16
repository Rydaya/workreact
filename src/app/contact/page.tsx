import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  contactChannels,
  contactDetails,
  contactPageContent,
  siteConfig,
} from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = siteConfig.contactMetadata;

export default function ContactPage() {
  const { hero, intro } = contactPageContent;

  return (
    <>
      <header className="page-hero relative overflow-hidden border-b border-[var(--b0)] bg-[var(--bg-1)] pt-[148px] pb-20">
        <Container>
          <Reveal>
            <Eyebrow center={false}>{hero.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mb-3 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.025em]">
              {hero.title} <GradientText>{hero.titleAccent}</GradientText>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="text-[0.97rem] text-[var(--t2)]">{hero.subtitle}</p>
          </Reveal>
        </Container>
      </header>

      <main className="py-20" id="contact-form">
        <Container>
          <div className="grid items-start gap-16 max-[960px]:grid-cols-1 min-[961px]:grid-cols-[1fr_1.5fr]">
            <Reveal animation="left">
              <div>
                <h3 className="mb-3.5 font-head text-[1.55rem] font-bold">
                  {intro.title}
                  <br />
                  <GradientText>{intro.titleAccent}</GradientText>
                </h3>
                <p className="mb-10 text-[0.93rem] leading-[1.75] text-[var(--t2)]">
                  {intro.description}
                </p>

                <div className="mb-10 flex flex-col gap-[22px]">
                  {contactDetails.map((item) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] border border-[var(--b0)] bg-[var(--bg-card)] text-base">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="mb-1 text-[0.75rem] font-bold tracking-[0.07em] text-[var(--t3)] uppercase">
                          {item.title}
                        </h4>
                        {item.type === "link" ? (
                          <a
                            href={item.href}
                            className="text-[0.92rem] text-[var(--t1)] transition-colors duration-200 hover:text-[var(--gold)]"
                            target={item.href?.startsWith("http") ? "_blank" : undefined}
                            rel={
                              item.href?.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-[0.92rem] text-[var(--t1)]">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mb-2 text-[0.83rem] font-semibold tracking-[0.05em] text-[var(--t3)] uppercase">
                  {intro.channelsLabel}
                </p>
                <div className="mb-9 flex flex-wrap gap-2.5">
                  {contactChannels.map((channel) => (
                    <ButtonLink
                      key={channel.label}
                      href={channel.href}
                      variant="ghost"
                      size="sm"
                    >
                      {channel.label}
                    </ButtonLink>
                  ))}
                </div>

                <div className="relative mt-9 h-[220px] overflow-hidden rounded-[var(--r-l)] border border-[var(--b0)] bg-[var(--bg-card)]">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(62,114,236,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(62,114,236,0.05) 1px, transparent 1px)",
                      backgroundSize: "28px 28px",
                    }}
                  />
                  <div className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-1.5 text-[0.83rem] text-[var(--t3)]">
                    <div className="map-stub-pin relative mb-1 h-8 w-8" />
                    <span>{intro.mapLabel}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal animation="right">
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </main>

      <FaqSection />
    </>
  );
}
