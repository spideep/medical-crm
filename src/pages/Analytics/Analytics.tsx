import React, { useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
} from '@mui/material';
import { useApp } from '../../context/AppContext';
import { getCurrentMonth } from '../../utils/dateHelpers';
import { MonthlyIncomeChart } from './MonthlyIncomeChart';
import { AppointmentStatusChart } from './AppointmentStatusChart';

export const Analytics: React.FC = () => {
  const { appointments } = useApp();

  const analytics = useMemo(() => {
    const currentMonth = getCurrentMonth();
    const currentMonthAppointments = appointments.filter((apt) =>
      apt.date.startsWith(currentMonth)
    );

    const monthlyIncome = currentMonthAppointments
      .filter((apt) => apt.status === 'paid')
      .reduce((sum, apt) => sum + apt.amount, 0);

    const totalAppointments = appointments.length;
    const pendingPayments = appointments.filter((apt) => apt.status === 'pending').length;
    const paidAppointments = appointments.filter((apt) => apt.status === 'paid').length;

    // Calculate monthly income for last 6 months
    const monthlyData: Record<string, number> = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyData[monthKey] = appointments
        .filter(
          (apt) =>
            apt.date.startsWith(monthKey) && apt.status === 'paid'
        )
        .reduce((sum, apt) => sum + apt.amount, 0);
    }

    return {
      monthlyIncome,
      totalAppointments,
      pendingPayments,
      paidAppointments,
      monthlyData,
    };
  }, [appointments]);

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 4 }}>
        Analytics
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Monthly Income
              </Typography>
              <Typography variant="h4" color="primary">
                ${analytics.monthlyIncome.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Appointments
              </Typography>
              <Typography variant="h4">
                {analytics.totalAppointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Pending Appointments
              </Typography>
              <Typography variant="h4" color="warning.main">
                {analytics.pendingPayments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Paid Appointments
              </Typography>
              <Typography variant="h4" color="success.main">
                {analytics.paidAppointments}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Monthly Income (Last 6 Months)
            </Typography>
            <MonthlyIncomeChart data={analytics.monthlyData} />
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Appointment Status
            </Typography>
            <AppointmentStatusChart
              paid={analytics.paidAppointments}
              pending={analytics.pendingPayments}
            />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

