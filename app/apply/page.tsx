import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ApplyForm from "@/components/ApplyForm";
import { applyPage } from "@/lib/content";
import styles from "./apply.module.css";

export const metadata: Metadata = {
  title: "Apply for coaching",
  description: "Apply for one-to-one nutrition and training coaching with Shyam Nansi. Application only; a personal reply within 48 hours.",
  alternates: { canonical: "/apply" },
  openGraph: { title: "Apply for coaching · Pharm Fitness", url: "/apply", images: [{ url: "/images/close.jpg" }] },
};

export default function ApplyPage() {
  return (
    <main>
      <PageHero short title={applyPage.title} line={applyPage.line} image="/images/close.jpg" alt="Shyam seated under a studio light" position="50% 55%" mobilePosition="76% 50%" />
      <section className={styles.section}>
        <ApplyForm />
      </section>
    </main>
  );
}
