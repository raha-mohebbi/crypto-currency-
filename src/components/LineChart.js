import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const DARK_YELLOW = "rgb(161, 98, 0)";

const OPTIONS = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      titleFont: { size: 14 },
      bodyFont: { size: 12 },
      padding: 10,
      cornerRadius: 8,
    },
  },
  scales: {
    y: {
      ticks: {
        color: DARK_YELLOW,
        font: { size: 14 },
      },
      grid: {
        color: "rgba(161, 98, 0, 0.2)",
        borderColor: DARK_YELLOW,
      },
    },
    x: {
      ticks: {
        color: DARK_YELLOW,
        font: { size: 14 },
      },
      grid: {
        color: "rgba(161, 98, 0, 0.2)",
        borderColor: DARK_YELLOW,
      },
    },
  },
};

function LineChart({ data, labels, selectedCurrency }) {
  if (!selectedCurrency) return null;

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: selectedCurrency.name,
        data: data,
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "rgb(37, 99, 235)",
        pointHoverBorderColor: "rgb(255, 255, 255)",
        pointHoverBorderWidth: 2,
      },
    ],
  };

  return (
    <div className="bg-blue-900/10 backdrop-blur-sm border border-blue-500/30 rounded-2xl shadow-xl p-6 mx-4 sm:mx-6 lg:mx-8 my-6 w-full max-w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-xl sm:text-2xl font-bold text-[#1f2752]">
          {selectedCurrency.name}
        </h3>
        <h3 className="text-xl sm:text-2xl font-semibold text-darkblue-700">
          ${Math.round(selectedCurrency.priceUsd * 100) / 100}
        </h3>
      </div>
      <div className="w-full h-[300px] sm:h-[400px]">
        <Line options={OPTIONS} data={chartData} />
      </div>
    </div>
  );
}

export default LineChart;
