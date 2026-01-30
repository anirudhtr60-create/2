import { useState } from "react";
import { Calendar, Clock, DollarSign, Star, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import type { Doctor, Appointment, TimeSlot } from "@/types/appointment";
import { getAvailableSlotsForDoctor } from "@/types/appointment";

interface AppointmentBookingProps {
  doctor: Doctor;
  appointments?: Appointment[];
  onBookingSuccess?: (appointment: Appointment) => void;
}

export function AppointmentBooking({ doctor, appointments = [], onBookingSuccess }: AppointmentBookingProps) {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const availableSlots = selectedDate
    ? getAvailableSlotsForDoctor(doctor, selectedDate, appointments)
    : [];

  const isDateValid = selectedDate && selectedDate > new Date();

  const handleBookAppointment = async () => {
    if (!selectedDate || !selectedSlot || !user) {
      toast.error("Please select date and time slot");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const appointment: Appointment = {
        id: `apt-${Date.now()}`,
        patientId: user.id,
        patientName: user.name,
        doctorId: doctor.id,
        doctorName: doctor.name,
        departmentId: doctor.departmentId,
        departmentName: doctor.departmentName,
        date: selectedDate,
        timeSlot: selectedSlot,
        status: "pending",
        notes,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      toast.success("Appointment booked successfully!");
      onBookingSuccess?.(appointment);

      // Reset form
      setSelectedDate(null);
      setSelectedSlot(null);
      setNotes("");
    } catch (error) {
      toast.error("Failed to book appointment");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMinDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 1);
    return date.toISOString().split("T")[0];
  };

  const getMaxDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 30);
    return date.toISOString().split("T")[0];
  };

  return (
    <Card className="w-full shadow-lg border-0 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border-b border-blue-100">
        <CardHeader>
          <CardTitle className="text-2xl text-slate-900">Book Appointment</CardTitle>
          <CardDescription className="text-slate-600">
            Schedule with Dr. {doctor.name} in {doctor.departmentName}
          </CardDescription>
        </CardHeader>
      </div>
      <CardContent className="space-y-6 pt-6">
        {/* Doctor Info */}
        <div className="grid grid-cols-2 gap-4 p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Rating</p>
              <p className="font-bold text-slate-900">{doctor.rating}/5</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600 font-medium">Consultation Fee</p>
              <p className="font-bold text-slate-900">₹{doctor.consultationFee}</p>
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Calendar className="h-5 w-5 text-blue-600" />
            Select Date
          </label>
          <input
            type="date"
            value={selectedDate ? selectedDate.toISOString().split("T")[0] : ""}
            onChange={(e) => setSelectedDate(e.target.value ? new Date(e.target.value) : null)}
            min={getMinDate()}
            max={getMaxDate()}
            className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
          />
          {isDateValid && (
            <p className="text-sm text-slate-600 font-medium">
              📅 {selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}
        </div>

        {/* Time Slot Selection */}
        {selectedDate && (
          <div className="space-y-4">
            <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <Clock className="h-5 w-5 text-emerald-600" />
              Available Time Slots
            </label>

            {availableSlots.length === 0 ? (
              <Alert className="border-orange-200 bg-orange-50">
                <AlertCircle className="h-5 w-5 text-orange-600" />
                <AlertDescription className="text-orange-800 font-medium">
                  No available slots for this date. Please choose another date.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="grid grid-cols-3 gap-2 md:grid-cols-4">
                {availableSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedSlot(slot)}
                    disabled={slot.isBooked}
                    className={`py-3 px-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      slot.isBooked
                        ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                        : selectedSlot?.id === slot.id
                          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg scale-105"
                          : "bg-slate-50 border-2 border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50"
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Notes */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-slate-700">Additional Notes (Optional)</label>
          <textarea
            placeholder="Describe your symptoms or concerns..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg bg-white text-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all min-h-24 resize-none placeholder-slate-400"
          />
        </div>

        {/* Book Button */}
        <Button
          onClick={handleBookAppointment}
          disabled={!selectedDate || !selectedSlot || isLoading}
          className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          size="lg"
        >
          {isLoading ? "Booking..." : "Confirm Appointment"}
        </Button>

        {selectedSlot && (
          <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg">
            <p className="text-sm font-semibold text-green-900">
              ✅ Appointment scheduled for {selectedDate?.toLocaleDateString()} at {selectedSlot.time}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
