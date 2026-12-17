"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * Fades .reveal elements in as they scroll into view. Only elements that start
 * below the fold are hidden, and only once JS runs, so the static HTML never
 * ships invisible content.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const fold = window.innerHeight * 0.92;
    const pending = els.filter((el) => el.getBoundingClientRect().top > fold);
    pending.forEach((el) => el.classList.add("reveal-pending"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.remove("reveal-pending");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    pending.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      pending.forEach((el) => el.classList.remove("reveal-pending"));
    };
  }, [pathname]);

  return null;
}
