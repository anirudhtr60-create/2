import { Clock, User, Stethoscope } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppointmentCardProps {
  patientName: string;
  doctorName: string;
  specialty: string;
  time: string;
  status: "upcoming" | "ongoing" | "completed";
}

const statusStyles = {
  upcoming: "bg-accent/10 text-accent border-accent/20",
  ongoing: "bg-success/10 text-success border-success/20",
  completed: "bg-muted text-muted-foreground border-border",
};

const statusLabels = {
  upcoming: "Upcoming",
  ongoing: "Ongoing",
  completed: "Completed",
};

export function AppointmentCard({
  patientName,
  doctorName,
  specialty,
  time,
  status,
}: AppointmentCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:shadow-md hover:border-primary/20">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <User className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">{patientName}</p>
              <p className="text-xs text-muted-foreground">Patient</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Stethoscope className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{doctorName}</p>
              <p className="text-xs text-muted-foreground">{specialty}</p>
            </div>
          </div>
        </div>

        <span
          className={cn(
            "rounded-full border px-2.5 py-1 text-xs font-medium",
            statusStyles[status]
          )}
        >
          {statusLabels[status]}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span>{time}</span>
      </div>

      {/* Hover accent line */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
    </div>
  );
}
