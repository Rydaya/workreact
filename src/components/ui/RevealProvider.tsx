"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

function observeRevealElements() {
  const elements = document.querySelectorAll("[data-a]:not(.vis)");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("vis");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
  );

  elements.forEach((el) => observer.observe(el));

  return observer;
}

export function RevealProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const observer = observeRevealElements();
    return () => observer.disconnect();
  }, [pathname]);

  return <>{children}</>;
}
