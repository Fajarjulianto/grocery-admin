"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const salesData = [
  { name: "January", sales: 55 },
  { name: "February", sales: 47 },
  { name: "March", sales: 51 },
  { name: "April", sales: 30 },
  { name: "May", sales: 43 },
  { name: "June", sales: 41 },
];

export default function SalesLineChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={salesData}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis dataKey="name" stroke="#fff" fontSize={12} />
        <YAxis domain={[0, 60]} stroke="#fff" fontSize={12} />
        <Tooltip
          contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
          labelStyle={{ color: "#f3f4f6" }}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#3b82f6"
          strokeWidth={2}
          activeDot={{ r: 8 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
