"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { headerCta, navigationItems } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

const homeNavLinks = navigationItems.map((link) =>
  link.href.startsWith("#") ? { ...link, href: `/${link.href}` } : link,
);

export function Header() {
  const pathname = usePathname();
  const isContact = pathname === "/contact";
  const links = isContact ? homeNavLinks : navigationItems;
  const cta = isContact ? headerCta.contact : headerCta.home;

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 55);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        id="navbar"
        className={cn(
          "fixed inset-x-0 top-0 z-[900] border-b border-transparent py-[22px]",
          scrolled &&
            "border-[var(--b0)] bg-[rgba(5,7,14,0.88)] py-3.5 backdrop-blur-[22px] [-webkit-backdrop-filter:blur(22px)]",
        )}
        style={{
          transition:
            "background var(--tm), padding var(--tm), border-color var(--tm), backdrop-filter var(--tm)",
        }}
      >
        <div className="container">
          <div className="flex items-center justify-between">
            <Logo />

            <ul className="hidden items-center gap-[30px] md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.85rem] font-medium tracking-[0.01em] text-[var(--t2)] transition-colors duration-200 hover:text-[var(--t1)]"
                    style={
                      isContact && link.href === "/contact"
                        ? { color: "var(--gold-lt)" }
                        : undefined
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2.5">
              <div className="hidden md:flex">
                <ButtonLink href={cta.ghost.href} variant="ghost">
                  {cta.ghost.label}
                </ButtonLink>
              </div>
              <div className="hidden md:flex">
                <ButtonLink href={cta.primary.href}>{cta.primary.label}</ButtonLink>
              </div>
              <button
                type="button"
                className="flex flex-col gap-[5px] p-1.5 md:hidden"
                id="ham"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <span className="block h-0.5 w-[22px] rounded-sm bg-[var(--t1)]" />
                <span className="block h-0.5 w-[22px] rounded-sm bg-[var(--t1)]" />
                <span className="block h-0.5 w-[22px] rounded-sm bg-[var(--t1)]" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        id="mobMenu"
        className={cn(
          "fixed inset-0 z-[850] flex-col items-center justify-center gap-[26px] bg-[var(--bg-0)]",
          menuOpen ? "flex" : "hidden",
        )}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="absolute top-[22px] right-[22px] cursor-pointer border-none bg-transparent text-[1.4rem] text-[var(--t2)] transition-colors duration-200 hover:text-[var(--t1)]"
          id="mobClose"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          ✕
        </button>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-head text-[1.6rem] font-bold text-[var(--t1)] transition-colors duration-200 hover:text-[var(--gold)]"
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        ))}
        <ButtonLink href={cta.primary.href} showArrow className="mt-3.5" onClick={closeMenu}>
          {cta.primary.label}
        </ButtonLink>
      </div>
    </>
  );
}
