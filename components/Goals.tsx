"use client";

import Image from "next/image";
import { goals } from "@/lib/content";
import { knots, useCarousel, wrapDist } from "@/lib/useCarousel";
import styles from "./Goals.module.css";

// Cover-flow: the centre card is full size, neighbours shrink and fade.
// Distances are in items; --u in the CSS is the pixel gap to the first neighbour.
const X: [number, number][] = [[0, 0], [1, 1], [2, 480 / 270], [3, 2.4]];
const SCALE: [number, number][] = [[0, 1], [1, 230 / 300], [2, 180 / 300], [3, 0.5]];
const OPACITY: [number, number][] = [[0, 1], [1, 0.55], [2, 0.22], [2.5, 0]];

export default function Goals() {
  const n = goals.length;
  const { trackRef, pos, active, goTo, step } = useCarousel({ count: n, start: 2, autoplay: 3200 });

  return (
    <section className={styles.section} aria-labelledby="goals-title">
      <h2 id="goals-title">Whatever your goal</h2>
      <p className={`sub ${styles.lede}`}>Our plan will get you there.</p>
      <div
        className={styles.flow}
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Goals. Drag, swipe or use the arrow keys."
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
        }}
      >
        {goals.map((g, i) => {
          const d = wrapDist(i, pos, n);
          const a = Math.abs(d);
          return (
            <button
              key={g.slug}
              className={styles.card}
              style={{
                transform: `translate(calc(-50% + var(--u) * ${Math.sign(d) * knots(X, a)}), -50%) scale(${knots(SCALE, a)})`,
                opacity: knots(OPACITY, a),
                zIndex: 10 - Math.round(a * 2),
                visibility: a > 2.5 ? "hidden" : undefined,
              }}
              onClick={() => goTo(i)}
              aria-pressed={i === active}
              aria-label={g.title}
              tabIndex={i === active ? 0 : -1}
            >
              <Image src={`/images/goals/${g.slug}.jpg`} alt="" fill sizes="300px" draggable={false} />
              <i />
              <b>{g.title}</b>
            </button>
          );
        })}
      </div>
      <p className={styles.line} key={active} aria-live="polite">{goals[active].line}</p>
    </section>
  );
}
