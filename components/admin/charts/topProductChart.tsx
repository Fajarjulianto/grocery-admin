"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const productData = [
  { year: "2010", value: 35 },
  { year: "2011", value: 30 },
  { year: "2012", value: 22 },
  { year: "2013", value: 18 },
  { year: "2014", value: 14 },
  { year: "2015", value: 12 },
  { year: "2016", value: 9 },
  { year: "2017", value: 6 },
];

export default function TopProductBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={productData}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
        <XAxis dataKey="year" stroke="#9ca3af" fontSize={12} />
        <YAxis stroke="#9ca3af" fontSize={12} />
        <Tooltip
          contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
          labelStyle={{ color: "#f3f4f6" }}
        />
        <Legend />
        <Bar dataKey="value" fill="#14b8a6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
