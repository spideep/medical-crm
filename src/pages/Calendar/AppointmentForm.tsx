import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import type { Appointment, Client } from '../../types';
import { isFutureDate } from '../../utils/dateHelpers';

const appointmentSchema = z.object({
  clientId: z.string().min(1, 'You must select a client'),
  date: z.string().refine((date) => isFutureDate(date), {
    message: 'Date must be today or in the future',
  }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:mm)'),
  service: z.string().min(3, 'Service must be at least 3 characters'),
  amount: z.number().positive('Amount must be greater than 0'),
  status: z.enum(['paid', 'pending']),
  notes: z.string().optional().or(z.literal('')),
});

type AppointmentFormData = z.infer<typeof appointmentSchema>;

interface AppointmentFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Appointment, 'id'>) => void;
  appointment?: Appointment | null;
  clients: Client[];
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  open,
  onClose,
  onSubmit,
  appointment,
  clients,
}) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      clientId: '',
      date: '',
      time: '',
      service: '',
      amount: 0,
      status: 'pending',
      notes: '',
    },
  });

  useEffect(() => {
    if (appointment) {
      reset({
        clientId: appointment.clientId,
        date: appointment.date,
        time: appointment.time,
        service: appointment.service,
        amount: appointment.amount,
        status: appointment.status,
        notes: appointment.notes || '',
      });
    } else {
      const today = new Date().toISOString().split('T')[0];
      reset({
        clientId: '',
        date: today,
        time: '',
        service: '',
        amount: 0,
        status: 'pending',
        notes: '',
      });
    }
  }, [appointment, reset, open]);

  const handleFormSubmit = (data: AppointmentFormData) => {
    onSubmit({
      clientId: data.clientId,
      date: data.date,
      time: data.time,
      service: data.service,
      amount: data.amount,
      status: data.status,
      notes: data.notes || undefined,
    });
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <DialogTitle>
          {appointment ? 'Edit Appointment' : 'New Appointment'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <FormControl fullWidth error={!!errors.clientId}>
              <InputLabel>Client</InputLabel>
              <Controller
                name="clientId"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Client">
                    {clients.map((client) => (
                      <MenuItem key={client.id} value={client.id}>
                        {client.name}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              />
              {errors.clientId && (
                <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.75 }}>
                  {errors.clientId.message}
                </Typography>
              )}
            </FormControl>

            <TextField
              label="Date"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('date')}
              error={!!errors.date}
              helperText={errors.date?.message}
            />

            <TextField
              label="Time"
              type="time"
              fullWidth
              InputLabelProps={{ shrink: true }}
              inputProps={{ step: 300 }}
              {...register('time')}
              error={!!errors.time}
              helperText={errors.time?.message || 'Format: HH:mm'}
            />

            <TextField
              label="Service"
              fullWidth
              {...register('service')}
              error={!!errors.service}
              helperText={errors.service?.message}
            />

            <TextField
              label="Amount"
              type="number"
              fullWidth
              inputProps={{ step: 0.01, min: 0 }}
              {...register('amount', { valueAsNumber: true })}
              error={!!errors.amount}
              helperText={errors.amount?.message}
            />

            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select {...field} label="Status">
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="paid">Paid</MenuItem>
                  </Select>
                )}
              />
            </FormControl>

            <TextField
              label="Notes"
              fullWidth
              multiline
              rows={3}
              {...register('notes')}
              error={!!errors.notes}
              helperText={errors.notes?.message}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            {appointment ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

