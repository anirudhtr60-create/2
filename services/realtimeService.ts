// Real-time notification service using event emitter pattern
// Can be easily replaced with Socket.io or WebSocket

import { EventEmitter } from "events";

export interface RealtimeEvent {
  type:
    | "appointment_booked"
    | "appointment_confirmed"
    | "appointment_cancelled"
    | "doctor_available"
    | "prescription_ready"
    | "notification"
    | "system_update";
  data: Record<string, any>;
  timestamp: Date;
  userId?: string;
}

class RealtimeService extends EventEmitter {
  private static instance: RealtimeService;

  private constructor() {
    super();
    this.initializeSimulatedWebSocket();
  }

  static getInstance(): RealtimeService {
    if (!RealtimeService.instance) {
      RealtimeService.instance = new RealtimeService();
    }
    return RealtimeService.instance;
  }

  private initializeSimulatedWebSocket(): void {
    // In production, replace with actual WebSocket/Socket.io connection
    console.log("📡 Realtime service initialized");
  }

  // Subscribe to events
  subscribe(
    eventType: RealtimeEvent["type"],
    callback: (event: RealtimeEvent) => void
  ): () => void {
    this.on(eventType, callback);
    return () => this.off(eventType, callback);
  }

  // Broadcast event to all listeners
  broadcast(event: RealtimeEvent): void {
    console.log("📡 Broadcasting event:", event);
    this.emit(event.type, event);
    this.emit("*", event); // Broadcast to all listeners
  }

  // Simulate appointment booking notification
  simulateAppointmentBooked(
    patientName: string,
    doctorName: string,
    appointmentDate: string
  ): void {
    const event: RealtimeEvent = {
      type: "appointment_booked",
      data: {
        patientName,
        doctorName,
        appointmentDate,
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // Simulate appointment confirmation
  simulateAppointmentConfirmed(
    appointmentId: string,
    patientName: string,
    confirmationTime: Date = new Date()
  ): void {
    const event: RealtimeEvent = {
      type: "appointment_confirmed",
      data: {
        appointmentId,
        patientName,
        confirmedAt: confirmationTime,
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // Simulate appointment cancellation
  simulateAppointmentCancelled(
    appointmentId: string,
    reason?: string
  ): void {
    const event: RealtimeEvent = {
      type: "appointment_cancelled",
      data: {
        appointmentId,
        reason: reason || "Cancelled by patient",
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // Simulate doctor availability update
  simulateDoctorAvailability(
    doctorId: string,
    doctorName: string,
    isAvailable: boolean
  ): void {
    const event: RealtimeEvent = {
      type: "doctor_available",
      data: {
        doctorId,
        doctorName,
        isAvailable,
        updatedAt: new Date(),
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // Simulate prescription ready notification
  simulatePrescriptionReady(
    prescriptionId: string,
    patientName: string,
    doctorName: string
  ): void {
    const event: RealtimeEvent = {
      type: "prescription_ready",
      data: {
        prescriptionId,
        patientName,
        doctorName,
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // Send generic notification
  sendNotification(title: string, message: string, type: "info" | "success" | "error" | "warning" = "info"): void {
    const event: RealtimeEvent = {
      type: "notification",
      data: {
        title,
        message,
        notificationType: type,
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // System-wide update (e.g., maintenance, new features)
  sendSystemUpdate(message: string, severity: "info" | "warning" | "critical" = "info"): void {
    const event: RealtimeEvent = {
      type: "system_update",
      data: {
        message,
        severity,
      },
      timestamp: new Date(),
    };
    this.broadcast(event);
  }

  // Get event statistics
  getEventStats(): Record<string, number> {
    return {
      listeners: this.listenerCount("appointment_booked"),
      connected: 1,
      uptime: Date.now(),
    };
  }

  // Clear all listeners
  disconnect(): void {
    this.removeAllListeners();
    console.log("🔌 Realtime service disconnected");
  }
}

// Export singleton instance
export const realtimeService = RealtimeService.getInstance();

// Hook for React components
import { useEffect, useCallback } from "react";

export function useRealtimeEvents(
  eventTypes: RealtimeEvent["type"] | RealtimeEvent["type"][],
  callback: (event: RealtimeEvent) => void
) {
  const handleEvent = useCallback(callback, [callback]);

  useEffect(() => {
    const types = Array.isArray(eventTypes) ? eventTypes : [eventTypes];
    const unsubscribers: (() => void)[] = [];

    types.forEach((type) => {
      const unsubscribe = realtimeService.subscribe(type, handleEvent);
      unsubscribers.push(unsubscribe);
    });

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [eventTypes, handleEvent]);
}

// Toast notification hook
export function useRealtimeNotifications() {
  useRealtimeEvents("notification", (event) => {
    const { title, message } = event.data;
    console.log(`🔔 Notification: ${title} - ${message}`);
  });
}
