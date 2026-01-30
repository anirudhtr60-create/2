import { format } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  FileText,
  Download,
  Stethoscope,
  Pill,
  TrendingUp,
  Calendar,
  User,
  Eye,
} from "lucide-react";
import type { MedicalRecord } from "@/types/medical";

interface MedicalHistoryTimelineProps {
  records: MedicalRecord[];
  patientName?: string;
  onViewDetails?: (record: MedicalRecord) => void;
}

const recordTypeConfig = {
  visit: {
    label: "Clinic Visit",
    icon: Stethoscope,
    color: "bg-blue-100 text-blue-800",
  },
  diagnosis: {
    label: "Diagnosis",
    icon: TrendingUp,
    color: "bg-orange-100 text-orange-800",
  },
  prescription: {
    label: "Prescription",
    icon: Pill,
    color: "bg-green-100 text-green-800",
  },
  lab_report: {
    label: "Lab Report",
    icon: FileText,
    color: "bg-purple-100 text-purple-800",
  },
  scan: {
    label: "Medical Scan",
    icon: TrendingUp,
    color: "bg-red-100 text-red-800",
  },
};

export function MedicalHistoryTimeline({
  records,
  patientName,
  onViewDetails,
}: MedicalHistoryTimelineProps) {
  // Sort by date descending
  const sortedRecords = [...records].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (sortedRecords.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No medical records found.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Medical History Timeline</CardTitle>
        <CardDescription>
          {patientName && `Medical records for ${patientName}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedRecords.map((record, index) => {
            const config = recordTypeConfig[record.type];
            const TypeIcon = config.icon;

            return (
              <div key={record.id} className="relative">
                {/* Timeline line */}
                {index !== sortedRecords.length - 1 && (
                  <div className="absolute left-6 top-12 h-8 w-0.5 bg-border" />
                )}

                <div className="flex gap-4">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${config.color}`}>
                      <TypeIcon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold">{record.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {record.doctorName && (
                            <>
                              <User className="h-3 w-3 inline mr-1" />
                              Dr. {record.doctorName}
                            </>
                          )}
                          {record.departmentName && (
                            <> • {record.departmentName}</>
                          )}
                        </p>
                      </div>
                      <Badge variant="secondary">
                        <Calendar className="h-3 w-3 mr-1" />
                        {format(new Date(record.date), "MMM d, yyyy")}
                      </Badge>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-3">
                      {record.description}
                    </p>

                    {/* Diagnosis */}
                    {record.diagnosis && (
                      <div className="mb-3 p-3 bg-secondary rounded-lg">
                        <p className="text-xs font-medium text-muted-foreground mb-1">
                          Diagnosis
                        </p>
                        <p className="text-sm">{record.diagnosis}</p>
                      </div>
                    )}

                    {/* Medications */}
                    {record.medications && record.medications.length > 0 && (
                      <div className="mb-3 p-3 bg-secondary rounded-lg">
                        <p className="text-xs font-medium text-muted-foreground mb-2">
                          Medications Prescribed
                        </p>
                        <div className="space-y-1">
                          {record.medications.map((med) => (
                            <div key={med.id} className="text-sm">
                              <span className="font-medium">{med.name}</span> •{" "}
                              <span className="text-muted-foreground">
                                {med.dosage} • {med.frequency} • {med.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      {record.fileUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const link = document.createElement("a");
                            link.href = record.fileUrl!;
                            link.download = record.fileName || "document";
                            link.click();
                          }}
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewDetails?.(record)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
