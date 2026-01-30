import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, FileText, Stethoscope, AlertCircle, CheckCircle2, XCircle } from "lucide-react";
import type { Appointment } from "@/types/appointment";

interface AppointmentStatusProps {
  appointment: Appointment;
  onCancel?: () => void;
  onReschedule?: () => void;
}

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-yellow-100 text-yellow-800",
    icon: AlertCircle,
    description: "Awaiting confirmation",
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-blue-100 text-blue-800",
    icon: CheckCircle2,
    description: "Appointment confirmed",
  },
  completed: {
    label: "Completed",
    color: "bg-green-100 text-green-800",
    icon: CheckCircle2,
    description: "Visit completed",
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-red-100 text-red-800",
    icon: XCircle,
    description: "Appointment cancelled",
  },
};

export function AppointmentStatus({
  appointment,
  onCancel,
  onReschedule,
}: AppointmentStatusProps) {
  const status = statusConfig[appointment.status];
  const StatusIcon = status.icon;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">Appointment Details</CardTitle>
            <CardDescription>{status.description}</CardDescription>
          </div>
          <Badge className={status.color}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {status.label}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Timeline Status Indicator */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 pb-3 border-b">
            <div className={`w-3 h-3 rounded-full ${appointment.status === "pending" || appointment.status === "confirmed" || appointment.status === "completed" ? "bg-primary" : "bg-gray-300"}`}></div>
            <span className="text-sm font-medium">Pending</span>
          </div>
          <div className="flex items-center gap-3 pb-3 border-b">
            <div className={`w-3 h-3 rounded-full ${appointment.status === "confirmed" || appointment.status === "completed" ? "bg-primary" : "bg-gray-300"}`}></div>
            <span className="text-sm font-medium">Confirmed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${appointment.status === "completed" ? "bg-primary" : "bg-gray-300"}`}></div>
            <span className="text-sm font-medium">Completed</span>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-secondary rounded-lg">
          {/* Doctor Info */}
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Stethoscope className="h-3 w-3" />
              Doctor
            </p>
            <p className="font-semibold">{appointment.doctorName}</p>
            <p className="text-sm text-muted-foreground">{appointment.departmentName}</p>
          </div>

          {/* Patient Info */}
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <User className="h-3 w-3" />
              Patient
            </p>
            <p className="font-semibold">{appointment.patientName}</p>
            <p className="text-sm text-muted-foreground">ID: {appointment.patientId}</p>
          </div>

          {/* Date */}
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Date
            </p>
            <p className="font-semibold">
              {format(new Date(appointment.date), "EEEE, MMMM d, yyyy")}
            </p>
          </div>

          {/* Time */}
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="h-3 w-3" />
              Time
            </p>
            <p className="font-semibold">{appointment.timeSlot.time}</p>
            <p className="text-sm text-muted-foreground">
              {appointment.timeSlot.startTime.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })} - {appointment.timeSlot.endTime.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        {/* Notes */}
        {appointment.notes && (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-xs text-blue-600 font-medium flex items-center gap-1 mb-2">
              <FileText className="h-3 w-3" />
              Notes
            </p>
            <p className="text-sm text-blue-900">{appointment.notes}</p>
          </div>
        )}

        {/* Actions */}
        {appointment.status === "pending" && (
          <div className="flex gap-2 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onReschedule}
              className="flex-1"
            >
              Reschedule
            </Button>
            <Button
              variant="destructive"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        )}

        {appointment.status === "confirmed" && (
          <div className="flex gap-2 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onReschedule}
              className="flex-1"
            >
              Reschedule
            </Button>
            <Button
              variant="destructive"
              onClick={onCancel}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        )}

        {/* Metadata */}
        <div className="text-xs text-muted-foreground border-t pt-4 space-y-1">
          <p>Booked on: {format(new Date(appointment.createdAt), "PPpp")}</p>
          <p>Last updated: {format(new Date(appointment.updatedAt), "PPpp")}</p>
        </div>
      </CardContent>
    </Card>
  );
}
