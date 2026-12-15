import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Close from "@/components/Close";
import { testimonials, testimonialsPage, transformations } from "@/lib/content";
import styles from "./testimonials.module.css";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Before-and-after results and the words of Pharm Fitness clients coached one-to-one by Shyam Nansi.",
  alternates: { canonical: "/testimonials" },
  openGraph: { title: "Testimonials · Pharm Fitness", url: "/testimonials", images: [{ url: "/images/testimonials-hero.jpg", width: 2048, height: 1152 }] },
};

export default function TestimonialsPage() {
  return (
    <main>
      <PageHero title={testimonialsPage.title} line={testimonialsPage.line} image="/images/testimonials-hero.jpg" alt="Shyam doing pull-ups under blue gym lights" position="50% 30%" mobilePosition="50% 30%" />

      <section className={styles.section} aria-labelledby="t-transform">
        <div className={styles.head} data-reveal>
          <h2 id="t-transform">Transformations</h2>
          <p className="sub">Five programmes, before and after.</p>
        </div>
        <ul className={styles.grid}>
          {transformations.map((t, i) => (
            <li key={t.slug} className={styles.item} data-reveal data-reveal-delay={String(i % 2)}>
              <div className={styles.pair}>
                <figure>
                  <Image src={`/images/results/${t.slug}-before.jpg`} alt={`${t.name} before`} fill sizes="(max-width: 720px) 50vw, 25vw" />
                  <figcaption>Before</figcaption>
                </figure>
                <figure>
                  <Image src={`/images/results/${t.slug}-after.jpg`} alt={`${t.name} after ${t.length ?? `${t.weeks} weeks`}`} fill sizes="(max-width: 720px) 50vw, 25vw" />
                  <figcaption>{t.length ?? `${t.weeks} weeks`}</figcaption>
                </figure>
              </div>
              <p className={styles.who}>{t.name} <span>· {t.goal}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="t-words">
        <div className={styles.head} data-reveal>
          <h2 id="t-words">In their words</h2>
          <p className="sub">Eight clients, unedited.</p>
        </div>
        <ul className={styles.quotes}>
          {testimonials.map((t) => (
            <li key={t.name} className={styles.quote} data-reveal>
              <div className={styles.name}>
                <p>{t.name}</p>
                <span>{t.tag}</span>
              </div>
              <blockquote>
                {t.quote.map((q) => <p key={q.slice(0, 24)}>{q}</p>)}
              </blockquote>
            </li>
          ))}
        </ul>
      </section>

      <Close />
    </main>
  );
}
