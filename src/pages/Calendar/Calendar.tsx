import React, { useState, useMemo } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useApp } from '../../context/AppContext';
import { useSnackbar } from '../../context/SnackbarContext';
import type { Appointment, Client } from '../../types';
import { groupAppointmentsByDate, formatDateShort } from '../../utils/dateHelpers';
import { AppointmentCard } from '../../components/AppointmentCard/AppointmentCard';
import { AppointmentForm } from './AppointmentForm';

export const Calendar: React.FC = () => {
  const {
    clients,
    appointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
  } = useApp();
  const { showSnackbar } = useSnackbar();
  const [formOpen, setFormOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(null);

  const sortedAppointments = useMemo(() => {
    return [...appointments].sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return a.time.localeCompare(b.time);
    });
  }, [appointments]);

  const groupedAppointments = useMemo(() => {
    return groupAppointmentsByDate(sortedAppointments);
  }, [sortedAppointments]);

  const getClientById = (id: string): Client | undefined => {
    return clients.find((c) => c.id === id);
  };

  const handleOpenForm = (appointment?: Appointment) => {
    if (appointment) {
      setEditingAppointment(appointment);
    } else {
      setEditingAppointment(null);
    }
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
    setEditingAppointment(null);
  };

  const handleSubmit = (data: Omit<Appointment, 'id'>) => {
    if (editingAppointment) {
      updateAppointment(editingAppointment.id, data);
      showSnackbar('Appointment updated successfully', 'success');
    } else {
      addAppointment(data);
      showSnackbar('Appointment created successfully', 'success');
    }
  };

  const handleToggleStatus = (id: string) => {
    const appointment = appointments.find((a) => a.id === id);
    if (appointment) {
      const newStatus = appointment.status === 'paid' ? 'pending' : 'paid';
      updateAppointment(id, { status: newStatus });
      showSnackbar(
        `Appointment marked as ${newStatus === 'paid' ? 'paid' : 'pending'}`,
        'success'
      );
    }
  };

  const handleDeleteClick = (id: string) => {
    setAppointmentToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (appointmentToDelete) {
      const success = deleteAppointment(appointmentToDelete);
      if (success) {
        showSnackbar('Appointment deleted successfully', 'success');
      } else {
        showSnackbar('Error deleting appointment', 'error');
      }
      setDeleteDialogOpen(false);
      setAppointmentToDelete(null);
    }
  };

  const dateKeys = Object.keys(groupedAppointments).sort();

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">Appointments Calendar</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenForm()}
          disabled={clients.length === 0}
        >
          New Appointment
        </Button>
      </Box>

      {clients.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            You must create at least one client before adding appointments.
          </Typography>
        </Paper>
      ) : dateKeys.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography variant="h6" color="text.secondary">
            No appointments scheduled
          </Typography>
        </Paper>
      ) : (
        <Box>
          {dateKeys.map((date) => (
            <Box key={date} sx={{ mb: 4 }}>
              <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
                {formatDateShort(date)}
              </Typography>
              {groupedAppointments[date].map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  client={getClientById(appointment.clientId)}
                  onEdit={handleOpenForm}
                  onDelete={handleDeleteClick}
                  onToggleStatus={handleToggleStatus}
                />
              ))}
            </Box>
          ))}
        </Box>
      )}

      <AppointmentForm
        open={formOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
        appointment={editingAppointment}
        clients={clients}
      />

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this appointment? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

