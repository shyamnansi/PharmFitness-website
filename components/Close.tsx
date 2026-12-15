import Image from "next/image";
import Link from "next/link";
import { APPLY_URL, INSTAGRAM_URL, close } from "@/lib/content";
import styles from "./Close.module.css";

// Closing call to action on every page; the About page passes its own title and line.
export default function Close({ title = close.title, line }: { title?: string; line?: string }) {
  return (
    <section className={styles.close} aria-labelledby="close-title">
      <Image className={styles.img} src="/images/close.jpg" alt="Shyam under a studio light" fill sizes="100vw" />
      <div className={styles.top} />
      <div className={styles.bottom} />
      <div className={styles.body}>
        <p className={styles.eyebrow}>{close.eyebrow}</p>
        <h2 id="close-title">{title}</h2>
        {line && <p className={styles.line}>{line}</p>}
        <div className={styles.row}>
          <Link className="btn" href={APPLY_URL}>Apply for coaching</Link>
          <a className="textlink" href={INSTAGRAM_URL}>Or message READY on Instagram</a>
        </div>
        <p className={styles.note}>{close.note}</p>
      </div>
    </section>
  );
}
