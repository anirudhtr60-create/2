import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar as CalendarIcon, Clock, User, Stethoscope, Filter } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "In Progress";
  type: "Consultation" | "Follow-up" | "Emergency" | "Check-up";
}

const initialAppointments: Appointment[] = [
  {
    id: "A-001",
    patientName: "Sarah Johnson",
    doctorName: "Dr. Michael Chen",
    specialty: "Cardiology",
    date: "2024-01-20",
    time: "10:30 AM",
    status: "Scheduled",
    type: "Consultation",
  },
  {
    id: "A-002",
    patientName: "Robert Williams",
    doctorName: "Dr. Emily Davis",
    specialty: "Dermatology",
    date: "2024-01-20",
    time: "11:00 AM",
    status: "In Progress",
    type: "Follow-up",
  },
  {
    id: "A-003",
    patientName: "Maria Garcia",
    doctorName: "Dr. James Wilson",
    specialty: "Orthopedics",
    date: "2024-01-20",
    time: "02:00 PM",
    status: "Scheduled",
    type: "Check-up",
  },
  {
    id: "A-004",
    patientName: "James Brown",
    doctorName: "Dr. Lisa Anderson",
    specialty: "Pediatrics",
    date: "2024-01-19",
    time: "09:30 AM",
    status: "Completed",
    type: "Consultation",
  },
  {
    id: "A-005",
    patientName: "Emma Wilson",
    doctorName: "Dr. Robert Martinez",
    specialty: "Neurology",
    date: "2024-01-18",
    time: "03:00 PM",
    status: "Cancelled",
    type: "Emergency",
  },
];

const doctors = [
  { id: "D-001", name: "Dr. Michael Chen", specialty: "Cardiology" },
  { id: "D-002", name: "Dr. Emily Davis", specialty: "Dermatology" },
  { id: "D-003", name: "Dr. James Wilson", specialty: "Orthopedics" },
  { id: "D-004", name: "Dr. Lisa Anderson", specialty: "Pediatrics" },
  { id: "D-005", name: "Dr. Robert Martinez", specialty: "Neurology" },
];

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM",
];

const statusStyles = {
  Scheduled: "bg-accent/10 text-accent border-accent/20",
  "In Progress": "bg-warning/10 text-warning border-warning/20",
  Completed: "bg-success/10 text-success border-success/20",
  Cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newAppointment, setNewAppointment] = useState({
    patientName: "",
    doctorId: "",
    date: undefined as Date | undefined,
    time: "",
    type: "",
  });

  const handleBookAppointment = () => {
    if (!newAppointment.patientName || !newAppointment.doctorId || !newAppointment.date || !newAppointment.time) {
      toast.error("Please fill in all required fields");
      return;
    }

    const doctor = doctors.find((d) => d.id === newAppointment.doctorId);
    if (!doctor) return;

    const appointment: Appointment = {
      id: `A-${String(appointments.length + 1).padStart(3, "0")}`,
      patientName: newAppointment.patientName,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: format(newAppointment.date, "yyyy-MM-dd"),
      time: newAppointment.time,
      status: "Scheduled",
      type: (newAppointment.type as Appointment["type"]) || "Consultation",
    };

    setAppointments([appointment, ...appointments]);
    setNewAppointment({
      patientName: "",
      doctorId: "",
      date: undefined,
      time: "",
      type: "",
    });
    setIsDialogOpen(false);
    toast.success("Appointment booked successfully!");
  };

  const filteredAppointments = appointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    return aptDate.toDateString() === selectedDate.toDateString();
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Appointments</h2>
          <p className="text-muted-foreground">Manage and schedule patient appointments</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Select Date</CardTitle>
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

        {/* Appointments List */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg font-semibold">
                Appointments for {format(selectedDate, "MMMM d, yyyy")}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {filteredAppointments.length} appointment(s)
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Book Appointment
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Book New Appointment</DialogTitle>
                    <DialogDescription>
                      Schedule a new appointment for a patient.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="patient">Patient Name *</Label>
                      <Input
                        id="patient"
                        placeholder="Enter patient name"
                        value={newAppointment.patientName}
                        onChange={(e) =>
                          setNewAppointment({ ...newAppointment, patientName: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label>Doctor *</Label>
                      <Select
                        value={newAppointment.doctorId}
                        onValueChange={(value) =>
                          setNewAppointment({ ...newAppointment, doctorId: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select doctor" />
                        </SelectTrigger>
                        <SelectContent>
                          {doctors.map((doctor) => (
                            <SelectItem key={doctor.id} value={doctor.id}>
                              {doctor.name} - {doctor.specialty}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label>Date *</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "justify-start text-left font-normal",
                                !newAppointment.date && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {newAppointment.date ? format(newAppointment.date, "PPP") : "Pick date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={newAppointment.date}
                              onSelect={(date) =>
                                setNewAppointment({ ...newAppointment, date })
                              }
                              disabled={(date) => date < new Date()}
                              initialFocus
                              className="pointer-events-auto"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                      <div className="grid gap-2">
                        <Label>Time *</Label>
                        <Select
                          value={newAppointment.time}
                          onValueChange={(value) =>
                            setNewAppointment({ ...newAppointment, time: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            {timeSlots.map((slot) => (
                              <SelectItem key={slot} value={slot}>
                                {slot}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label>Appointment Type</Label>
                      <Select
                        value={newAppointment.type}
                        onValueChange={(value) =>
                          setNewAppointment({ ...newAppointment, type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Consultation">Consultation</SelectItem>
                          <SelectItem value="Follow-up">Follow-up</SelectItem>
                          <SelectItem value="Check-up">Check-up</SelectItem>
                          <SelectItem value="Emergency">Emergency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleBookAppointment}>Book Appointment</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {filteredAppointments.length > 0 ? (
              <div className="space-y-4">
                {filteredAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:shadow-md hover:border-primary/20"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                          <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-foreground">{appointment.time}</p>
                            <Badge variant="outline" className="text-xs">
                              {appointment.type}
                            </Badge>
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <User className="h-4 w-4" />
                              {appointment.patientName}
                            </span>
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Stethoscope className="h-4 w-4" />
                              {appointment.doctorName}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className={`${statusStyles[appointment.status]} shrink-0`}
                      >
                        {appointment.status}
                      </Badge>
                    </div>
                    {/* Hover accent */}
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex h-48 flex-col items-center justify-center text-center">
                <CalendarIcon className="h-12 w-12 text-muted-foreground/40" />
                <p className="mt-4 text-muted-foreground">No appointments for this date</p>
                <Button variant="outline" className="mt-4" onClick={() => setIsDialogOpen(true)}>
                  Book an appointment
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
