"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { applyOptions, applyPage, INSTAGRAM_URL } from "@/lib/content";
import styles from "./ApplyForm.module.css";

// Netlify Forms: public/__forms.html declares the "application" form so Netlify
// detects it at deploy; submissions are posted there as urlencoded data.
type Status = "idle" | "sending" | "sent" | "error";

const Select = ({ name, label, options, value }: { name: string; label: string; options: string[]; value?: string }) => (
  <label className={styles.field}>
    <span>{label}</span>
    <select name={name} required defaultValue={value ?? ""} key={value}>
      <option value="" disabled>Select…</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  </label>
);

export default function ApplyForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [programme, setProgramme] = useState<string>();
  const [preview, setPreview] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  // "Apply for monthly" / "Apply for 3 months" / "Apply for 6 months" on the home page pre-select the programme
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("programme");
    if (p === "monthly") setProgramme(applyOptions.programme[0]);
    if (p === "3") setProgramme(applyOptions.programme[1]);
    if (p === "6") setProgramme(applyOptions.programme[2]);
  }, []);

  useEffect(() => { if (status === "sent") doneRef.current?.focus(); }, [status]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const body = new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString();
    try {
      const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      // Netlify Forms only exist once deployed; on a local preview, show the thank-you state anyway.
      if (["localhost", "127.0.0.1"].includes(window.location.hostname) || window.location.hostname.startsWith("192.168.")) {
        setPreview(true); setStatus("sent");
      } else setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.done} ref={doneRef} tabIndex={-1} role="status">
        <h2>Application received.</h2>
        <p className="sub">Thank you. Shyam reads every application himself and will reply personally within 48 hours.</p>
        {preview && <p className={styles.note}>Local preview: nothing was sent. The form goes live on Netlify.</p>}
        <div className={styles.row}>
          <Link className="btn" href="/">Back to home</Link>
          <a className="textlink" href={INSTAGRAM_URL}>Follow @pharm.fitness</a>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.form} name="application" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}>
      <input type="hidden" name="form-name" value="application" />
      <p hidden><label>Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>

      <h2 className={styles.title}>Application</h2>

      <div className={styles.two}>
        <label className={styles.field}><span>Name</span><input type="text" name="name" required autoComplete="name" placeholder="Your full name" /></label>
        <label className={styles.field}><span>Email</span><input type="email" name="email" required autoComplete="email" placeholder="you@example.com" /></label>
      </div>
      <div className={styles.two}>
        <label className={styles.field}><span>Phone <em>(optional)</em></span><input type="tel" name="phone" autoComplete="tel" placeholder="+44 …" /></label>
        <label className={styles.field}><span>What do you do for a living?</span><input type="text" name="occupation" placeholder="Your role or industry" /></label>
      </div>
      <Select name="primary-goal" label="Primary goal" options={applyOptions.goal} />
      <label className={styles.field}>
        <span>What is holding you back from achieving your goal?</span>
        <textarea name="holding-back" rows={3} placeholder="Time, knowledge, motivation, past attempts: anything specific." />
      </label>
      <Select name="training-experience" label="Training experience" options={applyOptions.experience} />
      <div className={styles.two}>
        <Select name="programme" label="Programme of interest" options={applyOptions.programme} value={programme} />
        <Select name="start-timeline" label="When are you looking to start?" options={applyOptions.start} />
      </div>
      <label className={styles.field}>
        <span>Anything else we should know? <em>(optional)</em></span>
        <textarea name="notes" rows={5} placeholder="Injuries, schedule constraints, what’s worked or not worked before, anything else." />
      </label>

      <div className={styles.submit}>
        <button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit application"}</button>
        <p>{applyPage.consent}</p>
      </div>
      {status === "error" && (
        <p className={styles.error} role="alert">
          Something went wrong sending your application. Please try again, or email <a href="mailto:shyam@pharmfitness.co.uk">shyam@pharmfitness.co.uk</a>.
        </p>
      )}
    </form>
  );
}
