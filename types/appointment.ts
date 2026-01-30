// Types for appointment system
export interface TimeSlot {
  id: string;
  time: string;
  startTime: Date;
  endTime: Date;
  isBooked: boolean;
  doctorId?: string;
  departmentId?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  departmentId: string;
  departmentName: string;
  date: Date;
  timeSlot: TimeSlot;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  departmentId: string;
  departmentName: string;
  specialization: string;
  rating: number;
  consultationFee: number;
  availableSlots: TimeSlot[];
  workingHours: {
    startTime: string; // HH:MM format
    endTime: string;   // HH:MM format
    slotDuration: number; // in minutes
  };
  isAvailable: boolean;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  doctors: Doctor[];
}

// Generate available time slots for a doctor
export function generateTimeSlots(
  date: Date,
  startTime: string,
  endTime: string,
  slotDuration: number,
  bookedSlots: TimeSlot[] = []
): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const [startHour, startMin] = startTime.split(":").map(Number);
  const [endHour, endMin] = endTime.split(":").map(Number);

  let currentTime = new Date(date);
  currentTime.setHours(startHour, startMin, 0);
  const endDateTime = new Date(date);
  endDateTime.setHours(endHour, endMin, 0);

  const bookedTimes = new Set(bookedSlots.map((s) => s.time));

  while (currentTime < endDateTime) {
    const slotTime = currentTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const slotEndTime = new Date(currentTime);
    slotEndTime.setMinutes(slotEndTime.getMinutes() + slotDuration);

    slots.push({
      id: `slot-${currentTime.getTime()}`,
      time: slotTime,
      startTime: new Date(currentTime),
      endTime: slotEndTime,
      isBooked: bookedTimes.has(slotTime),
      doctorId: "",
      departmentId: "",
    });

    currentTime.setMinutes(currentTime.getMinutes() + slotDuration);
  }

  return slots;
}

// Filter doctors by department
export function filterDoctorsByDepartment(
  doctors: Doctor[],
  departmentId: string
): Doctor[] {
  return doctors.filter((doc) => doc.departmentId === departmentId);
}

// Get available slots for a specific doctor on a date
export function getAvailableSlotsForDoctor(
  doctor: Doctor,
  date: Date,
  appointments: Appointment[] = []
): TimeSlot[] {
  const doctorAppointments = appointments.filter(
    (apt) =>
      apt.doctorId === doctor.id &&
      apt.date.toDateString() === date.toDateString() &&
      apt.status !== "cancelled"
  );

  const bookedSlots = doctorAppointments.map((apt) => apt.timeSlot);

  return generateTimeSlots(
    date,
    doctor.workingHours.startTime,
    doctor.workingHours.endTime,
    doctor.workingHours.slotDuration,
    bookedSlots
  );
}
