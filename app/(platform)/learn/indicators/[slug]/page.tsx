import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IndicatorDetailView } from "@/presentation/learn/components/IndicatorDetailView";
import { INDICATORS } from "@/presentation/learn/data/indicators.data";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDICATORS.map((i) => ({ slug: i.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const indicator = INDICATORS.find((i) => i.id === slug);
  if (!indicator) return { title: "Indicator Not Found" };

  return {
    title: `${indicator.name} — Indicators | CryptoAnalyzer`,
    description: indicator.shortDescription,
  };
}

export default async function IndicatorSlugPage({ params }: Props) {
  const { slug } = await params;
  const indicator = INDICATORS.find((i) => i.id === slug);

  if (!indicator) notFound();

  return <IndicatorDetailView indicator={indicator} />;
}
