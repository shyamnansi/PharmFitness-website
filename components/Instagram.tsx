"use client";

import Image from "next/image";
import { INSTAGRAM_URL, posts } from "@/lib/content";
import { knots, useCarousel, wrapDist } from "@/lib/useCarousel";
import styles from "./Instagram.module.css";

const OPACITY: [number, number][] = [[0, 0.32], [2.4, 0.32], [3.3, 0]];

type Post = (typeof posts)[number];

// Landscape and square posts are shown whole over a blurred copy of themselves.
function Shot({ p, sizes }: { p: Post; sizes: string }) {
  const src = `/images/instagram/${p.code}.jpg`;
  if (p.fit !== "contain") return <Image src={src} alt="" fill sizes={sizes} draggable={false} className={styles.cover} />;
  return (
    <>
      <Image src={src} alt="" fill sizes="120px" draggable={false} className={styles.blur} />
      <Image src={src} alt="" fill sizes={sizes} draggable={false} className={styles.contain} />
    </>
  );
}

export default function Instagram() {
  const n = posts.length;
  const { trackRef, pos, active, goTo, step } = useCarousel({ count: n, start: 3, autoplay: 2800 });
  const cur = posts[active];

  return (
    <section className={styles.section} aria-labelledby="ig-title">
      <h2 id="ig-title">Explore more on Instagram</h2>
      <div
        className={styles.rail}
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Latest Instagram posts. Drag, swipe or use the arrow keys."
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
        }}
      >
        {posts.map((p, i) => {
          const d = wrapDist(i, pos, n);
          const a = Math.abs(d);
          return (
            <button
              key={p.code}
              className={styles.post}
              style={{ transform: `translate(calc(-50% + var(--u) * ${d}), -50%) scale(.9)`, opacity: knots(OPACITY, a), visibility: a > 3.3 ? "hidden" : undefined }}
              onClick={() => goTo(i)}
              tabIndex={Math.round(a) === 1 ? 0 : -1}
              aria-label={`Show post from ${p.date}: ${p.text}`}
            >
              <Shot p={p} sizes="270px" />
              <i />
              <span className={styles.meta}><b>@pharm.fitness <span>{p.date}</span></b>{p.text}</span>
            </button>
          );
        })}
        <a className={styles.phone} href={`https://www.instagram.com/p/${cur.code}/`} target="_blank" rel="noopener" aria-label={`Open on Instagram: ${cur.text}`}>
          <span className={styles.notch} />
          <span className={styles.screen}>
            {posts.map((p, i) => (
              <span key={p.code} className={`${styles.layer} ${i === active ? styles.shown : ""}`}>
                <Shot p={p} sizes="300px" />
              </span>
            ))}
            <i />
            <span className={styles.cap} key={cur.code}><b>@pharm.fitness <span>{cur.date}</span></b>{cur.text}</span>
          </span>
        </a>
      </div>
      <a className={`btn ${styles.follow}`} href={INSTAGRAM_URL} target="_blank" rel="noopener">Follow @pharm.fitness</a>
    </section>
  );
}
