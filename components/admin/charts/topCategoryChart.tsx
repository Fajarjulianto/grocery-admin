"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const categoryData = [
  { name: "Vegetables", value: 40 },
  { name: "Oil", value: 30 },
  { name: "Instant Food", value: 10 },
  { name: "Cool Drinks", value: 13 },
  { name: "Fruits", value: 7 },
];

const COLORS = ["#0ea5e9", "#f97316", "#14b8a6", "#6b7280", "#84cc16"];

export default function TopCategoryPieChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Tooltip
          contentStyle={{ backgroundColor: "#f5f7fa", border: "none" }}
          labelStyle={{ color: "#f3f4f6" }}
        />
        <Legend />
        <Pie
          data={categoryData}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          nameKey="name"
        >
          {categoryData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
