import { programmes } from "@/lib/content";
import styles from "./Pricing.module.css";

const Tick = ({ lit }: { lit: boolean }) => (
  <svg className={styles.tick} width="20" height="20" viewBox="0 0 20 20" aria-hidden>
    {lit ? <circle cx="10" cy="10" r="10" fill="#f5f5f3" /> : <circle cx="10" cy="10" r="9.25" fill="none" stroke="#6b6a66" strokeWidth="1.5" />}
    <path d="m6 10.2 2.6 2.6L14 7.4" fill="none" stroke={lit ? "#0a0a0b" : "#f5f5f3"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Pricing() {
  return (
    <section className={styles.section} id="programmes" aria-labelledby="programmes-title">
      <i className={styles.glow} aria-hidden data-reveal="fade" />
      <h2 id="programmes-title" data-reveal>{programmes.title}</h2>
      <p className={`sub ${styles.lede}`} data-reveal data-reveal-delay="1">{programmes.line}</p>
      <div className={styles.row}>
        {programmes.plans.map((p, i) => (
          <article key={p.name} className={`${styles.card} ${p.lit ? styles.lit : ""}`} data-reveal data-reveal-delay={String(i + 1)}>
            <div className={styles.top}>
              <p className={styles.label}>{p.label}</p>
              {"badge" in p && p.badge && <span className={styles.badge}>{p.badge}</span>}
            </div>
            <h3>{p.name}</h3>
            <p className={styles.price}>{programmes.price}</p>
            <a className={styles.button} href={p.apply}>{p.button}</a>
            <ul>
              {p.items.map((it) => (
                <li key={it}><Tick lit={p.lit} /><span>{it}</span></li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className={styles.note} data-reveal>{programmes.note}</p>
    </section>
  );
}
