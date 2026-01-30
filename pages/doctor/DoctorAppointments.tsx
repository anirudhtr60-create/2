import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, User, CheckCircle, X, FileText } from "lucide-react";
import { PrescriptionUpload } from "@/components/PrescriptionUpload";
import { useAuth } from "@/contexts/AuthContext";

const appointments = [
  {
    id: 1,
    patient: "Sarah Johnson",
    patientId: "P-001",
    date: "Jan 25, 2024",
    time: "09:00 AM",
    type: "Follow-up",
    status: "upcoming",
    notes: "Blood pressure review",
  },
  {
    id: 2,
    patient: "Robert Williams",
    patientId: "P-002",
    date: "Jan 25, 2024",
    time: "10:30 AM",
    type: "Consultation",
    status: "upcoming",
    notes: "Chest pain evaluation",
  },
  {
    id: 3,
    patient: "Maria Garcia",
    patientId: "P-003",
    date: "Jan 20, 2024",
    time: "11:00 AM",
    type: "Check-up",
    status: "completed",
    notes: "Regular checkup completed",
  },
  {
    id: 4,
    patient: "James Brown",
    patientId: "P-004",
    date: "Jan 18, 2024",
    time: "02:00 PM",
    type: "Follow-up",
    status: "completed",
    notes: "Post-surgery follow-up",
  },
  {
    id: 5,
    patient: "Emma Wilson",
    patientId: "P-005",
    date: "Jan 22, 2024",
    time: "03:00 PM",
    type: "Consultation",
    status: "cancelled",
    notes: "Patient cancelled",
  },
];

export default function DoctorAppointments() {
  const { user } = useAuth();
  const upcoming = appointments.filter((a) => a.status === "upcoming");
  const completed = appointments.filter((a) => a.status === "completed");
  const cancelled = appointments.filter((a) => a.status === "cancelled");
  const activeForPrescription = upcoming[0] ?? completed[0] ?? null;

  const AppointmentCard = ({ appointment }: { appointment: typeof appointments[0] }) => (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary font-semibold">
              {appointment.patient.split(" ").map((n) => n[0]).join("")}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">{appointment.patient}</h3>
                <Badge variant="outline" className="text-xs">{appointment.type}</Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-1">{appointment.patientId}</p>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {appointment.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {appointment.time}
                </span>
              </div>
              {appointment.notes && (
                <p className="mt-2 text-sm text-muted-foreground flex items-center gap-1">
                  <FileText className="h-3 w-3" />
                  {appointment.notes}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {appointment.status === "upcoming" && (
              <>
                <Button size="sm" className="gap-1">
                  <CheckCircle className="h-4 w-4" />
                  Start
                </Button>
                <Button variant="outline" size="sm">
                  Reschedule
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive">
                  <X className="h-4 w-4" />
                </Button>
              </>
            )}
            {appointment.status === "completed" && (
              <Button variant="outline" size="sm">
                View Notes
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Appointments</h2>
        <p className="text-muted-foreground">Manage patient appointments and consultations</p>
      </div>

      {/* Prescription upload for current patient */}
      {user && activeForPrescription && (
        <PrescriptionUpload
          doctorId={user.id}
          doctorName={user.name}
          appointmentId={String(activeForPrescription.id)}
          patientId={activeForPrescription.patientId}
          patientName={activeForPrescription.patient}
        />
      )}

      <Tabs defaultValue="upcoming" className="space-y-6">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled ({cancelled.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcoming.length > 0 ? (
            upcoming.map((apt) => <AppointmentCard key={apt.id} appointment={apt} />)
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground/40" />
                <p className="mt-4 text-muted-foreground">No upcoming appointments</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completed.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} />
          ))}
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4">
          {cancelled.map((apt) => (
            <AppointmentCard key={apt.id} appointment={apt} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
