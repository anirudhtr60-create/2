export interface Prescription {
  id: string;
  appointmentId: string;
  doctorId: string;
  doctorName: string;
  patientId: string;
  patientName: string;
  date: Date;
  medications: Medication[];
  diagnosis: string;
  notes: string;
  fileUrl?: string;
  fileName?: string;
  status: "draft" | "issued" | "completed";
  createdAt: Date;
  updatedAt: Date;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  type: "visit" | "diagnosis" | "prescription" | "lab_report" | "scan";
  title: string;
  description: string;
  doctorName?: string;
  departmentName?: string;
  date: Date;
  fileUrl?: string;
  fileName?: string;
  diagnosis?: string;
  medications?: Medication[];
  status: "active" | "archived";
  createdAt: Date;
  updatedAt: Date;
}
