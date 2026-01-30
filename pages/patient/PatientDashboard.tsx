import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  FileText,
  Pill,
  Stethoscope,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { realtimeService } from "@/services/realtimeService";

const upcomingAppointments = [
  {
    id: 1,
    doctor: "Dr. Michael Chen",
    specialty: "Cardiology",
    date: "Jan 25, 2024",
    time: "10:30 AM",
    status: "confirmed",
  },
  {
    id: 2,
    doctor: "Dr. Emily Davis",
    specialty: "Dermatology",
    date: "Jan 28, 2024",
    time: "2:00 PM",
    status: "pending",
  },
];

const recentRecords = [
  { id: 1, title: "Blood Test Results", date: "Jan 15, 2024", type: "Lab Report" },
  { id: 2, title: "Cardiology Checkup", date: "Jan 10, 2024", type: "Consultation" },
  { id: 3, title: "Prescription - Medications", date: "Jan 10, 2024", type: "Prescription" },
];

const medications = [
  { name: "Lisinopril", dosage: "10mg", frequency: "Once daily", remaining: 15 },
  { name: "Metformin", dosage: "500mg", frequency: "Twice daily", remaining: 8 },
];

export default function PatientDashboard() {
  const handleEmergencyBooking = () => {
    realtimeService.sendNotification(
      "🚑 Emergency booking requested",
      "A high-priority emergency visit has been requested by the patient.",
      "warning",
    );
    toast.success("Emergency request sent. Admin and ER team have been notified.");
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Welcome back, John!</h2>
              <p className="mt-1 opacity-90">
                You have {upcomingAppointments.length} upcoming appointments this week
              </p>
            </div>
            <Link to="/patient/appointments">
              <Button variant="secondary" className="gap-2">
                <CalendarDays className="h-4 w-4" />
                Book Appointment
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Emergency booking */}
      <Card className="border-destructive/40 bg-destructive/5">
        <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-destructive">Emergency Booking Mode</p>
              <p className="text-xs text-destructive/80">
                For life-threatening situations, request an immediate high-priority appointment.
              </p>
            </div>
          </div>
          <Button variant="destructive" className="w-full sm:w-auto" onClick={handleEmergencyBooking}>
            Request Emergency Slot
          </Button>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <CalendarDays className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2</p>
                <p className="text-sm text-muted-foreground">Upcoming Visits</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">12</p>
                <p className="text-sm text-muted-foreground">Completed Visits</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <FileText className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">8</p>
                <p className="text-sm text-muted-foreground">Medical Records</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Pill className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">2</p>
                <p className="text-sm text-muted-foreground">Active Medications</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Upcoming Appointments</CardTitle>
            <Link to="/patient/appointments" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between rounded-xl border border-border p-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Stethoscope className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{apt.doctor}</p>
                    <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-3 w-3" />
                        {apt.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {apt.time}
                      </span>
                    </div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={
                    apt.status === "confirmed"
                      ? "bg-success/10 text-success border-success/20"
                      : "bg-warning/10 text-warning border-warning/20"
                  }
                >
                  {apt.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Medical Records */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Records</CardTitle>
            <Link to="/patient/records" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentRecords.map((record) => (
              <div
                key={record.id}
                className="flex items-center justify-between rounded-xl border border-border p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <FileText className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{record.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {record.type} • {record.date}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Current Medications */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Current Medications</CardTitle>
            <Button variant="outline" size="sm">
              Request Refill
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {medications.map((med) => (
                <div
                  key={med.name}
                  className="flex items-center justify-between rounded-xl border border-border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                      <Pill className="h-6 w-6 text-warning" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{med.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} • {med.frequency}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${med.remaining < 10 ? "text-destructive" : "text-foreground"}`}>
                      {med.remaining} pills left
                    </p>
                    {med.remaining < 10 && (
                      <span className="flex items-center gap-1 text-xs text-destructive">
                        <AlertCircle className="h-3 w-3" />
                        Low stock
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
