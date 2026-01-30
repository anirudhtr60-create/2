import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: "default" | "primary" | "success" | "warning";
}

const variantStyles = {
  default: "bg-card",
  primary: "bg-gradient-to-br from-primary to-accent text-primary-foreground",
  success: "bg-gradient-to-br from-success to-emerald-400 text-success-foreground",
  warning: "bg-gradient-to-br from-warning to-orange-400 text-warning-foreground",
};

export function StatCard({ title, value, icon: Icon, trend, variant = "default" }: StatCardProps) {
  const isGradient = variant !== "default";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-6 shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className={cn("text-sm font-medium", isGradient ? "opacity-90" : "text-muted-foreground")}>
            {title}
          </p>
          <p className={cn("mt-2 text-3xl font-bold", !isGradient && "text-foreground")}>
            {value}
          </p>
          {trend && (
            <p
              className={cn(
                "mt-2 text-sm font-medium",
                isGradient
                  ? "opacity-90"
                  : trend.isPositive
                  ? "text-success"
                  : "text-destructive"
              )}
            >
              {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}% from last month
            </p>
          )}
        </div>
        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl",
            isGradient ? "bg-white/20" : "bg-primary/10"
          )}
        >
          <Icon className={cn("h-6 w-6", isGradient ? "text-current" : "text-primary")} />
        </div>
      </div>

      {/* Decorative element */}
      <div
        className={cn(
          "absolute -bottom-4 -right-4 h-24 w-24 rounded-full opacity-10",
          isGradient ? "bg-white" : "bg-primary"
        )}
      />
    </div>
  );
}
