import type { Metadata } from "next";
import { EntryChecklistPage } from "@/presentation/learn/components/EntryChecklistPage";

export const metadata: Metadata = {
  title: "Entry Decision Checklist — Learn | CryptoAnalyzer",
  description:
    "A 5-phase pre-trade checklist and decision framework used before every entry. HTF context, market structure, timing, risk management, and final checks.",
};

export default function EntryChecklistRoute() {
  return <EntryChecklistPage />;
}
