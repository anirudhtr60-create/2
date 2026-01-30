import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatCardEnhancedProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  color: "blue" | "emerald" | "purple" | "orange";
}

const colorConfig = {
  blue: {
    gradient: "from-blue-600 to-blue-500",
    bg: "bg-blue-50",
    text: "text-blue-600",
    border: "border-blue-200",
  },
  emerald: {
    gradient: "from-emerald-600 to-emerald-500",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    border: "border-emerald-200",
  },
  purple: {
    gradient: "from-purple-600 to-purple-500",
    bg: "bg-purple-50",
    text: "text-purple-600",
    border: "border-purple-200",
  },
  orange: {
    gradient: "from-orange-600 to-orange-500",
    bg: "bg-orange-50",
    text: "text-orange-600",
    border: "border-orange-200",
  },
};

export function StatCardEnhanced({
  icon: Icon,
  label,
  value,
  change,
  color,
}: StatCardEnhancedProps) {
  const config = colorConfig[color];

  return (
    <Card className={`overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border ${config.border}`}>
      <div className={`h-2 bg-gradient-to-r ${config.gradient}`}></div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className={`h-12 w-12 rounded-xl ${config.bg} flex items-center justify-center`}>
            <Icon className={`h-6 w-6 ${config.text}`} />
          </div>
          {change && (
            <div className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              {change}
            </div>
          )}
        </div>

        <div>
          <p className="text-slate-600 text-sm font-medium mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-slate-900">{value}</h3>
        </div>
      </div>
    </Card>
  );
}
