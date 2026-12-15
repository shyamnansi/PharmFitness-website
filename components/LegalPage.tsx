import legal from "@/lib/legal.json";
import styles from "./LegalPage.module.css";

type Block = { t: "p" | "sub" | "list" | "address" | "defs"; v: string | string[] | string[][] };
type Doc = { title: string; lede: string; effective: string[]; intro: string; sections: { h: string; blocks: Block[] }[] };

// Privacy Policy and Terms, carried over word for word from the old site (lib/legal.json).
export default function LegalPage({ doc }: { doc: keyof typeof legal }) {
  const d = legal[doc] as Doc;
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <h1>{d.title}</h1>
        <p className={styles.lede}>{d.lede}</p>
        <p className={styles.meta}>{d.effective.join(" · ")}</p>
      </header>
      <div className={styles.body}>
        <p className={styles.intro}>{d.intro}</p>
        {d.sections.map((s, i) => (
          <section key={s.h} className={styles.section}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2>{s.h}</h2>
              {s.blocks.map((b, k) => {
                if (b.t === "p") return <p key={k}>{b.v as string}</p>;
                if (b.t === "sub") return <p key={k} className={styles.sub}>{b.v as string}</p>;
                if (b.t === "list") return <ul key={k}>{(b.v as string[]).map((x) => <li key={x}>{x}</li>)}</ul>;
                if (b.t === "defs") return (
                  <dl key={k} className={styles.defs}>
                    {(b.v as string[][]).map(([k2, v]) => <div key={k2}><dt>{k2}</dt><dd>{v}</dd></div>)}
                  </dl>
                );
                return (
                  <address key={k} className={styles.address}>
                    {(b.v as string[]).map((l) => l.startsWith("Email: ")
                      ? <span key={l}>Email: <a href={`mailto:${l.slice(7)}`}>{l.slice(7)}</a></span>
                      : <span key={l}>{l}</span>)}
                  </address>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
