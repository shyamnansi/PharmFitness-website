"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades [data-reveal] elements up into place as they enter the viewport.
// Elements stay visible without JavaScript; the hidden start state only applies
// once this has run (html.reveal-ready). The shown state is a data attribute, not a
// class, because React rewrites className on re-render (Journey steps change class as you scroll). data-reveal-delay="1" etc. staggers them.
export default function RevealObserver() {
  const path = usePathname(); // re-scan on each page
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vh = window.innerHeight;
    els.forEach((el) => { if (el.getBoundingClientRect().top < vh * 0.9) el.dataset.in = ""; });
    document.documentElement.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ""; io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    els.forEach((el) => { if (!("in" in el.dataset)) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  return null;
}
