import { cn } from "@/lib/utils";

interface Props {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  accent?: "green" | "red" | "blue" | "yellow" | "purple" | "default";
}

const ACCENT_STYLES = {
  green: "border-green-500/30 bg-green-500/5",
  red: "border-red-500/30 bg-red-500/5",
  blue: "border-blue-500/30 bg-blue-500/5",
  yellow: "border-yellow-500/30 bg-yellow-500/5",
  purple: "border-purple-500/30 bg-purple-500/5",
  default: "border-gray-700 bg-gray-800/40",
};

const TITLE_STYLES = {
  green: "text-green-400",
  red: "text-red-400",
  blue: "text-blue-400",
  yellow: "text-yellow-400",
  purple: "text-purple-400",
  default: "text-gray-200",
};

export function SectionBlock({ title, icon, children, className, accent = "default" }: Props) {
  return (
    <div className={cn("rounded-lg border p-5", ACCENT_STYLES[accent], className)}>
      <h3 className={cn("flex items-center gap-2 text-sm font-semibold mb-3", TITLE_STYLES[accent])}>
        {icon}
        {title}
      </h3>
      <div className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
        {children}
      </div>
    </div>
  );
}
