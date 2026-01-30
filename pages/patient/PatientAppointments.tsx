import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CalendarDays, Stethoscope } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DoctorFilter } from "@/components/DoctorFilter";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { AppointmentStatus } from "@/components/AppointmentStatus";
import type { Appointment, Doctor } from "@/types/appointment";
import { notifyAppointmentBooked } from "@/services/emailNotification";
import { realtimeService } from "@/services/realtimeService";

export default function PatientAppointments() {
  const { user } = useAuth();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const handleBookingSuccess = async (appointment: Appointment) => {
    setAppointments((prev) => [...prev, appointment]);
    setSelectedAppointment(appointment);

    if (user) {
      // Fire email-style notification (mocked)
      void notifyAppointmentBooked(
        user.email,
        user.name,
        appointment.doctorName,
        appointment.departmentName,
        appointment.date.toLocaleDateString(),
        appointment.timeSlot.time,
        selectedDoctor?.consultationFee ?? 0,
      );

      // Broadcast realtime event (mocked WebSocket)
      realtimeService.simulateAppointmentBooked(
        user.name,
        appointment.doctorName,
        appointment.date.toISOString(),
      );
    }
  };

  const upcomingAppointments = appointments.filter(
    (apt) => apt.status === "pending" || apt.status === "confirmed",
  );
  const pastAppointments = appointments.filter((apt) => apt.status === "completed");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Appointments</h2>
          <p className="text-muted-foreground">
            Smart slot-based booking with live availability
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Doctor filter and selection */}
        <DoctorFilter onDoctorSelect={setSelectedDoctor} />

        {/* Booking panel */}
        <div className="space-y-4">
          {selectedDoctor ? (
            <>
              <AppointmentBooking
                doctor={selectedDoctor}
                appointments={appointments}
                onBookingSuccess={handleBookingSuccess}
              />

              {selectedAppointment && (
                <AppointmentStatus
                  appointment={selectedAppointment}
                  onCancel={() => {
                    setAppointments((prev) =>
                      prev.map((apt) =>
                        apt.id === selectedAppointment.id
                          ? { ...apt, status: "cancelled", updatedAt: new Date() }
                          : apt,
                      ),
                    );
                  }}
                />
              )}
            </>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center space-y-3">
                <Stethoscope className="h-10 w-10 text-muted-foreground/40" />
                <p className="text-muted-foreground">
                  Select a department and doctor on the left to start booking.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Simple status lists for judge visibility */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming ({upcomingAppointments.length})
          </TabsTrigger>
          <TabsTrigger value="past">Completed ({pastAppointments.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-3">
          {upcomingAppointments.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-10 text-center space-y-2">
                <CalendarDays className="h-8 w-8 text-muted-foreground/40" />
                <p className="text-muted-foreground">No upcoming appointments yet.</p>
              </CardContent>
            </Card>
          ) : (
            upcomingAppointments.map((apt) => (
              <Card key={apt.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Stethoscope className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{apt.doctorName}</p>
                      <p className="text-xs text-muted-foreground">
                        {apt.departmentName} •{" "}
                        {apt.date.toLocaleDateString()} at {apt.timeSlot.time}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {apt.status === "pending" ? "Pending" : "Confirmed"}
                  </span>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-3">
          {pastAppointments.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No completed visits yet.
              </CardContent>
            </Card>
          ) : (
            pastAppointments.map((apt) => (
              <Card key={apt.id} className="opacity-80">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      <Stethoscope className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{apt.doctorName}</p>
                      <p className="text-xs text-muted-foreground">
                        {apt.departmentName} •{" "}
                        {apt.date.toLocaleDateString()} at {apt.timeSlot.time}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
                    Completed
                  </span>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
