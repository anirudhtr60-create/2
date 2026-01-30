import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Users,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  User,
  ArrowRight,
} from "lucide-react";

const todayAppointments = [
  { id: 1, patient: "Sarah Johnson", time: "09:00 AM", type: "Follow-up", status: "completed" },
  { id: 2, patient: "Robert Williams", time: "10:30 AM", type: "Consultation", status: "ongoing" },
  { id: 3, patient: "Maria Garcia", time: "11:30 AM", type: "Check-up", status: "upcoming" },
  { id: 4, patient: "James Brown", time: "02:00 PM", type: "Follow-up", status: "upcoming" },
  { id: 5, patient: "Emma Wilson", time: "03:30 PM", type: "New Patient", status: "upcoming" },
];

const recentPatients = [
  { id: 1, name: "Sarah Johnson", lastVisit: "Today", condition: "Hypertension" },
  { id: 2, name: "Robert Williams", lastVisit: "Today", condition: "Chest Pain" },
  { id: 3, name: "David Lee", lastVisit: "Yesterday", condition: "Arrhythmia" },
  { id: 4, name: "Jennifer Smith", lastVisit: "2 days ago", condition: "Heart Murmur" },
];

export default function DoctorDashboard() {
  const completedToday = todayAppointments.filter((a) => a.status === "completed").length;
  const remainingToday = todayAppointments.filter((a) => a.status === "upcoming").length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <Card className="bg-gradient-to-r from-accent to-primary text-primary-foreground">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Good Morning, Dr. Chen!</h2>
              <p className="mt-1 opacity-90">
                You have {todayAppointments.length} appointments scheduled for today
              </p>
            </div>
            <Link to="/doctor/schedule">
              <Button variant="secondary" className="gap-2">
                <CalendarDays className="h-4 w-4" />
                View Schedule
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <CalendarDays className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{todayAppointments.length}</p>
                <p className="text-sm text-muted-foreground">Today's Appointments</p>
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
                <p className="text-2xl font-bold text-foreground">{completedToday}</p>
                <p className="text-sm text-muted-foreground">Completed Today</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{remainingToday}</p>
                <p className="text-sm text-muted-foreground">Remaining</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1,248</p>
                <p className="text-sm text-muted-foreground">Total Patients</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Schedule */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Today's Schedule</CardTitle>
            <Link to="/doctor/appointments" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {todayAppointments.map((apt) => (
              <div
                key={apt.id}
                className="flex items-center justify-between rounded-xl border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{apt.patient}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {apt.time}
                      <span>•</span>
                      <span>{apt.type}</span>
                    </div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={
                    apt.status === "completed"
                      ? "bg-success/10 text-success border-success/20"
                      : apt.status === "ongoing"
                      ? "bg-warning/10 text-warning border-warning/20"
                      : "bg-accent/10 text-accent border-accent/20"
                  }
                >
                  {apt.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Recent Patients</CardTitle>
            <Link to="/doctor/patients" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentPatients.map((patient) => (
              <div
                key={patient.id}
                className="flex items-center justify-between rounded-xl border border-border p-3 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-medium">
                    {patient.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {patient.condition} • Last visit: {patient.lastVisit}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Weekly Overview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">This Week's Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
                <div
                  key={day}
                  className={`rounded-xl border p-4 text-center ${
                    index === 1 ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <p className="text-sm font-medium text-muted-foreground">{day}</p>
                  <p className="mt-1 text-2xl font-bold text-foreground">
                    {[6, 5, 7, 4, 3][index]}
                  </p>
                  <p className="text-xs text-muted-foreground">appointments</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
