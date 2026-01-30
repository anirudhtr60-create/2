import { useState } from "react";
import { Upload, FileText, Download, X, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import type { Prescription, Medication } from "@/types/medical";

interface PrescriptionUploadProps {
  doctorId: string;
  appointmentId: string;
  patientId: string;
  patientName: string;
  doctorName: string;
  onUploadSuccess?: (prescription: Prescription) => void;
}

export function PrescriptionUpload({
  doctorId,
  appointmentId,
  patientId,
  patientName,
  doctorName,
  onUploadSuccess,
}: PrescriptionUploadProps) {
  const [diagnosis, setDiagnosis] = useState("");
  const [notes, setNotes] = useState("");
  const [medications, setMedications] = useState<Medication[]>([]);
  const [currentMed, setCurrentMed] = useState<Partial<Medication>>({});
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddMedication = () => {
    if (currentMed.name && currentMed.dosage && currentMed.frequency && currentMed.duration) {
      const newMed: Medication = {
        id: `med-${Date.now()}`,
        name: currentMed.name,
        dosage: currentMed.dosage,
        frequency: currentMed.frequency,
        duration: currentMed.duration,
        instructions: currentMed.instructions,
      };
      setMedications([...medications, newMed]);
      setCurrentMed({});
    } else {
      toast.error("Please fill in all medication fields");
    }
  };

  const handleRemoveMedication = (medId: string) => {
    setMedications(medications.filter((med) => med.id !== medId));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type.startsWith("image/") || selectedFile.type === "application/pdf") {
        setFile(selectedFile);
      } else {
        toast.error("Only PDF and image files are allowed");
      }
    }
  };

  const handleSubmit = async () => {
    if (!diagnosis.trim()) {
      toast.error("Please enter diagnosis");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate file upload and prescription creation
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const prescription: Prescription = {
        id: `rx-${Date.now()}`,
        appointmentId,
        doctorId,
        doctorName,
        patientId,
        patientName,
        date: new Date(),
        medications,
        diagnosis,
        notes,
        fileName: file?.name,
        fileUrl: file ? URL.createObjectURL(file) : undefined,
        status: "issued",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      toast.success("Prescription uploaded successfully!");
      onUploadSuccess?.(prescription);

      // Reset form
      setDiagnosis("");
      setNotes("");
      setMedications([]);
      setFile(null);
    } catch (error) {
      toast.error("Failed to upload prescription");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Prescription</CardTitle>
        <CardDescription>
          Create and upload prescription for {patientName}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Diagnosis */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Diagnosis *</label>
          <Textarea
            placeholder="Enter patient diagnosis..."
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            className="min-h-20"
          />
        </div>

        {/* Medications */}
        <div className="space-y-4 p-4 bg-secondary rounded-lg">
          <h3 className="font-semibold">Medications</h3>

          {/* Add Medication Form */}
          <div className="space-y-3 p-3 bg-background rounded border">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium">Medicine Name *</label>
                <Input
                  placeholder="e.g., Aspirin"
                  value={currentMed.name || ""}
                  onChange={(e) => setCurrentMed({ ...currentMed, name: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Dosage *</label>
                <Input
                  placeholder="e.g., 500mg"
                  value={currentMed.dosage || ""}
                  onChange={(e) => setCurrentMed({ ...currentMed, dosage: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Frequency *</label>
                <Input
                  placeholder="e.g., Twice daily"
                  value={currentMed.frequency || ""}
                  onChange={(e) => setCurrentMed({ ...currentMed, frequency: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium">Duration *</label>
                <Input
                  placeholder="e.g., 7 days"
                  value={currentMed.duration || ""}
                  onChange={(e) => setCurrentMed({ ...currentMed, duration: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium">Instructions</label>
              <Input
                placeholder="e.g., Take after food"
                value={currentMed.instructions || ""}
                onChange={(e) => setCurrentMed({ ...currentMed, instructions: e.target.value })}
              />
            </div>
            <Button
              onClick={handleAddMedication}
              variant="outline"
              className="w-full"
              size="sm"
            >
              Add Medication
            </Button>
          </div>

          {/* Medications List */}
          {medications.length > 0 && (
            <div className="space-y-2">
              {medications.map((med) => (
                <div
                  key={med.id}
                  className="flex items-start justify-between p-2 bg-background rounded border"
                >
                  <div className="text-sm flex-1">
                    <p className="font-medium">{med.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {med.dosage} • {med.frequency} • {med.duration}
                    </p>
                    {med.instructions && (
                      <p className="text-xs text-muted-foreground italic">
                        {med.instructions}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => handleRemoveMedication(med.id)}
                    className="p-1 hover:bg-destructive/10 rounded"
                  >
                    <X className="h-4 w-4 text-destructive" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Additional Notes</label>
          <Textarea
            placeholder="Any special instructions or follow-up notes..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-16"
          />
        </div>

        {/* File Upload */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Upload Prescription File (PDF/Image)</label>
          <div className="relative">
            <input
              type="file"
              accept=".pdf,image/*"
              onChange={handleFileChange}
              className="sr-only"
              id="prescription-file"
            />
            <label
              htmlFor="prescription-file"
              className="flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary transition-colors"
            >
              <Upload className="h-8 w-8 text-muted-foreground mb-2" />
              <span className="text-sm font-medium">
                {file ? file.name : "Click to upload or drag and drop"}
              </span>
              {!file && (
                <span className="text-xs text-muted-foreground mt-1">
                  PDF or image (JPG, PNG)
                </span>
              )}
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !diagnosis.trim()}
          className="w-full"
          size="lg"
        >
          {isLoading ? "Uploading..." : "Upload Prescription"}
        </Button>
      </CardContent>
    </Card>
  );
}
