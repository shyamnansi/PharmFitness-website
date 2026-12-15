"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { results } from "@/lib/content";
import styles from "./Results.module.css";

const Arrow = ({ dir }: { dir: "prev" | "next" }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d={dir === "prev" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
  </svg>
);

export default function Results() {
  const n = results.length;
  const [i, setI] = useState(1); // starts on Sagaar, then Sue, Shyam, Paige
  const r = results[i];
  const sectionRef = useRef<HTMLElement>(null);
  const touched = useRef(false); // any manual change stops the autoplay for good
  const step = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  const go = (d: number) => { touched.current = true; step(d); };
  const pick = (k: number) => { touched.current = true; setI(k); };

  useEffect(() => {
    const el = sectionRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false, hover = false;

    // autoplay every 3s while the photos are on screen and not hovered
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(el);
    const timer = setInterval(() => {
      if (!reduce && visible && !hover && !touched.current && document.visibilityState === "visible") step(1);
    }, 3000);
    const enter = () => { hover = true; }, leave = () => { hover = false; };

    // horizontal wheel / trackpad: one client per gesture
    let acc = 0, locked = false, unlock: ReturnType<typeof setTimeout> | undefined;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (locked) { clearTimeout(unlock); unlock = setTimeout(() => { locked = false; }, 260); return; }
      acc += e.deltaMode === 1 ? e.deltaX * 40 : e.deltaX;
      if (Math.abs(acc) > 40) {
        touched.current = true; step(Math.sign(acc)); acc = 0; locked = true;
        unlock = setTimeout(() => { locked = false; }, 450);
      }
    };

    // swipe on touch screens
    let x0: number | null = null, y0 = 0;
    const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") { x0 = e.clientX; y0 = e.clientY; } };
    const up = (e: PointerEvent) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { touched.current = true; step(dx < 0 ? 1 : -1); }
    };

    const stage = el.querySelector<HTMLElement>("[data-stage]")!;
    el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave);
    stage.addEventListener("wheel", wheel, { passive: false });
    stage.addEventListener("pointerdown", down); window.addEventListener("pointerup", up);
    return () => {
      io.disconnect(); clearInterval(timer); clearTimeout(unlock);
      el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave);
      stage.removeEventListener("wheel", wheel); stage.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up);
    };
  }, [step]);

  return (
    <section className={styles.section} id="results" aria-labelledby="results-title" ref={sectionRef}>
      <h2 id="results-title">Real results</h2>
      <p className={`sub ${styles.lede}`}>Every plan is written for one person.</p>

      <div className={styles.stage} data-stage>
      {/* All four slides are stacked in one grid cell and cross-fade. */}
      {results.map((x, k) => (
      <div key={x.slug} className={`${styles.slide} ${k === i ? styles.active : ""}`} aria-hidden={k !== i}>
        <div className={styles.pair}>
          <figure>
            <Image src={`/images/results/${x.slug}-before.jpg`} alt={`${x.name} before coaching`} fill sizes="(max-width: 720px) 50vw, 360px" />
            <figcaption>Before</figcaption>
          </figure>
          <figure>
            <Image src={`/images/results/${x.slug}-after.jpg`} alt={`${x.name} after ${x.after}`} fill sizes="(max-width: 720px) 50vw, 360px" />
            <figcaption>{x.after}</figcaption>
          </figure>
        </div>
        <p className={styles.who}>{x.name} <span>· {x.detail}</span></p>
        {x.quote && <blockquote className={styles.quote}>“{x.quote}”</blockquote>}
      </div>
      ))}
      <p className="sr-only" aria-live="polite">{r.name}, {r.detail}</p>
      </div>

      <div className={styles.ctrl}>
        <button aria-label="Previous client" onClick={() => go(-1)}><Arrow dir="prev" /></button>
        <div className={styles.bars} role="tablist" aria-label="Client stories">
          {results.map((x, k) => (
            <button key={x.slug} role="tab" aria-selected={k === i} aria-label={x.name} className={k === i ? styles.on : ""} onClick={() => pick(k)}>
              <i />
            </button>
          ))}
        </div>
        <button aria-label="Next client" onClick={() => go(1)}><Arrow dir="next" /></button>
      </div>
      <Link className={`textlink ${styles.all}`} href="/testimonials">Read all client stories</Link>
    </section>
  );
}
