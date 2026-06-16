"use client";

import { useEffect } from "react";
import { heroContent, heroKpis } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { Reveal } from "@/components/ui/Reveal";
import { HeroDecoIcon } from "../ui/icons/HeroDecoIcon";

export function HeroSection() {
  useEffect(() => {
    const orbA = document.querySelector<HTMLElement>(".orb-a");
    const orbB = document.querySelector<HTMLElement>(".orb-b");

    const onScroll = () => {
      const y = window.scrollY;
      if (orbA) orbA.style.transform = `translateY(${y * 0.12}px)`;
      if (orbB) orbB.style.transform = `translateY(${y * 0.08}px)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero">
      <div className="hero-grid" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="orb orb-c" />
      <HeroDecoIcon />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="w-full max-w-[780px] min-[1200px]:w-[780px]">
          <div className="w-full min-[1200px]:max-w-[780px]">
            <Reveal>
              <div className="mb-[30px] inline-flex items-center gap-[9px] rounded-full border border-[var(--border-g)] bg-[var(--gold-dim)] px-4 py-[7px] text-[0.72rem] font-bold tracking-[0.1em] text-[var(--gold)] uppercase">
                <span className="h-[7px] w-[7px] rounded-full bg-[var(--gold)] [animation:bpulse_2.2s_ease-in-out_infinite]" />
                {heroContent.badge}
              </div>
            </Reveal>

            <Reveal delay={1}>
              <h1 className="mb-[26px] text-[clamp(2.7rem,5.5vw,5rem)] font-extrabold leading-[1.08] tracking-[-0.032em] min-[1200px]:max-w-[780px]">
                <span className="block">{heroContent.title.line1}</span>
                <span className="block">
                  {heroContent.title.line2Prefix}
                  <GradientText variant="hero">
                    {heroContent.title.highlight1}
                  </GradientText>
                  <br className="hidden min-[1200px]:block" />
                  <GradientText variant="hero">
                    {heroContent.title.highlight2}
                  </GradientText>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mb-[42px] max-w-[580px] text-[clamp(1rem,1.8vw,1.15rem)] leading-[1.75] text-[var(--t2)]">
                {heroContent.subtitle.before}
                <strong className="font-medium text-[var(--t1)]">
                  {heroContent.subtitle.highlight}
                </strong>
                {heroContent.subtitle.after}
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mb-14 flex flex-wrap gap-3">
                <ButtonLink href={heroContent.actions.primary.href} showArrow>
                  {heroContent.actions.primary.label}
                </ButtonLink>
                <ButtonLink
                  href={heroContent.actions.secondary.href}
                  variant="ghost"
                >
                  {heroContent.actions.secondary.label}
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={4}>
              <div className="flex flex-wrap gap-[30px] border-t border-[var(--b0)] pt-9 max-[540px]:gap-[22px]">
                {heroKpis.map((kpi) => (
                  <div key={kpi.label} className="flex flex-col gap-[3px]">
                    <GradientText className="font-head text-[1.75rem] leading-none font-extrabold tracking-[-0.03em]">
                      {kpi.value}
                    </GradientText>
                    <span className="text-[0.78rem] font-medium text-[var(--t3)]">
                      {kpi.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
