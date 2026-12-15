"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { APPLY_URL, nav } from "@/lib/content";
import styles from "./Header.module.css";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
    <header className={`${styles.header} ${solid ? styles.solid : ""} ${open ? styles.open : ""}`}>
      <Link href="/" aria-label="Pharm Fitness, home" onClick={() => setOpen(false)}>
        <Logo />
      </Link>
      <nav aria-label="Main" className={styles.nav}>
        <ul>
          {nav.map((n) => (
            <li key={n.href}><Link href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link></li>
          ))}
        </ul>
      </nav>
      <Link className={styles.apply} href={APPLY_URL} aria-current={path === APPLY_URL ? "page" : undefined}>Apply</Link>
      <button className={styles.menu} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          {open ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M2 7h18M2 15h18" />}
        </svg>
      </button>
    </header>
      {/* Outside the header: the header's backdrop blur would otherwise trap this
          fixed panel inside its 64px box and leave the page showing through. */}
      {open && (
        <div id="mobile-menu" className={styles.panel}>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setOpen(false)}>{n.label}</Link></li>
            ))}
          </ul>
          <Link className="btn" href={APPLY_URL} onClick={() => setOpen(false)}>Apply for coaching</Link>
        </div>
      )}
    </>
  );
}
