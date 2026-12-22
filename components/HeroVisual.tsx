// Hero artwork: a passport visa page collecting Europe and Asia entry stamps, a boarding pass whose
// destination flips through European and Asian airports, and a plane on a dotted route from Islamabad.
// Pure HTML/CSS/SVG, server-rendered, no client JS. Every animation uses only transform/opacity,
// so it stays smooth on phones, and it all switches off under prefers-reduced-motion.

const STAMPS: { cls: string; top: string; mid: string; low: string }[] = [
  { cls: "st st-round st-red s1", top: "FRANCE", mid: "PARIS CDG", low: "ENTRY · 14 MAY" },
  { cls: "st st-rect st-blue s2", top: "ITALIA", mid: "ROMA FCO", low: "ENTRATA · 22 JUN" },
  { cls: "st st-oval st-green s3", top: "DEUTSCHLAND", mid: "FRANKFURT", low: "EINREISE · 03 AUG" },
  { cls: "st st-rect st-violet s4", top: "MALAYSIA", mid: "KLIA", low: "ENTRY · 19 SEP" },
  { cls: "st st-round st-blue s5", top: "SCHWEIZ", mid: "ZÜRICH", low: "ENTRY · 07 OCT" },
  { cls: "st st-oval st-red s6", top: "THAILAND", mid: "BANGKOK BKK", low: "ARRIVAL · 11 NOV" },
];

// Must stay in step with the 6-row "flip" keyframes in globals.css.
const ROUTES: [string, string][] = [
  ["CDG", "Paris"], ["KUL", "Kuala Lumpur"], ["FCO", "Rome"], ["BKK", "Bangkok"], ["FRA", "Frankfurt"], ["SIN", "Singapore"],
];

export function HeroVisual() {
  return (
    <div className="tv" role="img" aria-label="A passport page with entry stamps for France, Italy, Germany, Switzerland, Malaysia and Thailand, and a boarding pass from Islamabad to Europe and Asia">
      <svg className="tv-route" viewBox="0 0 400 400" aria-hidden="true">
        <path id="tv-arc" d="M30 370 C 90 170, 250 120, 370 40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        <circle cx="30" cy="370" r="6" className="tv-dot-home" />
        <circle cx="370" cy="40" r="5" className="tv-dot-dest" />
        <g className="tv-plane">
          <path d="M-9 -2 L4 -2 L10 -9 L13 -9 L9 -2 L14 -2 L17 -5 L19 -5 L17 0 L19 5 L17 5 L14 2 L9 2 L13 9 L10 9 L4 2 L-9 2 Q-12 0 -9 -2Z" fill="#fff" />
          <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .35 1">
            <mpath href="#tv-arc" />
          </animateMotion>
        </g>
      </svg>

      <div className="tv-passport" aria-hidden="true">
        <div className="tv-pp-head"><span>VISAS</span><span>07</span></div>
        <div className="tv-pp-page">
          {STAMPS.map((s) => (
            <span key={s.top} className={s.cls}>
              <small>{s.top}</small>
              <b>{s.mid}</b>
              <small>{s.low}</small>
            </span>
          ))}
        </div>
      </div>

      <div className="tv-pass" aria-hidden="true">
        <div className="tv-pass-main">
          <div className="tv-pass-top"><span>Boarding pass</span><span>Economy · 1A</span></div>
          <div className="tv-pass-route">
            <div className="tv-ap"><b>ISB</b><small>Islamabad</small></div>
            <div className="tv-fly"><span /><svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" transform="rotate(90 12 12)" /></svg><span /></div>
            <div className="tv-ap tv-ap-dest">
              <div className="flip"><div className="flip-col">{[...ROUTES, ROUTES[0]].map(([c], i) => <b key={i}>{c}</b>)}</div></div>
              <div className="flip flip-sm"><div className="flip-col">{[...ROUTES, ROUTES[0]].map(([, n], i) => <small key={i}>{n}</small>)}</div></div>
            </div>
          </div>
          <div className="tv-pass-meta">
            <span><small>Visa</small><b>Schengen C</b></span>
            <span><small>File</small><b className="ok">Ready</b></span>
            <span><small>Gate</small><b>B12</b></span>
          </div>
        </div>
        <div className="tv-pass-stub"><i className="tv-barcode" /></div>
      </div>
    </div>
  );
}
