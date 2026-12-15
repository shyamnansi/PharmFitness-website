import Image from "next/image";
import { APPLY_URL, hero } from "@/lib/content";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <Image className={`${styles.img} ${styles.desktop}`} src="/images/hero.jpg" alt="Shyam training on a rope sled pull" fill priority sizes="100vw" />
      <Image className={`${styles.img} ${styles.mobile}`} src="/images/hero-mobile.jpg" alt="Shyam pulling a sled rope" fill priority sizes="100vw" />
      <div className={styles.scrim} />
      <div className={styles.body}>
        <h1 className={styles.title}>{hero.title}</h1>
        <p className={styles.line}>{hero.line}</p>
        <div className={styles.row}>
          <a className="btn" href={APPLY_URL}>Apply for coaching</a>
        </div>
      </div>
    </section>
  );
}
