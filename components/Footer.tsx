import Logo from "./Logo";
import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/content";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.foot}>
      <Logo />
      <span>© 2026 Pharm Fitness</span>
      <nav aria-label="Footer">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href={INSTAGRAM_URL}>Instagram</a>
      </nav>
    </footer>
  );
}
