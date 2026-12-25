// Visa Consultancy mark: a check-shaped "V" (visa approved) over a globe,
// with a paper plane leaving on a dotted flight path. Same artwork as public/logo-mark.svg.
export function LogoMark({ size = 38, id = "vc" }: { size?: number; id?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-hidden="true" className="logo-svg">
      <defs>
    <linearGradient id={`${id}-bg`} x1="6" y1="2" x2="58" y2="62" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#0a2a9c"/><stop offset=".55" stopColor="#1856ff"/><stop offset="1" stopColor="#12c6d6"/>
    </linearGradient>
    <linearGradient id={`${id}-sheen`} x1="32" y1="2" x2="32" y2="32" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#fff" stopOpacity=".32"/><stop offset="1" stopColor="#fff" stopOpacity="0"/>
    </linearGradient>
    <linearGradient id={`${id}-gold`} x1="8" y1="50" x2="54" y2="20" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#ffcf6e" stopOpacity=".15"/><stop offset="1" stopColor="#ffcf6e"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="60" height="60" rx="17" fill={`url(#${id}-bg)`}/>
  <rect x="2" y="2" width="60" height="60" rx="17" fill={`url(#${id}-sheen)`}/>
  <rect x="2.7" y="2.7" width="58.6" height="58.6" rx="16.3" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.4"/>
  <g fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.7">
    <circle cx="30" cy="34" r="18"/>
    <ellipse cx="30" cy="34" rx="8" ry="18"/>
    <path d="M12.5 34h35M15 25h30M15 43h30" strokeOpacity=".16"/>
  </g>
  <path d="M7 47C19 58 42 53 48.5 27" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="2.8" strokeLinecap="round" strokeDasharray="0.1 5"/>
  <path d="M15.5 28.5 27.5 46.5 43 18" fill="none" stroke="#fff" strokeWidth="7.4" strokeLinecap="round" strokeLinejoin="round"/>
  <g transform="translate(42.5 12.5) rotate(-24) scale(.95)">
    <path d="M0 5.2 13.5 0 9.2 11.8 6.6 7.4Z" fill="#ffcf6e"/>
    <path d="M6.6 7.4 13.5 0 4.6 9.6Z" fill="#e39a1f"/>
  </g>
    </svg>
  );
}
/** The brand logo (public/logo.png, the client's "Visa Consultancy" swoosh logo, Dec 2026), on a white chip so the navy reads on dark glass. */
export function LogoImage({ height = 44, priority = false }: { height?: number; priority?: boolean }) {
  return (
    <span className="logo-chip">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-header.webp" alt="VisaConsultancy.pk" width={Math.round(height * 794 / 490)} height={height} fetchPriority={priority ? "high" : undefined} />
    </span>
  );
}
export function LogoIcon({ size = 46 }: { size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo-icon.png" alt="" width={size} height={size} className="logo-icon" />;
}
export function Logo({ id }: { id?: string }) {
  return (
    <>
      <LogoMark id={id} />
      <span className="wordmark">
        <b>Visa</b>Consultants<i>.pk</i>
      </span>
    </>
  );
}
