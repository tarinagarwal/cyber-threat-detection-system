import { Line } from "react-chartjs-2";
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

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ScanProgress({ data }: { data: any }) {
  const chartData = {
    labels: ["Start", "Progress", "Complete"],
    datasets: [
      {
        label: "Scan Progress",
        data: [
          0,
          data.progress || 50,
          data.status === "completed" ? 100 : data.progress || 50,
        ],
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.5)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Real-Time Scan Progress",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-bold mb-4">Scan Progress</h3>

      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-gray-700">Status: {data.status}</span>
          <span className="text-gray-700">{data.progress || 0}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-blue-600 h-4 rounded-full transition-all duration-300"
            style={{ width: `${data.progress || 0}%` }}
          ></div>
        </div>
      </div>

      {data.message && <p className="text-gray-600 mb-4">{data.message}</p>}

      <Line options={options} data={chartData} />
    </div>
  );
}
