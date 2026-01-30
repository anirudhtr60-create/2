import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { FileText, Download, Search, Calendar, FlaskConical, Pill, Stethoscope } from "lucide-react";
import { MedicalHistoryTimeline } from "@/components/MedicalHistoryTimeline";
import type { MedicalRecord } from "@/types/medical";

const records = [
  {
    id: 1,
    title: "Complete Blood Count",
    type: "Lab Report",
    date: "Jan 15, 2024",
    doctor: "Dr. Michael Chen",
    category: "lab",
  },
  {
    id: 2,
    title: "Cardiology Consultation Notes",
    type: "Consultation",
    date: "Jan 10, 2024",
    doctor: "Dr. Michael Chen",
    category: "consultation",
  },
  {
    id: 3,
    title: "Lisinopril 10mg",
    type: "Prescription",
    date: "Jan 10, 2024",
    doctor: "Dr. Michael Chen",
    category: "prescription",
  },
  {
    id: 4,
    title: "Chest X-Ray",
    type: "Imaging",
    date: "Dec 20, 2023",
    doctor: "Dr. James Wilson",
    category: "lab",
  },
  {
    id: 5,
    title: "Annual Physical Exam",
    type: "Consultation",
    date: "Dec 15, 2023",
    doctor: "Dr. Lisa Anderson",
    category: "consultation",
  },
  {
    id: 6,
    title: "Metformin 500mg",
    type: "Prescription",
    date: "Dec 15, 2023",
    doctor: "Dr. Lisa Anderson",
    category: "prescription",
  },
];

const categoryIcons = {
  lab: FlaskConical,
  consultation: Stethoscope,
  prescription: Pill,
};

const categoryColors = {
  lab: "bg-accent/10 text-accent",
  consultation: "bg-primary/10 text-primary",
  prescription: "bg-warning/10 text-warning",
};

export default function PatientRecords() {
  const labRecords = records.filter((r) => r.category === "lab");
  const consultationRecords = records.filter((r) => r.category === "consultation");
  const prescriptionRecords = records.filter((r) => r.category === "prescription");

  const medicalHistory: MedicalRecord[] = records.map((record) => ({
    id: String(record.id),
    patientId: "P-001",
    patientName: "John Doe",
    type:
      record.category === "lab"
        ? "lab_report"
        : record.category === "prescription"
        ? "prescription"
        : "visit",
    title: record.title,
    description: `${record.type} with ${record.doctor}`,
    doctorName: record.doctor,
    departmentName:
      record.category === "lab"
        ? "Laboratory"
        : record.category === "prescription"
        ? "Pharmacy"
        : "General Medicine",
    date: new Date(record.date),
    status: "active",
    createdAt: new Date(record.date),
    updatedAt: new Date(record.date),
  }));

  const RecordCard = ({ record }: { record: typeof records[0] }) => {
    const Icon = categoryIcons[record.category as keyof typeof categoryIcons];
    const colorClass = categoryColors[record.category as keyof typeof categoryColors];

    return (
      <div className="flex items-center justify-between rounded-xl border border-border p-4 hover:bg-secondary/50 transition-colors">
        <div className="flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorClass}`}>
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">{record.title}</h3>
            <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
              <Badge variant="outline" className="text-xs">{record.type}</Badge>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {record.date}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{record.doctor}</p>
          </div>
        </div>
        <Button variant="ghost" size="icon">
          <Download className="h-4 w-4" />
        </Button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Medical Records</h2>
          <p className="text-muted-foreground">Access your complete medical history</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search records..." className="pl-9" />
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Records ({records.length})</TabsTrigger>
          <TabsTrigger value="lab">Lab Reports ({labRecords.length})</TabsTrigger>
          <TabsTrigger value="consultation">Consultations ({consultationRecords.length})</TabsTrigger>
          <TabsTrigger value="prescription">Prescriptions ({prescriptionRecords.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {records.map((record) => (
            <RecordCard key={record.id} record={record} />
          ))}
        </TabsContent>

        <TabsContent value="lab" className="space-y-4">
          {labRecords.map((record) => (
            <RecordCard key={record.id} record={record} />
          ))}
        </TabsContent>

        <TabsContent value="consultation" className="space-y-4">
          {consultationRecords.map((record) => (
            <RecordCard key={record.id} record={record} />
          ))}
        </TabsContent>

        <TabsContent value="prescription" className="space-y-4">
          {prescriptionRecords.map((record) => (
            <RecordCard key={record.id} record={record} />
          ))}
        </TabsContent>
      </Tabs>

      {/* Timeline view */}
      <MedicalHistoryTimeline records={medicalHistory} patientName="John Doe" />
    </div>
  );
}
