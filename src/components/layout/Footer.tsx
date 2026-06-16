import Link from "next/link";
import {
  footerCompany,
  footerContent,
  footerTraffic,
  footerVerticals,
  siteConfig,
  socialLinks,
} from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--b0)] bg-[var(--bg-0)] pt-[72px] pb-[34px]">
      <Container>
        <div className="mb-[60px] grid grid-cols-1 gap-7 max-[1100px]:grid-cols-2 max-[1100px]:gap-9 md:gap-12 lg:grid-cols-[1.9fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-[18px] max-w-[260px] text-[0.875rem] leading-[1.72] text-[var(--t2)]">
              {footerContent.description}
            </p>
            <div className="mt-[26px] flex gap-[9px]">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--b0)] bg-[var(--bg-card)] text-[0.85rem] text-[var(--t2)] transition-[border-color,color,background] duration-200 hover:border-[var(--border-g)] hover:bg-[var(--gold-dim)] hover:text-[var(--gold)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 font-head text-[0.78rem] font-bold tracking-[0.08em] text-[var(--t1)] uppercase">
              {footerContent.columns.verticals}
            </h4>
            <ul className="flex flex-col gap-[11px]">
              {footerVerticals.map((item) => (
                <li key={item}>
                  <Link
                    href="#verticals"
                    className="text-[0.865rem] text-[var(--t2)] transition-colors duration-200 hover:text-[var(--gold-lt)]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-head text-[0.78rem] font-bold tracking-[0.08em] text-[var(--t1)] uppercase">
              {footerContent.columns.traffic}
            </h4>
            <ul className="flex flex-col gap-[11px]">
              {footerTraffic.map((item) => (
                <li key={item}>
                  <Link
                    href="#traffic"
                    className="text-[0.865rem] text-[var(--t2)] transition-colors duration-200 hover:text-[var(--gold-lt)]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-5 font-head text-[0.78rem] font-bold tracking-[0.08em] text-[var(--t1)] uppercase">
              {footerContent.columns.company}
            </h4>
            <ul className="flex flex-col gap-[11px]">
              {footerCompany.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[0.865rem] text-[var(--t2)] transition-colors duration-200 hover:text-[var(--gold-lt)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--b0)] pt-7 max-md:flex-col max-md:items-start">
          <p className="text-[0.8rem] text-[var(--t3)]">
            {footerContent.copyright}{" "}
            <span className="text-[var(--t3)]">{siteConfig.domain}</span>
          </p>
          <nav className="flex gap-[22px]" aria-label="Legal">
            {footerContent.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[0.8rem] text-[var(--t3)] transition-colors duration-200 hover:text-[var(--t2)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
