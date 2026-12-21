"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";

/** Live "office open" dot — Islamabad time (UTC+5), Mon–Sat 10:00–19:00. */
export function OpenStatus() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => {
      const pk = new Date(Date.now() + (new Date().getTimezoneOffset() + 300) * 60000);
      const h = pk.getHours() + pk.getMinutes() / 60;
      setOpen(pk.getDay() !== 0 && h >= 10 && h < 19);
    };
    tick();
    const t = setInterval(tick, 60000);
    return () => clearInterval(t);
  }, []);
  return (
    <span className={`status ${open === false ? "off" : "on"}`}>
      <i aria-hidden />
      {open === null ? "Islamabad office" : open ? "Office open now" : "Office closed · WhatsApp us"}
    </span>
  );
}

/** Nav link that shows the active "pill" for the current section. */
export function NavLink({ href, children, match }: { href: string; children: React.ReactNode; match?: string }) {
  const path = usePathname() || "/";
  const active = href === "/" ? path === "/" : path.startsWith(match ?? href);
  return (
    <Link href={href} className={`nl${active ? " active" : ""}`} aria-current={active ? "page" : undefined}>
      {children}
    </Link>
  );
}

/** Marks a dropdown <summary> as active when the current URL is inside its section. */
export function SectionMark({ prefixes }: { prefixes: string[] }) {
  const path = usePathname() || "/";
  const on = prefixes.some((p) => path.startsWith(p));
  return on ? <span className="sec-dot" aria-hidden /> : null;
}

/** Closes open menus on navigation, outside click and Escape. */
export function MenuBehaviour() {
  const path = usePathname();
  useEffect(() => {
    document.querySelectorAll<HTMLDetailsElement>("header.site details[open]").forEach((d) => (d.open = false));
  }, [path]);
  useEffect(() => {
    const close = (e: Event) => {
      document.querySelectorAll<HTMLDetailsElement>("header.site details[open]").forEach((d) => {
        if (!d.contains(e.target as Node)) d.open = false;
      });
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close(e);
    const one = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "SUMMARY" && t.parentElement?.closest("header.site")) {
        document.querySelectorAll<HTMLDetailsElement>("header.site details[open]").forEach((d) => d !== t.parentElement && !d.contains(t) && (d.open = false));
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("click", one, true);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", close); document.removeEventListener("click", one, true); document.removeEventListener("keydown", esc); };
  }, []);
  return null;
}

/** Light / dark switch (remembered in localStorage). */
export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === "light"), []);
  const flip = () => {
    const next = !light;
    setLight(next);
    if (next) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
  };
  return (
    <button type="button" className="icon-btn" onClick={flip} aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title="Theme">
      <Icon name={light ? "moon" : "sun"} />
    </button>
  );
}

type Item = { t: string; h: string; g: string; f?: string; s?: string };

/** "Search country" box + ⌘K / Ctrl+K command palette over every page. */
export function SearchPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Item[] | null>(null);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen(true); }
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) { e.preventDefault(); setOpen(true); }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (!open) return;
    if (!items) fetch("/search-index.json").then((r) => r.json()).then(setItems).catch(() => setItems([]));
    setTimeout(() => input.current?.focus(), 30);
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open, items]);

  const results = useMemo(() => {
    if (!items) return [];
    const s = q.trim().toLowerCase();
    if (!s) return items.filter((i) => i.g === "Popular").slice(0, 10);
    const score = (i: Item) => { const t = i.t.toLowerCase(); return t.startsWith(s) ? 0 : t.includes(" " + s) ? 1 : t.includes(s) ? 2 : (i.s ?? "").toLowerCase().includes(s) ? 3 : 9; };
    return items.map((i) => [i, score(i)] as const).filter(([, n]) => n < 9).sort((a, b) => a[1] - b[1]).slice(0, 14).map(([i]) => i);
  }, [items, q]);
  useEffect(() => setSel(0), [q]);

  const go = (h: string) => { setOpen(false); setQ(""); router.push(h); };

  return (
    <>
      <button type="button" className="searchbox" onClick={() => setOpen(true)} aria-label="Search countries and guides">
        <Icon name="search" size={16} />
        <span>Search country…</span>
        <kbd>⌘K</kbd>
      </button>
      <button type="button" className="icon-btn search-mobile" onClick={() => setOpen(true)} aria-label="Search"><Icon name="search" /></button>
      {open && (
        <div className="palette-bg" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="palette glass" role="dialog" aria-modal="true" aria-label="Search">
            <div className="palette-in">
              <Icon name="search" />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “Malaysia”, “Schengen”, “bank statement”…"
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") { e.preventDefault(); setSel((n) => Math.min(n + 1, results.length - 1)); }
                  if (e.key === "ArrowUp") { e.preventDefault(); setSel((n) => Math.max(n - 1, 0)); }
                  if (e.key === "Enter" && results[sel]) go(results[sel].h);
                  if (e.key === "Escape") setOpen(false);
                }} />
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" /></button>
            </div>
            <ul className="palette-list" role="listbox">
              {!items && <li className="muted small">Loading…</li>}
              {items && results.length === 0 && <li className="muted small">No match — WhatsApp us and we'll check any country.</li>}
              {results.map((r, i) => (
                <li key={r.h} role="option" aria-selected={i === sel} className={i === sel ? "sel" : ""} onMouseEnter={() => setSel(i)} onMouseDown={() => go(r.h)}>
                  {r.f ? <img src={`https://flagcdn.com/w40/${r.f}.png`} alt="" width={22} height={15} /> : <span className="pi"><Icon name="book" size={14} /></span>}
                  <span className="pt">{r.t}</span>
                  <span className="pg">{r.s ?? r.g}</span>
                </li>
              ))}
            </ul>
            <div className="palette-foot small muted">↑↓ to move · Enter to open · Esc to close</div>
          </div>
        </div>
      )}
    </>
  );
}
