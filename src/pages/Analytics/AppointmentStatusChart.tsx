import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface AppointmentStatusChartProps {
  paid: number;
  pending: number;
}

export const AppointmentStatusChart: React.FC<AppointmentStatusChartProps> = ({
  paid,
  pending,
}) => {
  const chartData = {
    labels: ['Paid', 'Pending'],
    datasets: [
      {
        data: [paid, pending],
        backgroundColor: ['rgba(75, 192, 192, 0.6)', 'rgba(255, 206, 86, 0.6)'],
        borderColor: ['rgba(75, 192, 192, 1)', 'rgba(255, 206, 86, 1)'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return <Doughnut data={chartData} options={options} />;
};

