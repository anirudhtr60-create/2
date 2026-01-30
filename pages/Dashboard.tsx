import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { AppointmentCard } from "@/components/dashboard/AppointmentCard";
import { DoctorCard } from "@/components/dashboard/DoctorCard";
import { Users, CalendarDays, Stethoscope, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  {
    title: "Total Patients",
    value: "2,847",
    icon: Users,
    trend: { value: 12, isPositive: true },
    variant: "primary" as const,
  },
  {
    title: "Appointments Today",
    value: "48",
    icon: CalendarDays,
    trend: { value: 8, isPositive: true },
    variant: "success" as const,
  },
  {
    title: "Active Doctors",
    value: "32",
    icon: Stethoscope,
    variant: "default" as const,
  },
  {
    title: "Bed Occupancy",
    value: "78%",
    icon: Activity,
    trend: { value: 3, isPositive: false },
    variant: "warning" as const,
  },
];

const upcomingAppointments = [
  {
    patientName: "Sarah Johnson",
    doctorName: "Dr. Michael Chen",
    specialty: "Cardiology",
    time: "10:30 AM - 11:00 AM",
    status: "ongoing" as const,
  },
  {
    patientName: "Robert Williams",
    doctorName: "Dr. Emily Davis",
    specialty: "Dermatology",
    time: "11:30 AM - 12:00 PM",
    status: "upcoming" as const,
  },
  {
    patientName: "Maria Garcia",
    doctorName: "Dr. James Wilson",
    specialty: "Orthopedics",
    time: "02:00 PM - 02:30 PM",
    status: "upcoming" as const,
  },
  {
    patientName: "James Brown",
    doctorName: "Dr. Lisa Anderson",
    specialty: "Pediatrics",
    time: "09:00 AM - 09:30 AM",
    status: "completed" as const,
  },
];

const topDoctors = [
  {
    name: "Dr. Michael Chen",
    specialty: "Cardiologist",
    rating: 4.9,
    availability: "Available",
  },
  {
    name: "Dr. Emily Davis",
    specialty: "Dermatologist",
    rating: 4.8,
    availability: "Busy",
  },
  {
    name: "Dr. James Wilson",
    specialty: "Orthopedic",
    rating: 4.9,
    availability: "Available",
  },
  {
    name: "Dr. Lisa Anderson",
    specialty: "Pediatrician",
    rating: 4.7,
    availability: "Available",
  },
];

export default function Dashboard() {
  return (
    <DashboardLayout title="Dashboard" subtitle="Welcome back! Here's what's happening today.">
      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Appointments Section */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Today's Appointments</CardTitle>
            <a href="/appointments" className="text-sm font-medium text-primary hover:underline">
              View all
            </a>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {upcomingAppointments.map((appointment, index) => (
                <AppointmentCard key={index} {...appointment} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Doctors Section */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Top Doctors</CardTitle>
            <a href="/doctors" className="text-sm font-medium text-primary hover:underline">
              View all
            </a>
          </CardHeader>
          <CardContent className="space-y-4">
            {topDoctors.slice(0, 2).map((doctor, index) => (
              <DoctorCard key={index} {...doctor} />
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
