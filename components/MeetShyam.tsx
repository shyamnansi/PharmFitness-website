"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { meetShyam } from "@/lib/content";
import styles from "./MeetShyam.module.css";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
// Must match the media query that pins the section in MeetShyam.module.css.
const SCENE = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/*
 * Desktop scroll scene: the photo fades up in the middle of the screen, then, while
 * the section is pinned, slides across to the right as the text comes out from
 * behind it to the left, finishing in the normal two-column layout.
 */
export default function MeetShyam() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current!, photo = photoRef.current!, text = textRef.current!;
    const mq = window.matchMedia(SCENE);
    let raf = 0;

    const reset = () => {
      photo.style.transform = photo.style.opacity = text.style.transform = text.style.opacity = "";
    };
    const update = () => {
      raf = 0;
      if (!mq.matches) { reset(); return; }
      const vh = window.innerHeight;
      const r = section.getBoundingClientRect();
      const pin = section.offsetHeight - vh; // scroll distance while pinned
      const a = clamp((vh - r.top) / vh); // 0 as the section enters, 1 when it reaches the top
      const b = ease(clamp(-r.top / (pin * 0.8))); // across, holding the final layout at the end
      // distance from the photo's resting place to the centre of the screen (offsets ignore transforms)
      const toCentre = window.innerWidth / 2 - (photo.offsetLeft + photo.offsetWidth / 2);
      const up = (1 - ease(clamp((a - 0.1) / 0.8))) * 160;
      photo.style.opacity = String(clamp((a - 0.1) / 0.6));
      photo.style.transform = `translate3d(${toCentre * (1 - b)}px, ${up}px, 0)`;
      // the text starts tucked behind the photo and slides out to the left
      const behind = Math.min(text.offsetWidth * 0.75, Math.abs(toCentre) + 60);
      text.style.transform = `translate3d(${behind * (1 - b)}px, 0, 0)`;
      text.style.opacity = String(clamp(b * 1.8));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
      cancelAnimationFrame(raf);
      reset();
    };
  }, []);

  return (
    <section className={styles.section} id="shyam" aria-labelledby="shyam-title" ref={sectionRef}>
      <div className={styles.stage}>
        <div className={styles.text} ref={textRef}>
          <h2 id="shyam-title">{meetShyam.title}</h2>
          <p className={styles.role}>{meetShyam.role}</p>
          {meetShyam.paragraphs.map((p) => (
            <p key={p} className={`sub ${styles.p}`}>{p}</p>
          ))}
          <ul className={styles.creds}>
            {meetShyam.credentials.map((c) => (
              <li key={c.role}>{c.role}<span>{c.value}</span></li>
            ))}
          </ul>
          <Link className={`textlink ${styles.more}`} href="/about">More about Shyam</Link>
        </div>
        <div className={styles.photo} ref={photoRef}>
          <Image src="/images/meet-shyam.jpg" alt="Shyam laughing during a coaching session" fill sizes="(max-width: 720px) 100vw, 55vw" />
        </div>
      </div>
    </section>
  );
}
