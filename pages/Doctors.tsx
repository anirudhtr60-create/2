import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Star, Clock, Users, Filter } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  patients: number;
  availability: "Available" | "Busy" | "Off Duty";
  schedule: {
    day: string;
    time: string;
  }[];
}

const doctors: Doctor[] = [
  {
    id: "D-001",
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    rating: 4.9,
    experience: "15 years",
    patients: 1200,
    availability: "Available",
    schedule: [
      { day: "Monday", time: "9:00 AM - 5:00 PM" },
      { day: "Tuesday", time: "9:00 AM - 5:00 PM" },
      { day: "Wednesday", time: "9:00 AM - 1:00 PM" },
      { day: "Thursday", time: "9:00 AM - 5:00 PM" },
      { day: "Friday", time: "9:00 AM - 3:00 PM" },
    ],
  },
  {
    id: "D-002",
    name: "Dr. Emily Davis",
    specialty: "Dermatology",
    rating: 4.8,
    experience: "10 years",
    patients: 980,
    availability: "Busy",
    schedule: [
      { day: "Monday", time: "10:00 AM - 6:00 PM" },
      { day: "Tuesday", time: "10:00 AM - 6:00 PM" },
      { day: "Thursday", time: "10:00 AM - 6:00 PM" },
      { day: "Friday", time: "10:00 AM - 4:00 PM" },
    ],
  },
  {
    id: "D-003",
    name: "Dr. James Wilson",
    specialty: "Orthopedics",
    rating: 4.9,
    experience: "20 years",
    patients: 1500,
    availability: "Available",
    schedule: [
      { day: "Monday", time: "8:00 AM - 4:00 PM" },
      { day: "Wednesday", time: "8:00 AM - 4:00 PM" },
      { day: "Thursday", time: "8:00 AM - 4:00 PM" },
      { day: "Friday", time: "8:00 AM - 2:00 PM" },
    ],
  },
  {
    id: "D-004",
    name: "Dr. Lisa Anderson",
    specialty: "Pediatrics",
    rating: 4.7,
    experience: "8 years",
    patients: 850,
    availability: "Available",
    schedule: [
      { day: "Monday", time: "9:00 AM - 5:00 PM" },
      { day: "Tuesday", time: "9:00 AM - 5:00 PM" },
      { day: "Wednesday", time: "9:00 AM - 5:00 PM" },
      { day: "Thursday", time: "9:00 AM - 5:00 PM" },
    ],
  },
  {
    id: "D-005",
    name: "Dr. Robert Martinez",
    specialty: "Neurology",
    rating: 4.8,
    experience: "12 years",
    patients: 1100,
    availability: "Off Duty",
    schedule: [
      { day: "Tuesday", time: "9:00 AM - 5:00 PM" },
      { day: "Wednesday", time: "9:00 AM - 5:00 PM" },
      { day: "Thursday", time: "9:00 AM - 5:00 PM" },
      { day: "Friday", time: "9:00 AM - 3:00 PM" },
    ],
  },
  {
    id: "D-006",
    name: "Dr. Sarah Kim",
    specialty: "Gynecology",
    rating: 4.9,
    experience: "14 years",
    patients: 1300,
    availability: "Available",
    schedule: [
      { day: "Monday", time: "8:00 AM - 4:00 PM" },
      { day: "Tuesday", time: "8:00 AM - 4:00 PM" },
      { day: "Wednesday", time: "8:00 AM - 12:00 PM" },
      { day: "Friday", time: "8:00 AM - 4:00 PM" },
    ],
  },
];

const availabilityStyles = {
  Available: "bg-success/10 text-success border-success/20",
  Busy: "bg-warning/10 text-warning border-warning/20",
  "Off Duty": "bg-muted text-muted-foreground border-border",
};

export default function Doctors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(doctors[0]);

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Doctors</h2>
          <p className="text-muted-foreground">View doctor profiles and schedules</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Doctor List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">All Doctors</CardTitle>
              <Button variant="outline" size="icon" className="h-8 w-8">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            <div className="relative mt-3">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search doctors..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-2 max-h-[600px] overflow-y-auto">
            {filteredDoctors.map((doctor) => (
              <button
                key={doctor.id}
                onClick={() => setSelectedDoctor(doctor)}
                className={`w-full rounded-xl border p-4 text-left transition-all duration-200 hover:border-primary/30 hover:shadow-sm ${
                  selectedDoctor?.id === doctor.id
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border bg-card"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold">
                    {doctor.name.split(" ").slice(1).map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{doctor.name}</p>
                    <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant="outline" className={availabilityStyles[doctor.availability]}>
                        {doctor.availability}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 fill-warning text-warning" />
                        {doctor.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Doctor Details */}
        <Card className="lg:col-span-2">
          {selectedDoctor ? (
            <>
              <CardHeader className="border-b">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground text-xl font-bold">
                      {selectedDoctor.name.split(" ").slice(1).map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-foreground">{selectedDoctor.name}</h2>
                      <p className="text-muted-foreground">{selectedDoctor.specialty}</p>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`${availabilityStyles[selectedDoctor.availability]} px-4 py-1`}
                  >
                    {selectedDoctor.availability}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <Tabs defaultValue="overview">
                  <TabsList className="mb-6">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="schedule">Schedule</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview">
                    <div className="grid gap-6 sm:grid-cols-3">
                      <div className="rounded-xl border border-border bg-secondary/30 p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                            <Star className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-foreground">{selectedDoctor.rating}</p>
                            <p className="text-sm text-muted-foreground">Rating</p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-secondary/30 p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                            <Clock className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-foreground">{selectedDoctor.experience}</p>
                            <p className="text-sm text-muted-foreground">Experience</p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-xl border border-border bg-secondary/30 p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                            <Users className="h-5 w-5 text-success" />
                          </div>
                          <div>
                            <p className="text-2xl font-bold text-foreground">{selectedDoctor.patients.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground">Patients</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h3 className="mb-4 font-semibold text-foreground">About</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {selectedDoctor.name} is a highly experienced {selectedDoctor.specialty.toLowerCase()} specialist
                        with {selectedDoctor.experience} of clinical practice. Known for exceptional patient care
                        and expertise in the field, they have successfully treated over {selectedDoctor.patients.toLocaleString()} patients.
                      </p>
                    </div>

                    <div className="mt-8 flex gap-3">
                      <Button className="flex-1">Book Appointment</Button>
                      <Button variant="outline">View Full Profile</Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="schedule">
                    <div className="rounded-xl border">
                      <div className="grid grid-cols-2 gap-px bg-border">
                        <div className="bg-secondary/50 px-4 py-3 font-medium text-foreground">Day</div>
                        <div className="bg-secondary/50 px-4 py-3 font-medium text-foreground">Hours</div>
                        {selectedDoctor.schedule.map((slot, index) => (
                          <>
                            <div key={`day-${index}`} className="bg-card px-4 py-3 text-foreground">
                              {slot.day}
                            </div>
                            <div key={`time-${index}`} className="bg-card px-4 py-3 text-muted-foreground">
                              {slot.time}
                            </div>
                          </>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </>
          ) : (
            <CardContent className="flex h-96 items-center justify-center">
              <p className="text-muted-foreground">Select a doctor to view details</p>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
