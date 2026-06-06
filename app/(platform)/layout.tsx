import { PlatformSidebar } from "@/presentation/platform/components/layout/PlatformSidebar";
import { PlatformHeader } from "@/presentation/platform/components/layout/PlatformHeader";

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <PlatformSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <PlatformHeader />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
