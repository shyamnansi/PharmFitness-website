"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { APPLY_URL, steps } from "@/lib/content";
import styles from "./Journey.module.css";

type Seg = { d: string; len: number };
type Geo = { segs: Seg[]; samples: { len: number; y: number }[]; total: number; stepY: number[]; dots: { x: number; y: number }[] };

// Builds the route that joins the steps: from each card's outer edge across to the
// next photo, a rounded corner, then down. On phones it is a straight line in the gutter.
function measure(list: HTMLElement, probe: SVGPathElement): Geo {
  // offsetTop/Left ignore transforms, so the fade-up reveal doesn't skew the route.
  const rel = (el: HTMLElement) => {
    const row = el.parentElement!;
    const l = row.offsetLeft + el.offsetLeft, t = row.offsetTop + el.offsetTop;
    return { l, r: l + el.offsetWidth, t, b: t + el.offsetHeight };
  };
  const rows = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
  const cards = rows.map((r) => rel(r.querySelector<HTMLElement>("[data-card]")!));
  const photos = rows.map((r) => rel(r.querySelector<HTMLElement>("[data-photo]")!));
  const phone = window.matchMedia("(max-width: 720px)").matches;
  const paths: string[] = [];
  let stepY: number[];
  let dots: Geo["dots"] = [];

  if (phone) {
    const x = 6;
    stepY = cards.map((c) => c.t + 40);
    paths.push(`M${x} ${photos[0].t + 20} L${x} ${stepY[stepY.length - 1]}`);
    dots = stepY.map((y) => ({ x, y }));
  } else {
    stepY = cards.map((c) => (c.t + c.b) / 2);
    const rr = 24;
    for (let i = 0; i < rows.length - 1; i++) {
      const c = cards[i], n = photos[i + 1];
      const right = !rows[i].hasAttribute("data-reverse");
      const y = stepY[i];
      const x0 = right ? c.r : c.l;
      const xt = (n.l + n.r) / 2 + (right ? 60 : -60);
      const sx = right ? 1 : -1;
      paths.push(`M${x0} ${y} L${xt - sx * rr} ${y} Q${xt} ${y} ${xt} ${y + rr} L${xt} ${n.t}`);
    }
  }

  // Sample every path so scroll position can be turned into a drawn length.
  const segs: Seg[] = [];
  const samples: Geo["samples"] = [];
  let total = 0;
  for (const d of paths) {
    probe.setAttribute("d", d);
    const len = probe.getTotalLength();
    for (let l = 0; l < len; l += 4) samples.push({ len: total + l, y: probe.getPointAtLength(l).y });
    samples.push({ len: total + len, y: probe.getPointAtLength(len).y });
    segs.push({ d, len });
    total += len;
  }
  return { segs, samples, total, stepY, dots };
}

export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const probeRef = useRef<SVGPathElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [drawn, setDrawn] = useState(0);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const list = listRef.current!, probe = probeRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let g: Geo | null = null;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!g) return;
      if (reduce) { setDrawn(g.total); setReached(steps.length - 1); return; }
      const target = window.innerHeight * 0.6 - list.getBoundingClientRect().top;
      let len = 0;
      for (const s of g.samples) { if (s.y <= target) len = s.len; else break; }
      setDrawn(len);
      let r = 0;
      g.stepY.forEach((y, i) => { if (target >= y) r = i; });
      setReached(r);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const remeasure = () => { g = measure(list, probe); setGeo(g); update(); };

    remeasure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(list);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className={styles.section} id="how" aria-labelledby="how-title">
      <h2 id="how-title" data-reveal>How we work together</h2>
      <p className={`sub ${styles.lede}`} data-reveal data-reveal-delay="1">From application to your weekly check-in.</p>

      <ol className={styles.list} ref={listRef}>
        <svg className={styles.svg} aria-hidden data-reveal="fade">
          <path ref={probeRef} fill="none" stroke="none" />
          {geo && (
            <>
              {geo.segs.map((sg, i) => {
                const before = geo.segs.slice(0, i).reduce((a, x) => a + x.len, 0);
                const on = Math.max(0, Math.min(sg.len, drawn - before));
                return (
                  <g key={i}>
                    <path d={sg.d} fill="none" stroke="var(--line)" strokeWidth="2" />
                    <path d={sg.d} fill="none" stroke="var(--white)" strokeWidth="2" strokeDasharray={`${on} ${sg.len + 10}`} />
                  </g>
                );
              })}
              {geo.dots.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={i <= reached ? 6 : 5} fill={i <= reached ? "var(--white)" : "var(--ink)"} stroke={i <= reached ? "var(--white)" : "var(--line)"} strokeWidth="2" />
              ))}
            </>
          )}
        </svg>
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-step
            data-reveal
            data-reverse={i % 2 ? "" : undefined}
            className={`${styles.step} ${i % 2 ? styles.r : ""} ${i === reached ? styles.now : ""} ${i > reached ? styles.dim : ""}`}
          >
            <div className={styles.photo} data-photo>
              <Image src={`/images/how/${s.image}.jpg`} alt="" fill sizes="(max-width: 720px) 90vw, 440px" />
            </div>
            <div className={styles.card} data-card>
              <span className={styles.when}>{s.when}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className={styles.cta} data-reveal>
        <a className="btn" href={APPLY_URL}>Apply for coaching</a>
        <span className={styles.note}>Short application, free 30-minute call</span>
      </div>
    </section>
  );
}
