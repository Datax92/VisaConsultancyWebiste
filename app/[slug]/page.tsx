import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleBySlug } from "@/lib/pages";
import { articleMeta, articlesOf } from "@/lib/meta";
import { ArticlePage } from "@/components/ArticlePage";

export const dynamicParams = false;
const KINDS = ["hub", "compare"] as const;
const find = (slug: string) => { const a = articleBySlug(slug); return a && (KINDS as readonly string[]).includes(a.kind) ? a : undefined; };
export const generateStaticParams = () => articlesOf(...KINDS).map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return articleMeta(find((await params).slug));
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const a = find((await params).slug);
  if (!a) notFound();
  return <ArticlePage a={a} />;
}
