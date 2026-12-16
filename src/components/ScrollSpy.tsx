"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// One scroll listener for the whole page:
// - sets data-scrolled on the header once the page moves (shows its border)
// - marks the header link of the section in view with aria-current
// - sets --p (0..1) on each section's margin rule as you read through it
export function ScrollSpy() {
  // Re-run on every page change: each page has its own sections (or none).
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-header]");
    const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
    const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]")];
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      header?.toggleAttribute("data-scrolled", y > 8);

      const line = window.innerHeight * 0.35; // reading line, a third down the screen
      let activeNav: string | null = null;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
        const bar = s.querySelector<HTMLElement>(`[data-progress="${s.dataset.section}"]`);
        bar?.style.setProperty("--p", p.toFixed(3));
        if (r.top <= line && r.bottom > line) activeNav = s.dataset.nav ?? null;
      }
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 2 && sections.length) {
        activeNav = sections[sections.length - 1].dataset.nav ?? activeNav;
      }
      for (const a of links) {
        if (a.dataset.navLink === activeNav) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      }
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
