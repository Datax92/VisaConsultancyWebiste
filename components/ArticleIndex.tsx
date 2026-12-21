import Link from "next/link";
import type { Article } from "@/lib/pages";
import { articleHref } from "@/lib/routes";

const CTA: Record<string, string> = { service: "View service", guide: "Read guide", city: "See location", hub: "Open hub", compare: "Compare" };

/** Equal-height card grid for /services, /blog and /locations. */
export function ArticleIndex({ items }: { items: Article[] }) {
  return (
    <div className="grid g3 art-grid">
      {items.map((a) => (
        <Link key={a.slug} href={articleHref(a)} className="glass card art-card">
          <span className="tag">{a.eyebrow}</span>
          <b className="clamp-2">{a.h1.replace(/\s*[:—].*$/, "")}</b>
          <span className="small muted clamp-3">{a.description}</span>
          <span className="art-more">{CTA[a.kind] ?? "Read more"} →</span>
        </Link>
      ))}
    </div>
  );
}
