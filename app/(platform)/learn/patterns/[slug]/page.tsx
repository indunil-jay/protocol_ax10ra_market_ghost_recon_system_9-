import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PatternDetailView } from "@/presentation/learn/components/PatternDetailView";
import { PATTERNS_REGISTRY, getPatternById } from "@/presentation/learn/data/patterns-registry";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return PATTERNS_REGISTRY.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPatternById(slug);
  if (!p) return { title: "Pattern Not Found" };
  return { title: `${p.name} — Patterns | CryptoAnalyzer`, description: p.shortDescription };
}

export default async function PatternSlugPage({ params }: Props) {
  const { slug } = await params;
  const pattern = getPatternById(slug);
  if (!pattern) notFound();
  return <PatternDetailView pattern={pattern} />;
}
