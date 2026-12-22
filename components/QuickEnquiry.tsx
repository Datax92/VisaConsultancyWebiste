"use client";
// Smallest possible enquiry: name + destination (+ optional month). Opens WhatsApp with a ready message,
// so the client never types a phone number or email and nothing is stored on a server.
import { useState } from "react";

export function QuickEnquiry({ whatsapp, europe, other, compact = false }: { whatsapp: string; europe: string[]; other: string[]; compact?: boolean }) {
  const [name, setName] = useState("");
  const [dest, setDest] = useState(europe[0] ?? "");
  const [month, setMonth] = useState("");
  const [tried, setTried] = useState(false);
  const ok = name.trim().length > 1 && dest;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!ok) return;
    const msg = `Hi, I'm ${name.trim()}. I'd like help with a ${dest} visa${month ? `, travelling around ${month}` : ""}.`;
    window.open(`${whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <form className={`qe${compact ? " qe-compact" : ""}`} onSubmit={send} noValidate>
      <label className="qe-f">
        <span>Your name</span>
        <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ali Khan" autoComplete="name" maxLength={60} aria-invalid={tried && name.trim().length < 2} />
      </label>
      <label className="qe-f">
        <span>Where to?</span>
        <select className="field" value={dest} onChange={(e) => setDest(e.target.value)}>
          <optgroup label="Schengen & Europe">{europe.map((n) => <option key={n}>{n}</option>)}</optgroup>
          <optgroup label="Other destinations">{other.map((n) => <option key={n}>{n}</option>)}</optgroup>
        </select>
      </label>
      <label className="qe-f">
        <span>Travel month <em>(optional)</em></span>
        <input className="field" value={month} onChange={(e) => setMonth(e.target.value)} placeholder="e.g. June" maxLength={30} />
      </label>
      <button type="submit" className="cta-main qe-btn">
        <span>Message a consultant</span>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {tried && !ok && <p className="qe-err" role="alert">Please add your name so we know who we're replying to.</p>}
      <p className="qe-note">Opens WhatsApp with your message ready to send. No sign-up, no documents needed yet.</p>
    </form>
  );
}
