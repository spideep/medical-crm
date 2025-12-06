export type AppointmentStatus = 'paid' | 'pending';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  tags: string[];
  createdAt: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  date: string; // YYYY-MM-DD format
  time: string; // HH:mm format
  service: string;
  amount: number;
  status: AppointmentStatus;
  notes?: string;
}

export interface Analytics {
  monthlyIncome: number;
  totalAppointments: number;
  pendingPayments: number;
  paidAppointments: number;
}

