import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Phone, Mail, FileText, Calendar, MoreHorizontal } from "lucide-react";

const patients = [
  {
    id: "P-001",
    name: "Sarah Johnson",
    age: 45,
    gender: "Female",
    phone: "+1 234 567 890",
    email: "sarah.j@email.com",
    lastVisit: "Jan 20, 2024",
    condition: "Hypertension",
    status: "Active",
  },
  {
    id: "P-002",
    name: "Robert Williams",
    age: 52,
    gender: "Male",
    phone: "+1 234 567 891",
    email: "r.williams@email.com",
    lastVisit: "Jan 20, 2024",
    condition: "Chest Pain",
    status: "Active",
  },
  {
    id: "P-003",
    name: "Maria Garcia",
    age: 38,
    gender: "Female",
    phone: "+1 234 567 892",
    email: "m.garcia@email.com",
    lastVisit: "Jan 18, 2024",
    condition: "Palpitations",
    status: "Active",
  },
  {
    id: "P-004",
    name: "James Brown",
    age: 61,
    gender: "Male",
    phone: "+1 234 567 893",
    email: "j.brown@email.com",
    lastVisit: "Jan 15, 2024",
    condition: "Arrhythmia",
    status: "Follow-up",
  },
  {
    id: "P-005",
    name: "Emma Wilson",
    age: 33,
    gender: "Female",
    phone: "+1 234 567 894",
    email: "e.wilson@email.com",
    lastVisit: "Jan 10, 2024",
    condition: "Heart Murmur",
    status: "Discharged",
  },
  {
    id: "P-006",
    name: "David Lee",
    age: 55,
    gender: "Male",
    phone: "+1 234 567 895",
    email: "d.lee@email.com",
    lastVisit: "Jan 8, 2024",
    condition: "Coronary Artery Disease",
    status: "Active",
  },
];

export default function DoctorPatients() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.condition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Patients</h2>
          <p className="text-muted-foreground">View and manage your patient records</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search patients..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Patient Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total Patients</p>
            <p className="text-2xl font-bold text-foreground">{patients.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Active</p>
            <p className="text-2xl font-bold text-success">
              {patients.filter((p) => p.status === "Active").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Follow-up Needed</p>
            <p className="text-2xl font-bold text-warning">
              {patients.filter((p) => p.status === "Follow-up").length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Patients Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead className="hidden md:table-cell">Contact</TableHead>
                <TableHead className="hidden sm:table-cell">Condition</TableHead>
                <TableHead className="hidden lg:table-cell">Last Visit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-medium">
                        {patient.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{patient.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {patient.id} • {patient.age}y • {patient.gender}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <div className="space-y-1">
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" /> {patient.email}
                      </p>
                      <p className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Phone className="h-3 w-3" /> {patient.phone}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <span className="text-foreground">{patient.condition}</span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {patient.lastVisit}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        patient.status === "Active"
                          ? "bg-success/10 text-success border-success/20"
                          : patient.status === "Follow-up"
                          ? "bg-warning/10 text-warning border-warning/20"
                          : "bg-muted text-muted-foreground"
                      }
                    >
                      {patient.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
