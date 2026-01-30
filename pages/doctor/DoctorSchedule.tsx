import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { format } from "date-fns";
import { Clock, User, Edit, Plus } from "lucide-react";

const scheduleData = [
  { day: "Monday", slots: ["9:00 AM - 12:00 PM", "2:00 PM - 5:00 PM"] },
  { day: "Tuesday", slots: ["9:00 AM - 12:00 PM", "2:00 PM - 5:00 PM"] },
  { day: "Wednesday", slots: ["9:00 AM - 1:00 PM"] },
  { day: "Thursday", slots: ["9:00 AM - 12:00 PM", "2:00 PM - 5:00 PM"] },
  { day: "Friday", slots: ["9:00 AM - 3:00 PM"] },
];

const appointments = [
  { id: 1, patient: "Sarah Johnson", time: "09:00 AM", duration: "30 min", type: "Follow-up" },
  { id: 2, patient: "Robert Williams", time: "10:00 AM", duration: "45 min", type: "Consultation" },
  { id: 3, patient: "Maria Garcia", time: "11:00 AM", duration: "30 min", type: "Check-up" },
  { id: 4, patient: "James Brown", time: "02:00 PM", duration: "30 min", type: "Follow-up" },
  { id: 5, patient: "Emma Wilson", time: "03:00 PM", duration: "45 min", type: "New Patient" },
];

export default function DoctorSchedule() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Schedule</h2>
          <p className="text-muted-foreground">Manage your availability and appointments</p>
        </div>
        <Button className="gap-2">
          <Edit className="h-4 w-4" />
          Edit Availability
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Calendar</CardTitle>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
              className="rounded-lg border pointer-events-auto"
            />
          </CardContent>
        </Card>

        {/* Day View */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">
              {format(selectedDate, "EEEE, MMMM d, yyyy")}
            </CardTitle>
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              5 appointments
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            {appointments.map((apt) => (
              <div
                key={apt.id}
                className="group flex items-center gap-4 rounded-xl border border-border p-4 hover:border-primary/30 transition-colors"
              >
                <div className="flex h-12 w-20 items-center justify-center rounded-lg bg-primary/10 text-center">
                  <div>
                    <p className="text-sm font-semibold text-primary">{apt.time}</p>
                    <p className="text-xs text-muted-foreground">{apt.duration}</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{apt.patient}</p>
                    <Badge variant="outline" className="text-xs">{apt.type}</Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {apt.duration}
                    </span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details
                </Button>
              </div>
            ))}

            {/* Add time slot */}
            <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border p-4 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors">
              <Plus className="h-4 w-4" />
              Add time slot
            </button>
          </CardContent>
        </Card>

        {/* Weekly Availability */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Weekly Availability</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-5">
              {scheduleData.map((day) => (
                <div key={day.day} className="rounded-xl border border-border p-4">
                  <h3 className="font-semibold text-foreground mb-3">{day.day}</h3>
                  <div className="space-y-2">
                    {day.slots.map((slot, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Clock className="h-3 w-3 text-primary" />
                        {slot}
                      </div>
                    ))}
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
