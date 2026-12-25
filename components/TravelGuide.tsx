"use client";
// "Travel Guide": the site's AI assistant. The full page (/travel-guide) and the floating
// button share one conversation, kept in sessionStorage for the browser session.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const KEY = "vc-travel-guide";
const EMPTY: Msg[] = [];
let cache: Msg[] | null = null;
const listeners = new Set<() => void>();

function read(): Msg[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v : [];
  } catch { cache = []; }
  return cache!;
}
function write(next: Msg[]) {
  cache = next.slice(-30);
  try { sessionStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* storage blocked */ }
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

let busy = false;
const busyListeners = new Set<() => void>();
const setBusy = (b: boolean) => { busy = b; busyListeners.forEach((l) => l()); };

async function send(text: string) {
  const q = text.trim().slice(0, 1500);
  if (!q || busy) return;
  const next: Msg[] = [...read(), { role: "user", content: q }];
  write(next);
  setBusy(true);
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next.filter((m) => !m.error).slice(-12).map(({ role, content }) => ({ role, content })) }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.reply) throw new Error(data.error || "failed");
    write([...read(), { role: "assistant", content: data.reply }]);
  } catch (e) {
    const msg = e instanceof Error && /Too many/.test(e.message) ? e.message : "Sorry, I couldn't reach the Travel Guide just now. Please try again, or message our visa desk on WhatsApp.";
    write([...read(), { role: "assistant", content: msg, error: true }]);
  } finally {
    setBusy(false);
  }
}

function useChat() {
  const messages = useSyncExternalStore(subscribe, read, () => EMPTY);
  const loading = useSyncExternalStore((l) => { busyListeners.add(l); return () => { busyListeners.delete(l); }; }, () => busy, () => false);
  return { messages, loading, send, reset: () => write([]) };
}

/** Minimal, safe markdown: **bold**, [text](/path) links to this site, and "- " bullets. No HTML is ever injected. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<b key={`${key}b${i++}`}>{m[1]}</b>);
    else {
      const href = m[3].replace(/^https:\/\/www\.visaconsultancy\.pk/, "");
      out.push(href.startsWith("/") && !href.startsWith("//") ? <Link key={`${key}l${i++}`} href={href}>{m[2]}</Link> : m[2]);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
function Rich({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => { if (list.length) { blocks.push(<ul key={`u${k}`}>{list.map((l, j) => <li key={j}>{inline(l, `u${k}-${j}`)}</li>)}</ul>); list = []; } };
  text.split("\n").forEach((line, k) => {
    const b = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/);
    if (b) { list.push(b[1]); return; }
    flush(k);
    if (line.trim()) blocks.push(<p key={k}>{inline(line.replace(/^#+\s*/, ""), `p${k}`)}</p>);
  });
  flush(-1);
  return <>{blocks.map((b, i) => <Fragment key={i}>{b}</Fragment>)}</>;
}

const STARTERS = [
  "Thailand visa price and documents?",
  "Why was my UK visa refused under V 4.2?",
  "Which Schengen country is easiest for Pakistanis?",
  "USA visa: what does 214(b) mean?",
  "Malaysia visa کے لیے کون سے کاغذات چاہئیں؟",
];

export function TravelGuideChat({ full = false }: { full?: boolean }) {
  const { messages, loading, send, reset } = useChat();
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, [messages.length, loading]);

  const submit = (e?: React.FormEvent) => { e?.preventDefault(); if (!text.trim()) return; send(text); setText(""); };

  return (
    <div className={`tg-chat${full ? " tg-full" : ""}`}>
      <div className="tg-log" aria-live="polite">
        {messages.length === 0 && (
          <div className="tg-hello">
            <p><b>Assalam-o-Alaikum! I&apos;m your Travel Guide.</b> Ask me about visa prices, documents, processing times or why a visa was refused. I answer from this website&apos;s own information, in English, Urdu or Roman Urdu.</p>
            <div className="tg-starters">
              {STARTERS.map((s) => <button key={s} type="button" className="tg-chip" onClick={() => send(s)} dir="auto">{s}</button>)}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`tg-msg ${m.role === "user" ? "tg-user" : "tg-bot"}${m.error ? " tg-err" : ""}`} dir="auto">
            {m.role === "user" ? m.content : <Rich text={m.content} />}
          </div>
        ))}
        {loading && <div className="tg-msg tg-bot tg-typing" aria-label="Travel Guide is typing"><span /><span /><span /></div>}
        <div ref={end} />
      </div>
      <form className="tg-form" onSubmit={submit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
          placeholder="Ask about any visa…"
          rows={1}
          maxLength={1500}
          dir="auto"
          aria-label="Your question"
        />
        <button type="submit" className="btn btn-primary" disabled={loading || !text.trim()}>Send</button>
      </form>
      <p className="tg-foot small muted">
        AI answers from our published information; official rules can change. Confirm before you pay or book.
        {messages.length > 0 && <> · <button type="button" className="tg-link" onClick={reset}>New chat</button></>}
      </p>
    </div>
  );
}

/** Floating "Travel Guide" button, next to the WhatsApp button. Hidden on the full page. */
export function TravelGuideFab() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  if (path === "/travel-guide") return null;
  return (
    <>
      {open && (
        <div className="tg-panel glass" role="dialog" aria-label="Travel Guide chat">
          <div className="tg-head">
            <b>Travel Guide</b>
            <span className="small muted">AI visa assistant</span>
            <Link href="/travel-guide" className="tg-link small" onClick={() => setOpen(false)}>Full page</Link>
            <button type="button" className="tg-x" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
          </div>
          <TravelGuideChat />
        </div>
      )}
      <button type="button" className="tg-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close Travel Guide" : "Open Travel Guide, AI visa assistant"}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 21l3.7-1.9c1.3.4 2.7.6 4.1.6 5.5 0 10-3.9 10-8.7S17.5 3 12 3Zm-4 10a1.3 1.3 0 1 1 0-2.6A1.3 1.3 0 0 1 8 13Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg>
        <span>Travel Guide</span>
      </button>
    </>
  );
}
