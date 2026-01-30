// Email notification service
// Using a mock implementation that can be easily replaced with EmailJS

export interface EmailNotification {
  to: string;
  subject: string;
  templateId: string;
  variables: Record<string, string | number>;
  attachments?: Array<{
    filename: string;
    content: string | Buffer;
  }>;
}

export interface NotificationEvent {
  type:
    | "appointment_booked"
    | "appointment_confirmed"
    | "appointment_reminder"
    | "prescription_ready"
    | "medical_record_update";
  recipientEmail: string;
  recipientName: string;
  data: Record<string, any>;
}

// Email templates
const emailTemplates = {
  appointment_booked: (data: Record<string, any>) => ({
    subject: "Appointment Booked Successfully - MediCare Hospital",
    html: `
      <h2>Your Appointment is Booked!</h2>
      <p>Dear ${data.patientName},</p>
      <p>Your appointment has been successfully booked with <strong>Dr. ${data.doctorName}</strong> in <strong>${data.departmentName}</strong>.</p>
      <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Appointment Details:</strong></p>
        <p>📅 Date: ${data.appointmentDate}</p>
        <p>⏰ Time: ${data.appointmentTime}</p>
        <p>🏥 Department: ${data.departmentName}</p>
        <p>👨‍⚕️ Doctor: Dr. ${data.doctorName}</p>
        <p>💰 Consultation Fee: ₹${data.consultationFee}</p>
      </div>
      <p><strong>Status:</strong> <span style="color: #ff9800;">Pending Confirmation</span></p>
      <p>Your appointment is currently pending confirmation from the doctor. You will receive a confirmation email shortly.</p>
      <p>Best regards,<br/>MediCare Hospital Team</p>
    `,
  }),

  appointment_confirmed: (data: Record<string, any>) => ({
    subject: "Appointment Confirmed - MediCare Hospital",
    html: `
      <h2>Your Appointment is Confirmed! ✓</h2>
      <p>Dear ${data.patientName},</p>
      <p>Great news! Your appointment with <strong>Dr. ${data.doctorName}</strong> has been confirmed.</p>
      <div style="background: #e8f5e9; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #4caf50;">
        <p><strong>Appointment Details:</strong></p>
        <p>📅 Date: ${data.appointmentDate}</p>
        <p>⏰ Time: ${data.appointmentTime}</p>
        <p>🏥 Department: ${data.departmentName}</p>
        <p>👨‍⚕️ Doctor: Dr. ${data.doctorName}</p>
      </div>
      <p>Please arrive 10 minutes before your scheduled time.</p>
      <p><a href="https://example.com/appointments/${data.appointmentId}" style="display: inline-block; padding: 10px 20px; background: #2196f3; color: white; text-decoration: none; border-radius: 5px;">View Appointment Details</a></p>
      <p>Best regards,<br/>MediCare Hospital Team</p>
    `,
  }),

  appointment_reminder: (data: Record<string, any>) => ({
    subject: "Appointment Reminder - MediCare Hospital",
    html: `
      <h2>Appointment Reminder</h2>
      <p>Dear ${data.patientName},</p>
      <p>This is a friendly reminder about your upcoming appointment tomorrow.</p>
      <div style="background: #fff3e0; padding: 15px; border-radius: 5px; margin: 20px 0; border-left: 4px solid #ff9800;">
        <p><strong>Appointment Details:</strong></p>
        <p>📅 Date: ${data.appointmentDate}</p>
        <p>⏰ Time: ${data.appointmentTime}</p>
        <p>👨‍⚕️ Doctor: Dr. ${data.doctorName}</p>
        <p>🏥 Location: ${data.location || "MediCare Hospital"}</p>
      </div>
      <p>Please ensure to carry your:</p>
      <ul>
        <li>Valid ID/Insurance Card</li>
        <li>Medical Records (if any)</li>
        <li>List of current medications</li>
      </ul>
      <p>If you need to reschedule or cancel, please do so at least 24 hours in advance.</p>
      <p>Best regards,<br/>MediCare Hospital Team</p>
    `,
  }),

  prescription_ready: (data: Record<string, any>) => ({
    subject: "Your Prescription is Ready - MediCare Hospital",
    html: `
      <h2>Your Prescription is Ready!</h2>
      <p>Dear ${data.patientName},</p>
      <p>Your prescription from Dr. ${data.doctorName} is now available for download.</p>
      <div style="background: #f3e5f5; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Prescribed Medications:</strong></p>
        <p>${data.medicationsList || "Please view prescription for details"}</p>
      </div>
      <p><a href="https://example.com/prescriptions/${data.prescriptionId}" style="display: inline-block; padding: 10px 20px; background: #4caf50; color: white; text-decoration: none; border-radius: 5px;">Download Prescription</a></p>
      <p>Best regards,<br/>MediCare Hospital Team</p>
    `,
  }),

  medical_record_update: (data: Record<string, any>) => ({
    subject: "Your Medical Record has been Updated - MediCare Hospital",
    html: `
      <h2>Medical Record Update</h2>
      <p>Dear ${data.patientName},</p>
      <p>A new medical record has been added to your account.</p>
      <div style="background: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0;">
        <p><strong>Record Type:</strong> ${data.recordType}</p>
        <p><strong>Date:</strong> ${data.recordDate}</p>
        <p><strong>Description:</strong> ${data.description}</p>
      </div>
      <p><a href="https://example.com/medical-records" style="display: inline-block; padding: 10px 20px; background: #2196f3; color: white; text-decoration: none; border-radius: 5px;">View Medical Records</a></p>
      <p>Best regards,<br/>MediCare Hospital Team</p>
    `,
  }),
};

