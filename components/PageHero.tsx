import Image from "next/image";
import styles from "./PageHero.module.css";

type Props = {
  title: string;
  line: string;
  image: string;
  alt: string;
  /** object-position on desktop and on phones */
  position?: string;
  mobilePosition?: string;
  short?: boolean;
  /** optional different photo for phones (e.g. a portrait crop) */
  mobileImage?: string;
};

// Inner-page hero: full-bleed photo, scrim, title bottom-left. Same type as the home hero, smaller.
export default function PageHero({ title, line, image, alt, position = "50% 50%", mobilePosition, short, mobileImage }: Props) {
  return (
    <section className={`${styles.hero} ${short ? styles.short : ""}`} style={{ ["--pos" as string]: position, ["--pos-m" as string]: mobilePosition ?? position }}>
      <Image className={`${styles.img} ${mobileImage ? styles.desktopOnly : ""}`} src={image} alt={alt} fill priority sizes="100vw" />
      {mobileImage && <Image className={`${styles.img} ${styles.mobileOnly}`} src={mobileImage} alt={alt} fill priority sizes="100vw" />}
      <div className={styles.scrim} />
      <div className={styles.body}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.line}>{line}</p>
      </div>
    </section>
  );
}
