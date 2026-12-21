import Link from "next/link";
import { Icon } from "./Icon";
import { TOOLS } from "@/lib/tools";

/** Coloured icon tiles for the tools (navbar menu, tools index, tool pages). */
export function ToolGrid({ exclude, compact = false }: { exclude?: string; compact?: boolean }) {
  return (
    <div className={`tgrid ${compact ? "compact" : ""}`}>
      {TOOLS.filter((t) => t.href !== exclude).map((t) => (
        <Link key={t.href} href={t.href} className="tgrid-item" style={{ ["--tc" as string]: t.color }}>
          <span className="tgrid-ic"><Icon name={t.icon} size={compact ? 18 : 22} /></span>
          <span className="tgrid-txt"><b>{t.name}</b><span>{t.blurb}</span></span>
        </Link>
      ))}
    </div>
  );
}
