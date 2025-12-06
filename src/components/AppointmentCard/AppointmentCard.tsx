import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  CardActions,
  Button,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import type { Appointment, Client } from '../../types';
import { formatTime } from '../../utils/dateHelpers';

interface AppointmentCardProps {
  appointment: Appointment;
  client: Client | undefined;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({
  appointment,
  client,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="start">
          <Box sx={{ flex: 1 }}>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <AccessTimeIcon fontSize="small" color="action" />
              <Typography variant="h6" component="div">
                {formatTime(appointment.time)}
              </Typography>
              <Chip
                label={appointment.status === 'paid' ? 'Paid' : 'Pending'}
                color={appointment.status === 'paid' ? 'success' : 'warning'}
                size="small"
              />
            </Box>
            <Typography variant="body1" fontWeight="bold">
              {client?.name || 'Client not found'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {appointment.service}
            </Typography>
            <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
              ${appointment.amount.toFixed(2)}
            </Typography>
            {appointment.notes && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {appointment.notes}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          onClick={() => onToggleStatus(appointment.id)}
          color={appointment.status === 'paid' ? 'warning' : 'success'}
        >
          {appointment.status === 'paid' ? 'Mark Pending' : 'Mark Paid'}
        </Button>
        <IconButton
          size="small"
          onClick={() => onEdit(appointment)}
          color="primary"
        >
          <EditIcon />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => onDelete(appointment.id)}
          color="error"
        >
          <DeleteIcon />
        </IconButton>
      </CardActions>
    </Card>
  );
};

