import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const ConfidenceChart = ({ distribution }) => {
  if (!distribution) return null;

  // Filter out very low probabilities for better visualization
  const entries = Object.entries(distribution)
    .filter(([_, val]) => val > 0.01)
    .sort((a, b) => b[1] - a[1]);

  const labels = entries.map(e => e[0].replace(/_/g, ' '));
  const data = entries.map(e => (e[1] * 100).toFixed(1));

  const chartData = {
    labels,
    datasets: [
      {
        data,
        backgroundColor: [
          '#16A34A', // primary
          '#7C3AED', // accent
          '#D97706', // warning
          '#DC2626', // danger
          '#3B82F6', // blue
          '#14B8A6', // teal
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: '#64748b',
          font: { size: 11 }
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.label}: ${context.raw}%`
        }
      }
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="h-48 w-full mt-4">
      <Doughnut data={chartData} options={options} />
    </div>
  );
};

export default ConfidenceChart;
