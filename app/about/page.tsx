import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Close from "@/components/Close";
import Faq from "@/components/Faq";
import { aboutPage as a, faqs } from "@/lib/content";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Shyam",
  description: "Shyam Nansi: registered pharmacist (MPharm, GPhC), certified nutritionist and personal trainer with 19 years of training. One-to-one coaching for professionals.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Shyam · Pharm Fitness", url: "/about", images: [{ url: "/images/about-hero.jpg", width: 2108, height: 1030 }] },
};

// FAQ structured data for search results
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function AboutPage() {
  return (
    <main>
      <PageHero title={a.title} line={a.line} image="/images/about-hero.jpg" alt="Shyam seated with arms folded" position="70% 40%" mobileImage="/images/about-portrait.jpg" mobilePosition="50% 30%" />

      {/* Who it's for: statement left, portrait right */}
      <section className={styles.who}>
        <div className={styles.whoText}>
          <h2 data-reveal>{a.forWho.title}</h2>
          {a.forWho.text.map((t, i) => <p key={i} className="sub" data-reveal data-reveal-delay="1">{t}</p>)}
        </div>
        <div className={styles.portrait} data-reveal data-reveal-delay="1">
          <Image src="/images/about-portrait.jpg" alt="Shyam smiling in the gym" fill sizes="(max-width: 900px) 100vw, 40vw" />
        </div>
      </section>

      {/* Approach: wide photo, then the two-part method */}
      <section className={styles.approach}>
        <div className={styles.wide} data-reveal>
          <Image src="/images/about-pullup.jpg" alt="Shyam doing pull-ups under blue light" fill sizes="100vw" />
        </div>
        <div className={styles.approachText}>
          <h2 data-reveal>{a.approach.title}</h2>
          <div>
            {a.approach.text.map((t, i) => <p key={i} data-reveal data-reveal-delay={String(i + 1)}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className={styles.creds} aria-labelledby="creds-title">
        <h2 id="creds-title" data-reveal>Credentials</h2>
        <ul data-reveal>
          {a.credentials.map((c) => (
            <li key={c.role}><span>{c.role}</span><span>{c.value}</span></li>
          ))}
        </ul>
      </section>

      <section className={styles.faq} id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" data-reveal>Questions</h2>
        <Faq items={faqs} />
      </section>

      <Close title={a.close.title} line={a.close.line} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </main>
  );
}
