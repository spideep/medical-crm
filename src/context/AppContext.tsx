import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Client, Appointment } from '../types';
import {
  getClients,
  saveClients,
  addClient as addClientService,
  updateClient as updateClientService,
  deleteClient as deleteClientService,
  getAppointments,
  saveAppointments,
  addAppointment as addAppointmentService,
  updateAppointment as updateAppointmentService,
  deleteAppointment as deleteAppointmentService,
} from '../services/dataService';

interface AppContextType {
  clients: Client[];
  appointments: Appointment[];
  addClient: (client: Omit<Client, 'id' | 'createdAt'>) => Client;
  updateClient: (id: string, updates: Partial<Client>) => Client | null;
  deleteClient: (id: string) => boolean;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => Appointment;
  updateAppointment: (id: string, updates: Partial<Appointment>) => Appointment | null;
  deleteAppointment: (id: string) => boolean;
  refreshData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const refreshData = () => {
    setClients(getClients());
    setAppointments(getAppointments());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const addClient = (client: Omit<Client, 'id' | 'createdAt'>): Client => {
    const newClient = addClientService(client);
    refreshData();
    return newClient;
  };

  const updateClient = (id: string, updates: Partial<Client>): Client | null => {
    const updated = updateClientService(id, updates);
    if (updated) {
      refreshData();
    }
    return updated;
  };

  const deleteClient = (id: string): boolean => {
    const success = deleteClientService(id);
    if (success) {
      refreshData();
    }
    return success;
  };

  const addAppointment = (appointment: Omit<Appointment, 'id'>): Appointment => {
    const newAppointment = addAppointmentService(appointment);
    refreshData();
    return newAppointment;
  };

  const updateAppointment = (
    id: string,
    updates: Partial<Appointment>
  ): Appointment | null => {
    const updated = updateAppointmentService(id, updates);
    if (updated) {
      refreshData();
    }
    return updated;
  };

  const deleteAppointment = (id: string): boolean => {
    const success = deleteAppointmentService(id);
    if (success) {
      refreshData();
    }
    return success;
  };

  return (
    <AppContext.Provider
      value={{
        clients,
        appointments,
        addClient,
        updateClient,
        deleteClient,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        refreshData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

