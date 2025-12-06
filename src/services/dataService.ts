import type { Client, Appointment } from '../types';

const CLIENTS_KEY = 'crm-clients';
const APPOINTMENTS_KEY = 'crm-appointments';

// Seed data for initial setup
const seedClients: Client[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan@example.com',
    phone: '+1234567890',
    tags: ['VIP', 'Regular'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'María García',
    email: 'maria@example.com',
    phone: '+1234567891',
    tags: ['Regular'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Carlos López',
    email: 'carlos@example.com',
    tags: ['New'],
    createdAt: new Date().toISOString(),
  },
];

const seedAppointments: Appointment[] = [
  {
    id: '1',
    clientId: '1',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    service: 'General Consultation',
    amount: 150,
    status: 'paid',
    notes: 'Punctual client',
  },
  {
    id: '2',
    clientId: '2',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    time: '14:30',
    service: 'Follow-up',
    amount: 100,
    status: 'pending',
  },
  {
    id: '3',
    clientId: '1',
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // Day after tomorrow
    time: '16:00',
    service: 'Specialized Consultation',
    amount: 200,
    status: 'pending',
  },
];

// Clients CRUD
export const getClients = (): Client[] => {
  const stored = localStorage.getItem(CLIENTS_KEY);
  if (!stored) {
    localStorage.setItem(CLIENTS_KEY, JSON.stringify(seedClients));
    return seedClients;
  }
  return JSON.parse(stored);
};

export const saveClients = (clients: Client[]): void => {
  localStorage.setItem(CLIENTS_KEY, JSON.stringify(clients));
};

export const addClient = (client: Omit<Client, 'id' | 'createdAt'>): Client => {
  const clients = getClients();
  const newClient: Client = {
    ...client,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  clients.push(newClient);
  saveClients(clients);
  return newClient;
};

export const updateClient = (id: string, updates: Partial<Client>): Client | null => {
  const clients = getClients();
  const index = clients.findIndex((c) => c.id === id);
  if (index === -1) return null;
  clients[index] = { ...clients[index], ...updates };
  saveClients(clients);
  return clients[index];
};

export const deleteClient = (id: string): boolean => {
  const clients = getClients();
  const filtered = clients.filter((c) => c.id !== id);
  if (filtered.length === clients.length) return false;
  saveClients(filtered);
  return true;
};

// Appointments CRUD
export const getAppointments = (): Appointment[] => {
  const stored = localStorage.getItem(APPOINTMENTS_KEY);
  if (!stored) {
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(seedAppointments));
    return seedAppointments;
  }
  return JSON.parse(stored);
};

export const saveAppointments = (appointments: Appointment[]): void => {
  localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
};

export const addAppointment = (
  appointment: Omit<Appointment, 'id'>
): Appointment => {
  const appointments = getAppointments();
  const newAppointment: Appointment = {
    ...appointment,
    id: Date.now().toString(),
  };
  appointments.push(newAppointment);
  saveAppointments(appointments);
  return newAppointment;
};

export const updateAppointment = (
  id: string,
  updates: Partial<Appointment>
): Appointment | null => {
  const appointments = getAppointments();
  const index = appointments.findIndex((a) => a.id === id);
  if (index === -1) return null;
  appointments[index] = { ...appointments[index], ...updates };
  saveAppointments(appointments);
  return appointments[index];
};

export const deleteAppointment = (id: string): boolean => {
  const appointments = getAppointments();
  const filtered = appointments.filter((a) => a.id !== id);
  if (filtered.length === appointments.length) return false;
  saveAppointments(filtered);
  return true;
};

