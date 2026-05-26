import { PlatformSidebar } from "@/presentation/platform/components/layout/PlatformSidebar";
import { PlatformHeader } from "@/presentation/platform/components/layout/PlatformHeader";
import { MarketTickerStrip } from "@/presentation/platform/components/layout/MarketTickerStrip";

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Left sidebar — server-rendered shell, client-hydrated for collapse state */}
      <PlatformSidebar />

      {/* Right column: ticker + header + scrollable content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <MarketTickerStrip />
        <PlatformHeader />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
