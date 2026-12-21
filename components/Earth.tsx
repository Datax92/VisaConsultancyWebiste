import { EARTH } from "@/lib/earth-data";

// Static Earth centred on Pakistan, with flag "plates" for popular destinations. Server-rendered: no client JS.
// Where each plate sits relative to its dot: r(ight), l(eft), t(op), b(ottom). "sm" = hidden on phones.
const PLATES: Record<string, { at: "r" | "l" | "t" | "b"; sm?: boolean }> = {
  Islamabad: { at: "t" }, London: { at: "r" }, Istanbul: { at: "t" }, Dubai: { at: "b" }, Makkah: { at: "l" },
  Cairo: { at: "l", sm: true }, Nairobi: { at: "r", sm: true }, Bangkok: { at: "l" }, "Kuala Lumpur": { at: "b" },
  Colombo: { at: "l", sm: true }, Tokyo: { at: "l" },
};

export function Earth() {
  const home = EARTH.pins.find((p) => p[0] === "Islamabad")!;
  return (
    <div className="earth" role="img" aria-label="Map of the Earth centred on Pakistan, with popular destinations for Pakistani travellers marked by their flags">
      <svg viewBox="0 0 640 640" className="earth-svg" aria-hidden="true">
        <defs>
          <radialGradient id="e-ocean" cx="38%" cy="32%" r="75%">
            <stop offset="0" stopColor="#3b82f6" />
            <stop offset=".55" stopColor="#1d4ed8" />
            <stop offset="1" stopColor="#0b1f5c" />
          </radialGradient>
          <linearGradient id="e-land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6ee7b7" />
            <stop offset=".5" stopColor="#34d399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
          <radialGradient id="e-shade" cx="35%" cy="30%" r="80%">
            <stop offset=".55" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#020617" stopOpacity=".55" />
          </radialGradient>
          <radialGradient id="e-glow" cx="50%" cy="50%" r="50%">
            <stop offset=".86" stopColor="#60a5fa" stopOpacity=".45" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="320" cy="320" r="318" fill="url(#e-glow)" />
        <circle cx="320" cy="320" r="300" fill="url(#e-ocean)" />
        <path d={EARTH.grat} fill="none" stroke="#fff" strokeOpacity=".09" strokeWidth="1" />
        <path d={EARTH.land} fill="url(#e-land)" stroke="#065f46" strokeOpacity=".5" strokeWidth=".8" />
        <circle cx="320" cy="320" r="300" fill="url(#e-shade)" />
        {EARTH.pins.filter((p) => p[0] !== "Islamabad").map((p) => (
          <path key={p[0]} d={`M${home[2] * 6.4} ${home[3] * 6.4} Q ${(home[2] + p[2]) * 3.2} ${Math.min(home[3], p[3]) * 6.4 - 40} ${p[2] * 6.4} ${p[3] * 6.4}`}
            fill="none" stroke="#fbbf24" strokeOpacity=".55" strokeWidth="1.4" strokeDasharray="4 5" />
        ))}
        {EARTH.pins.map((p) => <circle key={p[0]} cx={p[2] * 6.4} cy={p[3] * 6.4} r={p[0] === "Islamabad" ? 7 : 4} fill={p[0] === "Islamabad" ? "#22c55e" : "#fbbf24"} stroke="#fff" strokeWidth="2" />)}
      </svg>
      {EARTH.pins.filter((p) => PLATES[p[0]]).map((p) => (
        <span key={p[0]} className={`plate plate-${PLATES[p[0]].at}${p[0] === "Islamabad" ? " plate-home" : ""}${PLATES[p[0]].sm ? " plate-sm" : ""}`} style={{ left: `${p[2]}%`, top: `${p[3]}%` }}>
          <img src={`https://flagcdn.com/w40/${p[1]}.png`} alt="" width={20} height={14} loading="lazy" />
          {p[0] === "Islamabad" ? "Islamabad · our office" : p[0]}
        </span>
      ))}
    </div>
  );
}