// Send email notification
export async function sendEmailNotification(
  event: NotificationEvent
): Promise<boolean> {
  try {
    // In production, integrate with EmailJS or your email service
    // Example with EmailJS:
    // await emailjs.send(
    //   "service_id",
    //   emailTemplates[event.type].templateId,
    //   {
    //     to_email: event.recipientEmail,
    //     ...event.data,
    //   }
    // );

    // For now, we'll simulate the email sending
    console.log("📧 Email Notification Sent:", {
      to: event.recipientEmail,
      type: event.type,
      data: event.data,
    });

    // Get template
    const template = emailTemplates[event.type];
    if (template) {
      const emailContent = template(event.data);
      console.log("Email Content:", emailContent);
    }

    return true;
  } catch (error) {
    console.error("Failed to send email notification:", error);
    return false;
  }
}

// Send appointment booked notification
export async function notifyAppointmentBooked(
  patientEmail: string,
  patientName: string,
  doctorName: string,
  departmentName: string,
  appointmentDate: string,
  appointmentTime: string,
  consultationFee: number
): Promise<boolean> {
  return sendEmailNotification({
    type: "appointment_booked",
    recipientEmail: patientEmail,
    recipientName: patientName,
    data: {
      patientName,
      doctorName,
      departmentName,
      appointmentDate,
      appointmentTime,
      consultationFee,
    },
  });
}

// Send appointment confirmed notification
export async function notifyAppointmentConfirmed(
  patientEmail: string,
  patientName: string,
  doctorName: string,
  departmentName: string,
  appointmentDate: string,
  appointmentTime: string,
  appointmentId: string
): Promise<boolean> {
  return sendEmailNotification({
    type: "appointment_confirmed",
    recipientEmail: patientEmail,
    recipientName: patientName,
    data: {
      patientName,
      doctorName,
      departmentName,
      appointmentDate,
      appointmentTime,
      appointmentId,
    },
  });
}

// Send appointment reminder (next day)
export async function notifyAppointmentReminder(
  patientEmail: string,
  patientName: string,
  doctorName: string,
  appointmentDate: string,
  appointmentTime: string,
  location?: string
): Promise<boolean> {
  return sendEmailNotification({
    type: "appointment_reminder",
    recipientEmail: patientEmail,
    recipientName: patientName,
    data: {
      patientName,
      doctorName,
      appointmentDate,
      appointmentTime,
      location,
    },
  });
}

// Send prescription ready notification
export async function notifyPrescriptionReady(
  patientEmail: string,
  patientName: string,
  doctorName: string,
  prescriptionId: string,
  medicationsList?: string
): Promise<boolean> {
  return sendEmailNotification({
    type: "prescription_ready",
    recipientEmail: patientEmail,
    recipientName: patientName,
    data: {
      patientName,
      doctorName,
      prescriptionId,
      medicationsList,
    },
  });
}

// Send medical record update notification
export async function notifyMedicalRecordUpdate(
  patientEmail: string,
  patientName: string,
  recordType: string,
  recordDate: string,
  description: string
): Promise<boolean> {
  return sendEmailNotification({
    type: "medical_record_update",
    recipientEmail: patientEmail,
    recipientName: patientName,
    data: {
      patientName,
      recordType,
      recordDate,
      description,
    },
  });
}
