import styles from "./Faq.module.css";

// Native <details> accordion: works without JavaScript and with the keyboard. First one open.
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className={styles.list}>
      {items.map((f, i) => (
        <details key={f.q} className={styles.item} open={i === 0} name="faq">
          <summary>
            <span>{f.q}</span>
            <i aria-hidden />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
